<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

// A short, silent screen recording that loops while it's on screen. The still image underneath
// shows until the video has loaded, and the video isn't downloaded until it scrolls into view.
// public/blip.html has its own small copy of this for the /blip page.
// `caption` is trusted, hand-written HTML; `label` says the same in plain words, for the button.
const props = defineProps<{ video: string; still: string; alt: string; label: string; caption: string }>()

const player = ref<HTMLVideoElement>()
const playing = ref(false)
// Set when the visitor pauses it (or asks for less motion), so scrolling doesn't restart it.
let held = false
let onScreen = false
let blobUrl: string | undefined
let loading: Promise<void> | undefined
let observer: IntersectionObserver | undefined

// Fetched whole and played from memory: Safari only streams video from servers that can send
// part of a file, and Cloudflare's static hosting always sends all of it.
async function load() {
  const response = await fetch(props.video)
  if (!response.ok) throw new Error(`${props.video}: ${response.status}`)
  const blob = await response.blob()
  if (!player.value) return // left the page meanwhile
  blobUrl = URL.createObjectURL(blob)
  player.value.src = blobUrl
}

async function play() {
  try {
    await (loading ??= load())
  } catch {
    loading = undefined // the still stays up; try again next time
    return
  }
  // It may have been scrolled past or paused while loading. The browser can also refuse to
  // play by itself (data saver, low battery); the still stays up then too.
  if (onScreen && !held) player.value?.play().catch(() => {})
}

function toggle() {
  held = playing.value
  if (held) player.value?.pause()
  else play()
}

onMounted(() => {
  // Browsers only allow autoplay when muted, and the attribute can be lost in pre-rendering.
  player.value!.muted = true
  held = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    if (!onScreen) player.value?.pause()
    else if (!held) play()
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
    <div class="screen">
      <img :src="still" :alt="alt" loading="lazy" decoding="async" width="1280" height="720" />
      <video
        ref="player"
        aria-hidden="true"
        tabindex="-1"
        muted
        loop
        playsinline
        @play="playing = true"
        @pause="playing = false"
      ></video>
      <button type="button" :aria-label="`${playing ? 'Pause' : 'Play'} video: ${label}`" @click="toggle">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path v-if="playing" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
          <path v-else d="M8 5l11 7-11 7z" />
        </svg>
      </button>
    </div>
    <!-- eslint-disable-next-line vue/no-v-html -- static, hand-written markup -->
    <figcaption v-html="caption"></figcaption>
  </figure>
</template>

<style scoped>
figure {
  margin: 0;
}

.screen {
  position: relative;
  aspect-ratio: 16 / 9;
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

button {
  position: absolute;
  left: 0.6rem;
  bottom: 0.6rem;
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  padding: 0;
  color: #fff;
  background: rgba(0, 0, 0, 0.55);
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.2s ease;
}

button:hover,
button:focus-visible {
  opacity: 1;
}

button svg {
  width: 1.25rem;
  fill: currentColor;
}

figcaption {
  margin-top: 0.6rem;
  font-size: clamp(0.9rem, 1.2vw, 1.1rem);
  /* Dims the words only, so the dots keep their real colors. */
  color: rgb(var(--cream-rgb) / 0.7);
}

/* Keeps a dot on the same line as the words it goes with. */
figcaption :deep(.phrase) {
  white-space: nowrap;
}

/* Blip's dots, standing in for words in the caption. */
figcaption :deep(.dot) {
  width: 1.1em;
  height: 1.1em;
  vertical-align: -0.2em;
}
</style>
