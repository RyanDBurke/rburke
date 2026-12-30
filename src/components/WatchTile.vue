<script setup lang="ts">
// A wide oil pastel. Clicking it flips it over to show its title.
import watch from '../assets/pastels/watch.jpg?w=800&format=webp'
import srcset from '../assets/pastels/watch.jpg?w=480;800;1200;1600&format=webp&as=srcset'
import FitText from './FitText.vue'
import FlipTile from './FlipTile.vue'
</script>

<template>
  <FlipTile>
    <template #front>
      <span class="strip">
        <img
          loading="lazy"
          decoding="async"
          sizes="(max-width: 1110px) 76vw, 38vw"
          alt="An oil pastel of two red eyes glancing sideways, framed in bright orange"
          :srcset="srcset"
          :src="watch"
        >
      </span>
    </template>
    <template #back>
      <span class="tile back"><FitText><span class="title">Watch</span> <span class="caption">5x7 Oil Pastel</span></FitText></span>
    </template>
  </FlipTile>
</template>

<style scoped>
.strip {
  display: block;
  height: 100%;
  background: #ff7626;
}

/* The painting isn't as wide as the tile, so its orange fades into the tile's at the sides. */
img {
  display: block;
  width: 76%;
  height: 100%;
  margin: 0 auto;
  object-fit: cover;
  mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
}

/* The slate around the eyes. */
.back { background: #2b383d; }
.title { color: #ff7626; }
</style>
