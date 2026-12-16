<script setup lang="ts">
import BeanViewer from './BeanViewer.vue'
import ScrollingHeading from './ScrollingHeading.vue'
import Watermark from './Watermark.vue'
</script>

<template>
  <!-- The heading (Bean's picture) sits above the 3D Bean; the nav link lands on it. -->
  <div id="bean">
  <ScrollingHeading heading="Bean" image="/images/bean.webp" />
  <Watermark word="BEAN">
    <section aria-label="Bean">
      <BeanViewer />
    </section>
  </Watermark>
  </div>
</template>

<style scoped>
/* The 3D viewer fills this panel, so it keeps a screen-sized height (it just doesn't pin). */
section {
  height: 100vh;
  height: 100svh; /* the visible screen with the phone toolbar showing, like the intro */
  /* The top padding clears the floating nav. */
  padding: 5rem 1rem 2rem;
}

@media (max-width: 767px) {
  section {
    padding: 4.5rem 1rem 1rem;
  }
}
</style>
