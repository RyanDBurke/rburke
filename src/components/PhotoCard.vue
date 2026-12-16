<script setup lang="ts">
// One film photo that flips over when tapped to show its title, camera and film.
// The parent decides its size (a height in the carousel, a width in the grid) and which photo
// is flipped; the card keeps its own shape: 4:5 portrait, or 5:4 when `landscape`.
import { computed, ref, watch } from 'vue'

export type Back = { title: string; camera: string; film: string; article?: string }
// `src` is the full-size WebP, `srcset` the same photo in several widths, and `thumb` a tiny
// copy for the blurred back.
export type Photo = { src: string; srcset?: string; thumb?: string; alt: string; back: Back; landscape?: boolean }

const props = withDefaults(defineProps<{
  photo: Photo
  flipped: boolean
  // A decorative copy (the carousel's loop): hidden from screen readers and skipped by Tab.
  hidden?: boolean
  // False holds the image back until the parent says it's close to being seen. Both the
  // carousel and the grid use it, since Chrome's own lazy loading fetched every photo on load.
  load?: boolean
}>(), { load: true })
defineEmits<{ click: [] }>()

// How wide the photo is drawn, so the browser picks the right width from `srcset`.
// Phones crop landscapes into a 4:5 card of the same height, so they're drawn wider there.
const sizes = computed(() => props.photo.landscape
  ? '(max-width: 767px) 134vw, 70vw'
  : '(max-width: 767px) 85vw, 35vw')

// The blurred back isn't fetched until the card is first flipped.
const backShown = ref(props.flipped)
watch(() => props.flipped, isFlipped => { if (isFlipped) backShown.value = true })
</script>

<template>
  <button
    type="button"
    class="photo"
    :class="{ landscape: photo.landscape, flipped }"
    :tabindex="hidden ? -1 : undefined"
    :aria-pressed="flipped"
    @click="$emit('click')"
  >
    <span class="card">
      <span class="face front">
        <!-- loading and sizes come before the sources: Vue sets attributes in this order, and
             an image whose src is set before them may download at once, at the wrong size. -->
        <img
          loading="lazy"
          decoding="async"
          :sizes="sizes"
          :alt="hidden ? '' : photo.alt"
          draggable="false"
          :srcset="load ? photo.srcset : undefined"
          :src="load ? photo.src : undefined"
        >
        <!-- A small hint, on hover or focus, that the photo turns over. -->
        <span class="flip-hint" aria-hidden="true">↻</span>
      </span>
      <!-- The back shows the same photo, blurred and darkened, behind the title and caption. -->
      <span class="face back">
        <img v-if="backShown" :src="photo.thumb ?? photo.src" alt="" decoding="async" draggable="false">
        <span class="caption">
          <span class="caption-title">{{ photo.back.title }}</span>
          <template v-if="photo.back.camera">
            Shot on {{ photo.back.article ? photo.back.article + ' ' : '' }}<span class="camera">{{ photo.back.camera }}</span>
            with <span class="film">{{ photo.back.film }}</span>
          </template>
        </span>
      </span>
    </span>
  </button>
</template>

<style scoped>
.photo {
  aspect-ratio: 4 / 5;
  /* Undo the browser's button styling. */
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: inherit;
  --radius: 40px;
  border-radius: var(--radius);
  perspective: 1600px;
  -webkit-tap-highlight-color: transparent;
}

/* The few landscape exceptions: 5:4 instead of 4:5. */
.photo.landscape {
  aspect-ratio: 5 / 4;
}

.photo:focus-visible {
  outline: 2px solid var(--cream);
  outline-offset: 4px;
}

/* Flips around its vertical axis; each face hides when it's turned away. */
.card {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.photo.flipped .card {
  transform: rotateY(180deg);
}

.face {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: var(--radius);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.face img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}

.back {
  display: grid;
  place-items: center;
  transform: rotateY(180deg);
  /* Lets the caption size itself from the photo: cqw is 1% of its width, cqmin 1% of its
     shorter side (so the wider landscape photos don't get oversized text). */
  container-type: size;
}

/* Dark behind the caption until the blurred copy arrives. */
.back {
  background: var(--page-background);
}

.back img {
  position: absolute;
  inset: 0;
  filter: blur(18px) brightness(0.35);
  transform: scale(1.15); /* hides the blur's soft edges */
}

/* 70% of the photo's width, with text that scales with the photo. */
.caption {
  position: relative;
  width: 70cqw;
  font-size: 4cqmin;
  line-height: 1.4;
  text-align: center;
  color: var(--cream);
}

/* The title sits above the caption, larger and in gold. */
.caption-title {
  display: block;
  margin-bottom: 0.4em;
  font-size: 10cqmin; /* set on its own, so resizing the caption leaves it alone */
  font-weight: 700;
  line-height: 1.15;
  color: var(--gold);
  text-wrap: balance;
}

/* A round badge in the corner that fades in on hover or keyboard focus, so it's clear the
   photo can be turned over. Hidden while flipped. */
.flip-hint {
  position: absolute;
  right: 0.9rem;
  bottom: 0.9rem;
  display: grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  color: var(--cream);
  background: rgb(0 0 0 / 0.45);
  font-size: 1.2rem;
  line-height: 1;
  opacity: 0;
  transition: opacity 0.2s ease;
  pointer-events: none;
}

.photo:focus-visible .flip-hint {
  opacity: 1;
}

/* Desktop: the card lifts slightly and shows the badge on hover. */
@media (hover: hover) {
  .photo {
    transition: transform 0.25s ease;
  }

  .photo:hover {
    transform: translateY(-4px);
  }

  .photo:hover .flip-hint {
    opacity: 1;
  }
}

.photo.flipped .flip-hint {
  opacity: 0;
}

/* No spin or lift: the caption just swaps in. */
@media (prefers-reduced-motion: reduce) {
  .card, .photo, .flip-hint { transition: none; }
  .photo:hover { transform: none; }
}
</style>
