<script setup lang="ts">
// One film photo that flips over when tapped to show its title, camera and film.
// The parent decides its size (a height in the carousel, a width in the grid) and which photo
// is flipped; the card keeps its own shape: 4:5 portrait, or 5:4 when `landscape`.
export type Back = { title: string; camera: string; film: string; article?: string }
export type Photo = { src: string; alt: string; back: Back; landscape?: boolean }

defineProps<{
  photo: Photo
  flipped: boolean
  // A decorative copy (the carousel's loop): hidden from screen readers and skipped by Tab.
  hidden?: boolean
}>()
defineEmits<{ click: [] }>()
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
        <img :src="photo.src" :alt="hidden ? '' : photo.alt" loading="lazy" draggable="false">
      </span>
      <!-- The back shows the same photo, blurred and darkened, behind the title and caption. -->
      <span class="face back">
        <img :src="photo.src" alt="" loading="lazy" draggable="false">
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

/* No spin: the caption just swaps in. */
@media (prefers-reduced-motion: reduce) {
  .card { transition: none; }
}
</style>
