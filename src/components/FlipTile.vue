<script setup lang="ts">
// A tile that turns over when it's clicked, and back when it's clicked again. The whole tile is a
// button, unless it has links on its front: those can't go inside a button, so give it a `label` and
// it gets a button of its own for the keyboard and screen readers. (The links should stop their clicks.)
import { ref } from 'vue'

const { label } = defineProps<{ label?: string }>()

const flipped = ref(false)
</script>

<template>
  <component
    :is="label ? 'div' : 'button'"
    :type="label ? undefined : 'button'"
    class="flip"
    :class="{ flipped }"
    :aria-pressed="label ? undefined : flipped"
    @click="flipped = !flipped"
  >
    <button v-if="label" type="button" class="cover" :aria-label="label" :aria-pressed="flipped" />
    <span class="card">
      <span class="face" :inert="(label && flipped) || undefined"><slot name="front" /></span>
      <span class="face back" :aria-hidden="!flipped"><slot name="back" /></span>
    </span>
  </component>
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

/* Under the card, so only its focus outline shows. */
.cover {
  position: absolute;
  inset: 0;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: none;
}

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
