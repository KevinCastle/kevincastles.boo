import { defineConfig, f } from 'atril-cms'

/**
 * Lo que se edita del portafolio. Sigue los modelos de src/content/types.ts.
 *
 * Inglés es el idioma principal (/) y español el segundo (/es). Los textos tienen una versión
 * por idioma; nombres propios, enlaces, años y tecnologías son iguales en ambos.
 */
export default defineConfig({
  site: { name: 'Portafolio de Kevin' },
  locales: ['en', 'es'],
  collections: {
    profile: {
      type: 'single',
      label: 'Perfil',
      description: 'La tarjeta de presentación, el estado y los enlaces.',
      fields: {
        name: f.text({ label: 'Nombre', required: true, localized: false }),
        avatar: f.image({
          label: 'Foto',
          help: 'Cuadrada, de unos 500×500. Se muestra recortada en círculo. Si la dejas vacía, el sitio usa la que trae el código.',
        }),
        greeting: f.text({ label: 'Saludo', required: true, max: 40 }),
        summary: f.richtext({
          label: 'Bajada',
          required: true,
          help: 'Lo que pongas en negrita se destaca. Los enlaces se muestran como enlaces.',
        }),
        location: f.text({ label: 'Ciudad', localized: false }),
        timeZone: f.text({ label: 'Zona horaria', localized: false, help: 'Formato IANA, por ejemplo America/Santiago.' }),
        status: f.text({ label: 'Estado', max: 40, help: 'Lo que aparece en status.sh.' }),
        codingSince: f.number({ label: 'Programando desde (año)', min: 1990, max: 2100 }),
        codingSinceNote: f.text({ label: 'Nota bajo el año', max: 80 }),
        cv: f.file({
          label: 'CV (PDF)',
          localized: true,
          help: 'Puede ser distinto por idioma. Queda público: que no tenga tu teléfono. Si lo dejas vacío, el sitio usa el que trae el código.',
        }),
        github: f.url({ label: 'GitHub' }),
        githubLogin: f.text({ label: 'Usuario de GitHub', localized: false, help: 'Para la actividad de contribuciones.' }),
        linkedin: f.url({ label: 'LinkedIn' }),
        email: f.text({ label: 'Correo', localized: false }),
      },
    },

    experience: {
      type: 'list',
      label: 'Experiencia',
      singular: 'experiencia',
      titleField: 'company',
      description: 'En el orden en que aparecen: la más reciente primero.',
      fields: {
        company: f.text({ label: 'Empresa', required: true, localized: false }),
        logo: f.image({ label: 'Logo', help: 'Cuadrado. Sin logo se muestra la inicial de la empresa.' }),
        role: f.text({ label: 'Cargo', required: true }),
        start: f.text({ label: 'Desde', required: true, placeholder: 'Aug 2024', help: 'Mes y año.' }),
        end: f.text({ label: 'Hasta', required: true, placeholder: 'Now', help: 'Mes y año, o "Now" / "Hoy" si es el trabajo actual.' }),
        open: f.boolean({ label: 'Mostrar abierta al cargar la página' }),
        achievements: f.list({
          label: 'Logros',
          itemLabel: 'text',
          max: 5,
          fields: { text: f.textarea({ label: 'Logro', required: true, rows: 2 }) },
        }),
      },
    },

    projects: {
      type: 'list',
      label: 'Proyectos',
      singular: 'proyecto',
      titleField: 'name',
      description: 'Los casos de estudio: el carrusel de la home y la página de cada proyecto.',
      fields: {
        name: f.text({ label: 'Nombre', required: true, localized: false }),
        skillsTitle: f.text({ label: 'Título por habilidades', required: true, help: 'Qué demuestra el proyecto.' }),
        summary: f.textarea({ label: 'Bajada', required: true, max: 140, rows: 2 }),
        stack: f.list({
          label: 'Stack',
          itemLabel: 'tech',
          fields: { tech: f.text({ label: 'Tecnología', required: true, localized: false }) },
        }),
        repoUrl: f.url({ label: 'Repositorio', help: 'Déjalo vacío si el repo es privado: no se muestra el botón de GitHub.' }),
        demoUrl: f.url({ label: 'Demo (opcional)' }),
        facts: f.list({
          label: 'Ficha',
          itemLabel: 'label',
          max: 6,
          help: 'Página del caso de estudio. Pares como Año · 2026, Rol · Diseño y desarrollo, Plataforma · PWA.',
          fields: {
            label: f.text({ label: 'Dato', required: true, max: 24 }),
            value: f.text({ label: 'Valor', required: true, max: 60 }),
          },
        }),
        cover: f.image({ label: 'Captura principal', help: 'Página del caso de estudio. Horizontal, 16:9. Escribe el texto alternativo al subirla.' }),
        highlights: f.list({
          label: 'Resultados clave',
          itemLabel: 'text',
          max: 4,
          fields: { text: f.textarea({ label: 'Resultado', required: true, rows: 2 }) },
        }),
        sections: f.list({
          label: 'Secciones',
          itemLabel: 'heading',
          help: 'El cuerpo del caso, en el orden en que se lee. Cada sección usa solo los campos de su tipo.',
          fields: {
            kind: f.select({
              label: 'Tipo',
              required: true,
              options: {
                text: 'Texto',
                split: 'Texto con imagen al lado',
                media: 'Imagen ancha o galería',
                quote: 'Cita',
                callout: 'Recuadro destacado',
                stats: 'Cifras',
              },
            }),
            eyebrow: f.text({ label: 'Antetítulo', max: 40, help: 'Opcional. Por ejemplo: El problema, Decisión, Aprendizaje.' }),
            heading: f.text({ label: 'Título', help: 'Aparece en el índice lateral.' }),
            body: f.richtext({ label: 'Texto', help: 'Texto, Texto con imagen y Recuadro.' }),
            images: f.list({
              label: 'Imágenes',
              itemLabel: 'caption',
              max: 6,
              help: 'Texto con imagen usa la primera. Imagen ancha: una sola; con dos o más se arma una galería.',
              fields: {
                image: f.image({ label: 'Imagen', required: true }),
                caption: f.text({ label: 'Pie de foto' }),
              },
            }),
            quote: f.textarea({ label: 'Cita', rows: 3 }),
            cite: f.text({ label: 'Quién lo dice' }),
            stats: f.list({
              label: 'Cifras',
              itemLabel: 'value',
              max: 4,
              help: 'Solo cifras reales y medibles.',
              fields: {
                value: f.text({ label: 'Cifra', required: true, max: 12 }),
                label: f.text({ label: 'Qué mide', required: true, max: 60 }),
              },
            }),
          },
        }),
      },
    },

    favorites: {
      type: 'list',
      label: 'Cosas que me gustan',
      singular: 'favorito',
      titleField: 'title',
      fields: {
        title: f.text({ label: 'Título', required: true, localized: false }),
        kind: f.text({ label: 'Tipo', required: true, help: 'Playing, Reading, Watching…' }),
        image: f.image({ label: 'Portada', help: 'Vertical, 2:3.' }),
        href: f.url({ label: 'Enlace (opcional)' }),
      },
    },

    uses: {
      type: 'single',
      label: 'Lo que uso',
      description: 'La card "What I use": una foto del escritorio y la lista de equipos.',
      fields: {
        photo: f.image({ label: 'Foto', help: 'Se recorta al centro. Escribe el texto alternativo al subirla.' }),
        items: f.list({
          label: 'Equipos',
          itemLabel: 'name',
          max: 6,
          fields: {
            name: f.text({ label: 'Nombre', required: true }),
            detail: f.text({ label: 'Detalle', help: 'El modelo o el tipo, por ejemplo "M4 Pro" o "Teclado".' }),
            icon: f.select({
              label: 'Ícono',
              localized: false,
              options: {
                laptop: 'Notebook',
                keyboard: 'Teclado',
                mouse: 'Mouse',
                monitor: 'Monitor',
                desktop: 'PC de escritorio',
                headphones: 'Audífonos',
                other: 'Otro',
              },
            }),
          },
        }),
      },
    },

    stack: {
      type: 'single',
      label: 'Stack',
      fields: {
        groups: f.list({
          label: 'Grupos',
          itemLabel: 'name',
          fields: {
            name: f.text({ label: 'Grupo', required: true }),
            items: f.list({
              label: 'Tecnologías',
              itemLabel: 'tech',
              fields: { tech: f.text({ label: 'Tecnología', required: true, localized: false }) },
            }),
          },
        }),
      },
    },

    fun_facts: {
      type: 'single',
      label: 'Datos curiosos',
      fields: {
        facts: f.list({
          label: 'Datos',
          itemLabel: 'text',
          fields: { text: f.text({ label: 'Dato', required: true }) },
        }),
      },
    },
  },
})
