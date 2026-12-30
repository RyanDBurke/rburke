<script setup lang="ts">
// A silent video on the wall that plays by itself, over and over, while it's on screen. Clicking it
// flips it over to show its title. Visitors who ask for less motion see its first frame instead.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import FitText from './FitText.vue'
import FlipTile from './FlipTile.vue'

const { src } = defineProps<{ src: string; poster: string; title: string; about: string; alt: string }>()

const video = ref<HTMLVideoElement>()
let observer: IntersectionObserver | undefined
let url: string | undefined

onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = video.value!
  let onScreen = false
  let loading: Promise<void> | undefined

  // Fetched whole and played from memory, because of Safari (see projectPage.ts).
  const load = async () => {
    const response = await fetch(src)
    if (!response.ok) throw new Error(`${src}: ${response.status}`)
    url = URL.createObjectURL(await response.blob())
    el.src = url
  }
  observer = new IntersectionObserver(async ([entry]) => {
    onScreen = entry.isIntersecting
    if (!onScreen) return el.pause()
    try { await (loading ??= load()) } catch { loading = undefined; return }
    if (onScreen) el.play().catch(() => {})
  })
  observer.observe(el)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  if (url) URL.revokeObjectURL(url)
})
</script>

<template>
  <FlipTile class="photo">
    <template #front>
      <!-- The first frame, until the video covers it. -->
      <img :src="poster" :alt="alt" loading="lazy" decoding="async">
      <video ref="video" muted loop playsinline disablepictureinpicture aria-hidden="true" />
    </template>
    <template #back>
      <span class="tile back"><FitText><span class="title">{{ title }}</span> <span class="caption">{{ about }}</span></FitText></span>
    </template>
  </FlipTile>
</template>

<style scoped>
img, video {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* The dusk purple of the hills, and the sky over them. */
.back { background: #3a3148; }
.title { color: #f7c873; }

/* So "honeymoon," doesn't shrink the title while it's being sized. It fits on a line once it's halved. */
.caption { overflow-wrap: anywhere; }
</style>
