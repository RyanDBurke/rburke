<script setup lang="ts">
// Bean in 3D, turning his head to follow the cursor. A picture of him stands in until the 3D code
// has loaded, and stays if the browser can't draw 3D.
import { onMounted, onUnmounted, ref } from 'vue'
import type { setupBeanScene } from '../bean/setupScene'

const host = ref<HTMLElement>()
const ready = ref(false)
let scene: ReturnType<typeof setupBeanScene> | undefined
let observer: IntersectionObserver | undefined
let disposed = false

onMounted(() => {
  observer = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return
    observer?.disconnect()
    try {
      const { setupBeanScene } = await import('../bean/setupScene')
      if (disposed || !host.value) return
      scene = setupBeanScene(host.value)
      ready.value = true
    } catch { /* no WebGL; the picture stays */ }
  }, { rootMargin: '300px' })
  observer.observe(host.value!)
})

onUnmounted(() => {
  disposed = true
  observer?.disconnect()
  scene?.dispose()
})
</script>

<template>
  <div class="tile bean">
    <div ref="host" class="model" role="img" aria-label="Bean, a gray and tan French bulldog, turning his head to follow the cursor">
      <img v-show="!ready" src="/images/bean-3d.webp" alt="" loading="lazy" decoding="async" width="840" height="740">
    </div>
  </div>
</template>

<style scoped>
.bean {
  justify-content: center;
  background: #a685ff;
}

.model {
  position: relative;
  flex: none;
  width: 98%;
  margin: 0 auto;
  aspect-ratio: 420 / 370;
}

/* Laid over the box, so neither can change its size. */
.model img, .model :deep(canvas) {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

@media (max-width: 767px) {
  .model { width: 88%; }
}
</style>
