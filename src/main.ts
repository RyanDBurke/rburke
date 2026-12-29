import { ViteSSG } from 'vite-ssg/single-page'
import App from './App.vue'
// Served from the site itself, so there's no Google Fonts request blocking the first paint.
import '@fontsource-variable/inter'
import './style.css'
import './wall.css'

export const createApp = ViteSSG(App)
