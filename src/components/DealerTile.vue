<script setup lang="ts">
import DealerPhone from './DealerPhone.vue'
import FitText from './FitText.vue'
import FlipTile from './FlipTile.vue'
</script>

<template>
  <FlipTile>
    <template #front>
      <span class="tile dealeron">
        <span>
          <img src="/images/dealeron.webp" alt="DealerOn" width="876" height="150">
          <span class="big">Software behind 8,000+ automotive dealerships</span>
        </span>
        <DealerPhone />
      </span>
    </template>
    <template #back>
      <span class="tile back">
        <FitText><span class="title">Senior Software Engineer</span> architecting and building complex cloud-native software systems</FitText>
      </span>
    </template>
  </FlipTile>
</template>

<style scoped>
/* The navy of the phone on the front. */
.back { background: #18315d; }
.title { color: #ff7319; }
</style>
