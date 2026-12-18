export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],

  app: {
    // baseURL: process.env.NUXT_APP_BASE_URL || '/',
    baseURL: '/licenses-site-proto/1/',
    head: {
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#ffffff' }
      ]
    }
  },

  runtimeConfig: {
    // Задаётся переменной окружения NUXT_LEAD_WEBHOOK_URL.
    // Пусто — форма отдаёт готовое письмо (mailto), бэкенд не нужен.
    leadWebhookUrl: '',
    contactEmail: 'hello@cryptolicence.kz'
  },

  nitro: {
    // Заявки не кэшируем
    routeRules: {
      '/api/**': { cors: false }
    }
  },

  typescript: {
    strict: true,
    typeCheck: false
  }
})
