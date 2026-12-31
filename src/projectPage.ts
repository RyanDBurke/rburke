// The project pages, /blip and /tray-young, are plain HTML (blip.html and tray-young.html). This loads
// the site's font, counts their downloads and plays their videos.
import '@fontsource-variable/inter'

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

// The number of downloads, across every release. If GitHub doesn't answer, there's no count.
interface Release { assets: { name: string, download_count: number, browser_download_url: string }[] }

async function showDownloads(count: HTMLElement) {
  const response = await fetch(`https://api.github.com/repos/${count.dataset.repo}/releases?per_page=100`)
  if (!response.ok) throw new Error(`${response.url}: ${response.status}`)
  const releases: Release[] = await response.json()
  const total = releases.flatMap(release => release.assets).reduce((sum, asset) => sum + asset.download_count, 0)
  count.querySelector('span')!.textContent = `${total.toLocaleString('en-US')} Downloads`

  // Point Blip's buttons at the newest release's zips. GitHub's /releases/latest link skips
  // pre-releases, so they can't use it. Without this, they open the releases page.
  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-arch]')) {
    const zip = releases[0].assets.find(asset => asset.name.endsWith(`-${link.dataset.arch}.zip`))
    if (zip) link.href = zip.browser_download_url
  }
}

const count = document.querySelector<HTMLElement>('.count')
if (count) showDownloads(count).catch(() => { if (!count.querySelector('span')!.textContent) count.remove() })
