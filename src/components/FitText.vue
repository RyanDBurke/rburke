<script setup lang="ts">
// Text as large as it can be while still fitting its box, starting at the top and spread down to the
// bottom. The box takes whatever room its flex column has left. Anything with the `caption` class is then
// drawn at half that size, which leaves the title above it as large as if it weren't.
import { onBeforeUnmount, onMounted, ref } from 'vue'

const box = ref<HTMLElement>()
const text = ref<HTMLElement>()
let observer: ResizeObserver | undefined

const LINE = 1.1
const MAX_LINE = 1.35

function fit() {
  if (!box.value || !text.value) return
  const { clientWidth: width, clientHeight: height } = box.value
  if (!width || !height) return
  const el = text.value
  el.classList.remove('fitted')
  el.style.lineHeight = String(LINE)
  let size = 8
  let tooBig = height
  while (tooBig - size > 0.25) {
    const middle = (size + tooBig) / 2
    el.style.fontSize = `${middle}px`
    if (el.scrollWidth <= width && el.offsetHeight <= height) size = middle
    else tooBig = middle
  }
  el.style.fontSize = `${size}px`
  // Loosen the lines to take up what's left of the height.
  const lines = Math.round(el.offsetHeight / (size * LINE))
  el.style.lineHeight = String(Math.min(MAX_LINE, height / (lines * size)))
  el.classList.add('fitted')
}

onMounted(() => {
  observer = new ResizeObserver(fit)
  observer.observe(box.value!)
  // Again once the real font is in, since its letters are a different width.
  document.fonts.ready.then(fit)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <span ref="box" class="fit"><span ref="text" class="text"><slot /></span></span>
</template>

<style scoped>
.fit {
  flex: 1 1 0;
  min-height: 0;
  overflow: hidden;
}

.text {
  display: block;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.fitted :slotted(.caption) {
  display: block;
  margin-top: 0.3em;
  font-size: 0.5em;
  line-height: 1.3;
  letter-spacing: -0.02em;
}
</style>
