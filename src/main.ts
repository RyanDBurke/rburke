import { ViteSSG } from 'vite-ssg/single-page'
import App from './App.vue'
// All fonts are served from the site itself (no Google Fonts request blocking the first paint).
// Oi draws the // marks and Press Start 2P draws Bean's speech bubble, so only their Latin
// subset is needed.
import '@fontsource-variable/playfair-display'
import '@fontsource/oi/latin-400.css'
import '@fontsource/press-start-2p/latin-400.css'
import './style.css'

export const createApp = ViteSSG(App)
