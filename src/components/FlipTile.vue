<script setup lang="ts">
// A tile that turns over when it's clicked, and back when it's clicked again.
import { ref } from 'vue'

const flipped = ref(false)
</script>

<template>
  <button type="button" class="flip" :class="{ flipped }" :aria-pressed="flipped" @click="flipped = !flipped">
    <span class="card">
      <span class="face"><slot name="front" /></span>
      <span class="face back" :aria-hidden="!flipped"><slot name="back" /></span>
    </span>
  </button>
</template>

<style scoped>
.flip {
  position: relative;
  display: block;
  padding: 0;
  background: none;
  color: #ffffff;
  perspective: 1600px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.card {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.flipped .card { transform: rotateY(180deg); }

/* Each side hides when it's turned away. */
.face {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: 4px;
  background: #1c1c1c;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
}

.back { transform: rotateY(180deg); }

/* No spin: the other side just swaps in. */
@media (prefers-reduced-motion: reduce) {
  .card { transition: none; }
}
</style>
