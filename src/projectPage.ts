// The Tray Young page, /tray-young, is plain HTML (tray-young.html). This loads the site's font,
// counts the downloads and plays the video.
import '@fontsource-variable/inter'
import { getReleases } from './releases'
import './video'

// The number of downloads, across every release. If GitHub doesn't answer, there's no count.
async function showDownloads(count: HTMLElement) {
  const releases = await getReleases(count.dataset.repo!)
  const total = releases.flatMap(release => release.assets).reduce((sum, asset) => sum + asset.download_count, 0)
  count.querySelector('span')!.textContent = `${total.toLocaleString('en-US')} Downloads`
}

const count = document.querySelector<HTMLElement>('.count')
if (count) showDownloads(count).catch(() => { if (!count.querySelector('span')!.textContent) count.remove() })
