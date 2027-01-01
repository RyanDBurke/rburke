// Blip's pages, /blip and its docs, are plain HTML (blip.html and the blip folder). This points
// the download links at the newest release's zips.
import { getReleases } from './releases'
import './projectPage'

// GitHub's /releases/latest link skips pre-releases, so the links can't use it. Until this runs, or
// if GitHub doesn't answer, they open the releases page.
getReleases('RyanDBurke/blip').then(([newest]) => {
  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-arch]')) {
    const zip = newest?.assets.find(asset => asset.name.endsWith(`-${link.dataset.arch}.zip`))
    if (zip) link.href = zip.browser_download_url
  }
}).catch(() => {})
