<script setup lang="ts">
// Says the email address was copied, near the bottom of the screen for a few seconds.
import { ADDRESS, copied } from '../copyEmail'
</script>

<template>
  <!-- Always on the page, so screen readers notice when the text appears. -->
  <div class="notice" role="status">
    <Transition>
      <p v-if="copied"><strong>Email copied</strong> {{ ADDRESS }}</p>
    </Transition>
  </div>
</template>

<style scoped>
.notice {
  position: fixed;
  z-index: 10;
  inset: auto 10px calc(108px + env(safe-area-inset-bottom)); /* clear of the footer's links */
  display: flex;
  justify-content: center;
  pointer-events: none;
}

p {
  margin: 0;
  padding: 12px 18px;
  border-radius: 4px;
  background: #f2f2f2;
  color: #0c0c0c;
  box-shadow: 0 4px 24px rgb(0 0 0 / 0.45);
}

strong {
  margin-right: 6px;
  font-weight: 600;
}

.v-enter-active, .v-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.v-enter-from, .v-leave-to { opacity: 0; transform: translateY(8px); }

@media (prefers-reduced-motion: reduce) {
  .v-enter-active, .v-leave-active { transition: none; }
}
</style>
