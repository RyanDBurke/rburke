<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

// A short, silent screen recording that loops while it's on screen. The still image underneath
// shows until the video has loaded, and the video isn't downloaded until it scrolls into view.
// The project pages, like /blip, have their own small copy of this (see projectPage.ts).
// Phones get a square version, everything else a wide one; only the one needed is downloaded.
// The browser's own controls let the visitor pause it and skip around.
// `label` names the video for screen readers.
const props = defineProps<{
  video: string
  still: string
  mobileVideo: string
  mobileStill: string
  alt: string
  label: string
}>()

const player = ref<HTMLVideoElement>()
// The loaded video's shape, which the frame keeps even if the phone is turned or the window resized.
const ratio = ref<string>()
// Set when the visitor pauses it (or asks for less motion), so scrolling doesn't restart it.
let held = false
let onScreen = false
let blobUrl: string | undefined
let loading: Promise<void> | undefined
let observer: IntersectionObserver | undefined

// Fetched whole and played from memory: Safari only streams video from servers that can send
// part of a file, and Cloudflare's static hosting always sends all of it.
async function load() {
  const url = window.matchMedia('(max-width: 767px)').matches ? props.mobileVideo : props.video
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${url}: ${response.status}`)
  const blob = await response.blob()
  if (!player.value) return // left the page meanwhile
  blobUrl = URL.createObjectURL(blob)
  player.value.src = blobUrl
}

async function show() {
  try {
    await (loading ??= load())
  } catch {
    loading = undefined // the still stays up; try again next time
    return
  }
  // It may have been scrolled past or paused while loading. The browser can also refuse to
  // play by itself (data saver, low battery); the visitor can still press play.
  if (onScreen && !held) player.value?.play().catch(() => {})
}

// Scrolling away pauses it too, but by then it's off screen, so only the visitor's own pause counts.
function paused() {
  if (onScreen) held = true
}

onMounted(() => {
  // Browsers only allow autoplay when muted, and the attribute can be lost in pre-rendering.
  player.value!.muted = true
  held = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    if (onScreen) show()
    else player.value?.pause()
  }, { threshold: 0.4 })
  observer.observe(player.value!)
})

onUnmounted(() => {
  observer?.disconnect()
  if (blobUrl) URL.revokeObjectURL(blobUrl)
})
</script>

<template>
  <figure>
    <div class="screen" :style="{ '--ratio': ratio }">
      <picture>
        <source media="(max-width: 767px)" :srcset="mobileStill" />
        <img :src="still" :alt="alt" loading="lazy" decoding="async" width="1280" height="720" />
      </picture>
      <video
        ref="player"
        :aria-label="label"
        controls
        muted
        loop
        playsinline
        @loadedmetadata="ratio = `${player!.videoWidth} / ${player!.videoHeight}`"
        @play="held = false"
        @pause="paused"
      ></video>
    </div>
  </figure>
</template>

<style scoped>
figure {
  margin: 0;
}

/* As wide as there's room for, but never too tall to fit on screen whole. */
.screen {
  --ratio: 16 / 9;
  position: relative;
  max-width: calc(80svh * var(--ratio));
  margin: 0 auto;
  aspect-ratio: var(--ratio);
  overflow: hidden;
  border: 1px solid rgb(var(--cream-rgb) / 0.3);
  border-radius: 0.5rem;
}

.screen img,
video {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 767px) {
  .screen {
    --ratio: 1 / 1;
  }
}
</style>
