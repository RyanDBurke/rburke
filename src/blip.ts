// The /blip page (blip.html) is plain HTML; this adds the main site's nav bar and theme picker to it.
import { createApp, h } from 'vue'
import NavBar from './components/NavBar.vue'
import ThemePicker from './components/ThemePicker.vue'

createApp({ render: () => [h(NavBar, { home: '/' }), h(ThemePicker)] }).mount('#app')
