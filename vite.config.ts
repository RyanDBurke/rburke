import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { imagetools } from 'vite-imagetools'

export default defineConfig({
  // imagetools resizes and converts images imported with a query like `?w=800&format=webp`
  // (the film photos, see PhotographySection.vue).
  plugins: [vue(), imagetools()],
})
