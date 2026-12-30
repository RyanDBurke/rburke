<script setup lang="ts">
import vanGogh from '../assets/pastels/van-gogh.jpg?w=800&format=webp'
import srcset from '../assets/pastels/van-gogh.jpg?w=320;480;800&format=webp&as=srcset'
import FitText from './FitText.vue'
import FlipTile from './FlipTile.vue'
</script>

<template>
  <FlipTile class="van-gogh">
    <template #front>
      <span class="tile front">
        <img
          loading="lazy"
          decoding="async"
          sizes="(max-width: 767px) 50vw, 16vw"
          alt="A round oil pastel portrait of Vincent van Gogh with red hair and beard, on green"
          width="800"
          height="800"
          :srcset="srcset"
          :src="vanGogh"
        >
      </span>
    </template>
    <template #back>
      <span class="tile back"><FitText><span class="title">Van Gogh</span> <span class="caption">8x8 Oil Pastel</span></FitText></span>
    </template>
  </FlipTile>
</template>

<style scoped>
.tile { padding: 14px; }
.front { padding: 0; align-items: center; justify-content: center; background: #f2c230; }
/* The green behind him. */
.back { background: #3d5238; }
.title { color: #f2c230; }

img {
  display: block;
  flex: none;
  width: calc(64% - 28px);
  height: auto;
  border: 5px solid #ffffff;
  border-radius: 50%;
}

@media (max-width: 767px) {
  img { width: calc(50% - 32px); border-width: 4px; }
}
</style>
