<script setup lang="ts">
import { copied, copyEmail } from '../copyEmail'
import { EMAIL, GITHUB, LINKEDIN } from '../links'
</script>

<template>
  <footer>
    <a class="contact" :class="{ copied }" :href="EMAIL" title="Copy my email address" @click="copyEmail">
      <span>Contact</span>
      <span>Copied!</span>
    </a>
    <img src="/images/star.webp" alt="" width="151" height="120" loading="lazy" decoding="async">
    <a :href="GITHUB" target="_blank" rel="me noopener">GitHub</a>
    <img src="/images/star.webp" alt="" width="151" height="120" loading="lazy" decoding="async">
    <a :href="LINKEDIN" target="_blank" rel="me noopener">LinkedIn</a>
  </footer>
</template>

<style scoped>
footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(8px, 3vw, 20px);
  padding: 44px 0 38px;
  font-size: clamp(18px, 5vw, 24px);
  font-weight: 600;
  letter-spacing: -0.02em;
}

/* Padded, so they're easy to tap. */
a {
  padding: 8px 4px;
  color: #f2f2f2;
  text-decoration: none;
}

/* Both words share one spot, so the other links don't move when they swap. */
.contact { display: grid; }
.contact span { grid-area: 1 / 1; text-align: center; }
.contact.copied { color: #5fd08a; }
.contact:not(.copied) span:last-child, .contact.copied span:first-child { visibility: hidden; }

a:hover { text-decoration: underline; text-underline-offset: 0.2em; }

img {
  width: auto;
  height: 0.9em;
}
</style>
