<script setup lang="ts">
// A big section heading that scrolls sideways forever, like "EXPERIENCE // EXPERIENCE //".
// The words repeat in order, each followed by a red star. Pass `image` to repeat a picture instead.
// The ticker itself is hidden from screen readers; `heading` gives the section a real (but
// visually hidden) heading, so it shows up in a screen reader's list of headings.
// It only scrolls while it's on screen.
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps<{ heading: string; words?: string[]; image?: string }>()
const words = props.words ?? ['']
const items = Array.from({ length: 10 }, (_, i) => words[i % words.length])

const ticker = ref<HTMLElement>()
const onScreen = ref(false)
let seen: IntersectionObserver | undefined
onMounted(() => {
  seen = new IntersectionObserver(([entry]) => { onScreen.value = entry.isIntersecting })
  seen.observe(ticker.value!)
})
onUnmounted(() => seen?.disconnect())
</script>

<template>
  <div ref="ticker" class="ticker" :class="{ paused: !onScreen }">
    <h2 class="visually-hidden">{{ heading }}</h2>
    <div class="track" aria-hidden="true">
      <div v-for="row in 2" :key="row" class="row">
        <span v-for="(word, i) in items" :key="i" class="item">
          <img v-if="image" class="picture" :src="image" alt="" loading="lazy" decoding="async">
          <template v-else>{{ word }}</template> <span class="star">//</span>
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* A short top gap so the ticker sits right under the previous section's watermark.
   Nav jumps stop 4rem short (scroll-margin in style.css) so the nav never covers it. */
.ticker {
  padding: 1rem 0 1rem;
  width: 100%;
  overflow: hidden;
  color: var(--cream);
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
  pointer-events: none;
}

.track {
  display: flex;
  width: max-content;
  animation: ticker-scroll-right 60s linear infinite;
}

.row {
  display: flex;
  flex: 0 0 auto;
  gap: 1.5rem;
  padding-right: 1.5rem;
}

.item {
  display: inline-flex;
  align-items: center;
  gap: 1.5rem;
}

/* A picture stands in for a word, about as tall as the letters. */
.picture {
  height: 1.2em;
  width: auto;
  image-rendering: pixelated;
}

.star {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 1em;
  color: var(--accent);
  font-family: 'Oi', cursive;
  font-weight: 400;
  line-height: 1;
}

.paused .track {
  animation-play-state: paused;
}

@keyframes ticker-scroll-right {
  from { transform: translateX(-50%); }
  to { transform: translateX(0); }
}

/* Phones: twice the 2rem the desktop size bottoms out at. */
@media (max-width: 767px) {
  .ticker { font-size: 4rem; }
}

@media (prefers-reduced-motion: reduce) {
  .track { animation: none; transform: translateX(-50%); }
}
</style>
