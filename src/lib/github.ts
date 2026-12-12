import type { Activity } from '../content/types';

/** Semanas que muestra la card de actividad, unos 6 meses. */
export const ACTIVITY_WEEKS = 26;

const GRAPHQL_ENDPOINT = 'https://api.github.com/graphql';

const LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
} as const;

type ContributionLevel = keyof typeof LEVELS;

interface ContributionDay {
  date: string;
  contributionCount: number;
  contributionLevel: ContributionLevel;
}

interface CalendarResponse {
  data?: {
    user: {
      contributionsCollection: {
        contributionCalendar: { weeks: { contributionDays: ContributionDay[] }[] };
      };
    } | null;
  };
  errors?: { message: string }[];
}

const QUERY = `
  query ($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          weeks { contributionDays { date contributionCount contributionLevel } }
        }
      }
    }
  }
`;

/**
 * El rango que pide la card: desde el domingo de hace (weeks - 1) semanas hasta now.
 * Empezar en domingo hace que la primera columna de la grilla sea una semana completa.
 */
export function activityRange(now: Date, weeks = ACTIVITY_WEEKS): { from: Date; to: Date } {
  const from = new Date(now);
  from.setUTCHours(0, 0, 0, 0);
  from.setUTCDate(from.getUTCDate() - from.getUTCDay() - (weeks - 1) * 7);
  return { from, to: now };
}

/** Convierte los días del calendario de GitHub en los niveles y el total de la card. */
export function toActivity(days: ContributionDay[]): Activity {
  return {
    levels: days.map((day) => LEVELS[day.contributionLevel] ?? 0),
    days: days.map((day) => ({ date: day.date, count: day.contributionCount })),
    total: days.reduce((sum, day) => sum + day.contributionCount, 0),
  };
}

/**
 * Pide el calendario de contribuciones a la API GraphQL de GitHub en el build.
 * El token vive solo en el servidor (GITHUB_TOKEN, sin prefijo PUBLIC_) y nunca llega al cliente.
 * Devuelve null si no hay token o la API falla, para que la página use el fallback.
 */
export async function fetchContributionActivity(
  login: string,
  token: string | undefined,
  now = new Date(),
): Promise<Activity | null> {
  if (!token) {
    console.warn('[github] GITHUB_TOKEN no está definido: la card de actividad usa datos de prueba.');
    return null;
  }

  const { from, to } = activityRange(now);

  try {
    const response = await fetch(GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'kevin-castillo-portfolio',
      },
      body: JSON.stringify({
        query: QUERY,
        variables: { login, from: from.toISOString(), to: to.toISOString() },
      }),
    });

    if (!response.ok) {
      console.warn(`[github] La API respondió ${response.status}: la card de actividad usa datos de prueba.`);
      return null;
    }

    const json = (await response.json()) as CalendarResponse;
    const weeks = json.data?.user?.contributionsCollection.contributionCalendar.weeks;
    if (json.errors?.length || !weeks) {
      console.warn(`[github] ${json.errors?.[0]?.message ?? 'Respuesta sin calendario'}: la card usa datos de prueba.`);
      return null;
    }

    return toActivity(weeks.flatMap((week) => week.contributionDays));
  } catch (error) {
    console.warn('[github] No se pudo pedir la actividad:', error);
    return null;
  }
}
