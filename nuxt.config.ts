// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/fonts', '@nuxt/ui', '@nuxt/image'],
  imports: {
    global: true
  },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width,initial-scale=1',
      title: "Portfolio - Mewen RAI",
      meta: [
        {
          name: 'description',
          content: "Le portfolio de Mewen RAI, développeur web passionné par la création d'applications modernes et performantes, du front-end au back-end.",
        }
      ],
      htmlAttrs: {
        lang: 'fr'
      },
      link: [
        {
          rel: 'icon',
          type: 'image/x-icon',
          href:'/favicon.ico'
        }

      ]
    }
  }
})