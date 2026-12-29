import { ref } from 'vue'
import { EMAIL } from './links'

export const ADDRESS = EMAIL.replace('mailto:', '')

/** True for a few seconds after a copy: shows the notice (CopyNotice.vue) and changes the email links. */
export const copied = ref(false)

let timer: ReturnType<typeof setTimeout> | undefined

/** For a click on an email link: copies the address, or opens the mail app if the browser won't allow it. */
export async function copyEmail(event: MouseEvent) {
  event.preventDefault()
  try {
    await navigator.clipboard.writeText(ADDRESS)
  } catch {
    location.href = EMAIL
    return
  }
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 3000)
}
