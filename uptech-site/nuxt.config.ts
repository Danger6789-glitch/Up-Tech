// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  css: ['~/assets/css/style.css'],
  vite: {
    server: {
      // Autoriser l'accès via ngrok (l'URL change à chaque session)
      allowedHosts: true,
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/img/LOGO%20MARK_Logo%20principale.svg',
        },
      ],
    },
  },
})
