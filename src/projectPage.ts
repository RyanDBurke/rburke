// The project pages, /blip and /tray-young, are plain HTML (blip.html and tray-young.html). This adds
// the main site's nav bar and theme picker to them, and plays their videos.
import { createApp, h } from 'vue'
import NavBar from './components/NavBar.vue'
import ThemePicker from './components/ThemePicker.vue'

createApp({ render: () => [h(NavBar, { home: '/' }), h(ThemePicker)] }).mount('#app')

// Each video loads and plays while it's on screen, unless it's been paused or the visitor
// asks for less motion. It's fetched whole and played from memory: Safari only streams video
// from servers that can send part of a file, and Cloudflare's static hosting sends all of it.
// Phones get the square version, everything else the wide one.
for (const video of document.querySelectorAll<HTMLVideoElement>('.screen video')) {
  let held = matchMedia('(prefers-reduced-motion: reduce)').matches
  let onScreen = false
  let loading: Promise<void> | undefined

  const load = async () => {
    const mobile = matchMedia('(max-width: 767px)').matches
    const response = await fetch((mobile ? video.dataset.mobileSrc : video.dataset.src)!)
    if (!response.ok) throw new Error(`${response.url}: ${response.status}`)
    video.src = URL.createObjectURL(await response.blob())
  }
  const show = async () => {
    try { await (loading ??= load()) } catch { loading = undefined; return }
    if (onScreen && !held) video.play().catch(() => {})
  }

  // The frame keeps the loaded video's shape even if the phone is turned or the window resized.
  video.addEventListener('loadedmetadata', () => {
    video.closest<HTMLElement>('.screen')!.style.setProperty('--ratio', `${video.videoWidth} / ${video.videoHeight}`)
  })
  // Scrolling away pauses it too, but by then it's off screen, so only the visitor's own pause counts.
  video.addEventListener('play', () => { held = false })
  video.addEventListener('pause', () => { if (onScreen) held = true })
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    if (onScreen) show()
    else video.pause()
  }, { threshold: 0.4 }).observe(video)
}
