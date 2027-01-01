import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { imagetools } from 'vite-imagetools'

export default defineConfig({
  // imagetools resizes and converts images imported with a query like `?w=800&format=webp`
  // (the film photos, see src/photos.ts).
  plugins: [vue(), imagetools()],
  // The Blip, Tray Young and 404 pages, built alongside the main page (vite-ssg adds index.html itself).
  build: {
    rollupOptions: {
      input: {
        blip: 'blip.html',
        'blip-docs': 'blip/docs.html',
        'blip-install': 'blip/docs/install.html',
        'blip-faq': 'blip/docs/faq.html',
        'tray-young': 'tray-young.html',
        'tray-young-docs': 'tray-young/docs.html',
        'tray-young-install': 'tray-young/docs/install.html',
        'tray-young-faq': 'tray-young/docs/faq.html',
        404: '404.html',
      },
    },
  },
})
