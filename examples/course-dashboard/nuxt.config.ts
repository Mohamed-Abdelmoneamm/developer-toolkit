import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-11-01',
  modules: ['@pinia/nuxt'],
  css: ['~/assets/main.css'],
  vite: { plugins: [tailwindcss()] },
})
