// @ts-check
import { defineConfig, envField } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  integrations: [react()],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  env: {
    schema: {
      // Token de GitHub para el calendario de contribuciones. Solo se usa en el build.
      GITHUB_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      // URL de Atril (el CMS en cms/). Sin ella, la home usa el contenido de prueba.
      ATRIL_URL: envField.string({ context: 'server', access: 'public', optional: true }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
