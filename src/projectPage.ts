// What the project pages share: /blip, /tray-young and their docs.
import './video'

// Picking a download closes the list it's in.
const downloads = document.querySelector<HTMLElement>('#download')
downloads?.addEventListener('click', () => downloads.hidePopover())
