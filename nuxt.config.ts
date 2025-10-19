export default defineNuxtConfig({
  ssr: false,
  devtools: { enabled: true },
  modules: ['@nuxt/fonts'],
  css: ['~/assets/styles/style.scss'],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "~/assets/styles/variable.scss" as *;
            @use "~/assets/styles/_media" as *;
            @use "~/assets/styles/_flex" as *;
          `
        }
      }
    }
  }
})
