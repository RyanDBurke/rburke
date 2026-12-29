<script setup lang="ts">
// A photo on the wall. Clicking it flips it over to show its title, camera and film, and clicking
// again flips it back.
import { ref } from 'vue'
import type { Photo } from '../photos'
import FlipTile from './FlipTile.vue'

const { photo, feature = false, larger = false, eager = false } = defineProps<{
  photo: Photo
  // One of the big ones: half the page wide on a computer, and all of it on a phone.
  feature?: boolean
  // A bit bigger than the small ones: about a third of the page wide, and up to all of it on a phone.
  larger?: boolean
  // On screen when the page opens, so it's fetched right away.
  eager?: boolean
}>()

// How wide the photo is drawn, so the browser fetches the right size. "auto" lets the ones that can
// measure it do so.
const width = feature ? '(max-width: 1110px) 100vw, 50vw'
  : larger ? '(max-width: 767px) 100vw, 34vw'
  : '(max-width: 1110px) 50vw, 25vw'
const sizes = eager ? width : `auto, ${width}`

// The back's blurred copy isn't fetched until someone points at the photo.
const backNeeded = ref(false)
</script>

<template>
  <FlipTile class="photo" :class="{ feature, larger }" @pointerenter="backNeeded = true" @click="backNeeded = true">
    <template #front>
      <!-- loading and sizes come before the sources: Vue sets attributes in this order, and an image
           whose src is set before them may download at once, at the wrong size. -->
      <img
        :loading="eager ? 'eager' : 'lazy'"
        :fetchpriority="eager ? 'high' : undefined"
        decoding="async"
        :sizes="sizes"
        :alt="photo.alt"
        :srcset="photo.srcset"
        :src="photo.src"
      >
    </template>
    <!-- The same photo, blurred and darkened, behind the words. -->
    <template #back>
      <img v-if="backNeeded" class="blurred" :src="photo.thumb" alt="" decoding="async">
      <span class="info">
        <span class="words">
          <span class="big">{{ photo.title }}</span>
          {{ photo.camera }} with {{ photo.film }}
        </span>
      </span>
    </template>
  </FlipTile>
</template>

<style scoped>
img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.blurred {
  filter: blur(18px) brightness(0.35);
  transform: scale(1.15); /* hides the blur's soft edges */
}

.info {
  position: absolute;
  inset: 0;
  container-type: inline-size;
}

.words {
  position: absolute;
  inset: auto 20px 20px;
}

@media (max-width: 767px) {
  .words { inset: auto 14px 14px; font-size: 13px; line-height: 1.4; }
}
</style>
