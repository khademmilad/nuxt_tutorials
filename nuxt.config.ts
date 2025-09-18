// https://nuxt.com/docs/api/configuration/nuxt-config

const dbConfig = {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
};

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt'
  ],

  css: ['@/assets/css/main.css'],

  runtimeConfig: {
    db: dbConfig,
    public: {
      apiBase: process.env.API_BASE || '/api'
    }
  }
})
