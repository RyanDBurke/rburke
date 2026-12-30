import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { imagetools } from 'vite-imagetools'

export default defineConfig({
  // imagetools resizes and converts images imported with a query like `?w=800&format=webp`
  // (the film photos, see src/photos.ts).
  plugins: [vue(), imagetools()],
  // The /blip, /tray-young and 404 pages, built alongside the main page (vite-ssg adds index.html itself).
  build: { rollupOptions: { input: { blip: 'blip.html', 'tray-young': 'tray-young.html', 404: '404.html' } } },
})
