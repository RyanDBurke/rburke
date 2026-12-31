<script setup lang="ts">
import { copied, copyEmail } from '../copyEmail'
import { EMAIL, GITHUB, LINKEDIN } from '../links'
import profile from '../assets/profile.jpg?w=800&format=webp'
import profileSrcset from '../assets/profile.jpg?w=480;800;1200&format=webp&as=srcset'
import FlipTile from './FlipTile.vue'

// GitHub's and LinkedIn's logos are filled shapes. Email's envelope is drawn with lines instead.
const links = [
  { href: EMAIL, label: 'Copy my email address' },
  { href: GITHUB, label: 'GitHub', path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12' },
  { href: LINKEDIN, label: 'LinkedIn', path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
]
</script>

<template>
  <FlipTile label="Photo of Ryan">
    <template #front>
      <header class="tile info">
        <div class="name">
          <span class="avatar"><img src="/images/me.webp" alt="" width="127" height="160"></span>
          <div>
            <h1>Hi, I'm Ryan Burke</h1>
            <p class="place">Washington, DC</p>
          </div>
        </div>
        <p class="tagline">Software<br>Basketball<br>Oil Pastels<br>Golf &amp; Film</p>
        <nav aria-label="Contact">
          <!-- Email copies the address, so only the other two get a new tab. -->
          <a
            v-for="link in links"
            :key="link.label"
            :href="link.href"
            :target="link.path ? '_blank' : undefined"
            rel="me noopener"
            :aria-label="link.label"
            :title="link.label"
            :class="{ copied: copied && !link.path }"
            @click.stop="link.path || copyEmail($event)"
          >
            <svg v-if="!link.path" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <!-- A checkmark once it's copied, otherwise an envelope. -->
              <path :d="copied ? 'M4 12.5L9.5 18L20 6.5' : 'M2.5 5H21.5V19H2.5ZM2.5 5.5L12 13L21.5 5.5'" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
            </svg>
            <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path :d="link.path" /></svg>
          </a>
        </nav>
      </header>
    </template>
    <template #back>
      <img
        class="profile"
        fetchpriority="low"
        decoding="async"
        sizes="(max-width: 767px) 100vw, (max-width: 1110px) 50vw, 25vw"
        alt="Ryan in the Praça do Comércio in Lisbon at sunset"
        :srcset="profileSrcset"
        :src="profile"
      >
    </template>
  </FlipTile>
</template>

<style scoped>
.info {
  background: #f2f2f2;
  color: #0c0c0c;
}

.name {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  flex: none;
  display: flex;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #f0c14b;
  overflow: hidden;
}

.avatar img {
  width: 42px;
  height: 54px;
  margin-top: 3px;
  object-fit: contain;
}

h1 {
  margin: 0;
  font-size: min(22px, 8.3cqw); /* stays on one line on the smallest phones */
  line-height: 1.25;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.place {
  margin: 0;
  line-height: 1.35;
  color: #6b6b6b;
}

.tagline {
  margin: 0;
  font-size: clamp(32px, 15cqw, 64px);
  line-height: 1.14;
  font-weight: 600;
  letter-spacing: -0.025em;
}

.profile {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 85%; /* keeps Ryan's shoes in when the tile is short */
}

nav {
  display: flex;
  gap: 8px;
}

nav a {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 4px;
  background: #0c0c0c;
  color: #ffffff;
}

nav a:hover { background: #333333; }
nav a.copied { background: #1a7f45; }

/* The tile is light, so the page's white outline wouldn't show on it. */
nav a:focus-visible { outline-color: #0c0c0c; }

@media (max-width: 767px) {
  .tagline { font-size: 38px; }
}
</style>
