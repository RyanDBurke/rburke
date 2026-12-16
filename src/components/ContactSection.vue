<script setup lang="ts">
import { ref } from 'vue'
import ScrollCue from './ScrollCue.vue'
import ScrollingHeading from './ScrollingHeading.vue'
import Watermark from './Watermark.vue'
import { vReveal } from '../reveal'
import { vScrollScale } from '../scrollScale'

// `slot` picks the fan position, left to right. `label` names each icon for screen readers.
const links: { href: string, icon: string, label: string, slot: number, download?: string }[] = [
  { href: 'mailto:ryanburketv@gmail.com', icon: '/icons/email.png', label: 'Email Ryan', slot: 1 },
  { href: '/RyanBurkeResume.pdf', icon: '/icons/resume.png', label: 'Download Ryan\'s resume', download: 'RyanBurkeResume.pdf', slot: 2 },
  { href: 'https://github.com/RyanDBurke', icon: '/icons/github.svg', label: 'Ryan on GitHub', slot: 3 },
  { href: 'https://www.linkedin.com/in/ryanburke77/', icon: '/icons/linkedin.png', label: 'Ryan on LinkedIn', slot: 4 },
]

// Hover opens the folder on desktop; tapping toggles it on touch screens, which can't hover.
const open = ref(false)
</script>

<template>
  <!-- The heading sits above the contact folder; the nav link lands on it. -->
  <div id="contact">
  <ScrollingHeading :words="['CONTACT']" />
  <!-- Like the other sections, the folder sticks while this container scrolls past. -->
  <Watermark word="CONTACT">
  <div class="contact-scroll">
  <section aria-label="Contact">
    <!-- The folder grows as it scrolls up; the wrapper keeps that apart from the reveal's transform. -->
    <div v-scroll-scale class="contact-body">
    <p class="invite">Say hi</p>
    <div
      v-reveal
      class="folder-scene"
      :class="{ open }"
      role="button"
      tabindex="0"
      aria-label="Open contact folder"
      :aria-pressed="open"
      @click="open = !open"
      @keydown.enter.self.prevent="open = !open"
      @keydown.space.self.prevent="open = !open"
    >
      <!-- Back of the folder, with its tab. -->
      <svg class="folder-base" viewBox="0 0 48 40" aria-hidden="true">
        <path
          d="M4 8C4 6 6 4 8 4H18L22 8H40C42 8 44 10 44 12V34C44 36 42 38 40 38H8C6 38 4 36 4 34Z"
          fill="#f59e0b"
        />
      </svg>

      <!-- Contact icons tucked inside, which fan out when the folder opens. -->
      <div class="files">
        <a
          v-for="link in links"
          :key="link.href"
          :class="`file file-${link.slot}`"
          :href="link.href"
          :aria-label="link.label"
          :tabindex="open ? 0 : -1"
          :target="link.href.startsWith('http') ? '_blank' : undefined"
          :download="link.download"
          rel="noopener noreferrer"
          @click.stop
        >
          <img :src="link.icon" alt="" draggable="false">
        </a>
      </div>

      <!-- Front flap, which tips forward to open. -->
      <svg class="folder-front" viewBox="0 0 48 40" aria-hidden="true">
        <defs>
          <filter id="insetEdge">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.3" result="coloredBlur" />
            <feOffset in="coloredBlur" dx="0" dy="-0.8" result="offsetblur" />
            <feFlood flood-color="#000000" flood-opacity="0.2" result="offsetcolor" />
            <feComposite in="offsetcolor" in2="offsetblur" operator="in" result="offsetblur" />
            <feComposite in="offsetblur" in2="SourceGraphic" operator="in" result="offsetblur" />
          </filter>
        </defs>
        <path
          d="M4 18C4 16 6 14 8 14H40C42 14 44 16 44 18V34C44 36 42 38 40 38H8C6 38 4 36 4 34Z"
          fill="#fbbf24"
        />
        <!-- Pocket line across the flap. -->
        <rect x="12" y="17.6" width="24" height="0.8" rx="0.4" fill="#ffffff" filter="url(#insetEdge)" />
      </svg>
    </div>
    </div>

    <ScrollCue target="intro" label="back to top ↑" :marquee="false" />
  </section>
  </div>
  </Watermark>
  </div>
</template>

<style scoped>
/* Laid out like the other sections: a centered, full-screen panel that sticks while its
   taller container scrolls past. Sticky positioning also anchors the "back to top" cue. */
section {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: center;
  /* Keeps the folder clear of the floating nav and the "back to top" cue. */
  padding: 5rem 1rem;
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100svh; /* the visible screen with the phone toolbar showing, like the intro */
  /* The global `main > section` rule no longer reaches this section now that it sits under
     its heading, so it keeps the page from widening sideways itself. */
  overflow-x: clip;
}

.contact-scroll {
  height: 125vh;
}

@media (max-width: 767px) {
  section {
    padding: 4.5rem 1rem 1rem;
  }
}

.contact-body {
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* A plain invitation above the folder, so it's clear what the folder holds. */
.invite {
  margin: 0;
  font-size: clamp(2rem, 5vw, 4rem);
  font-weight: 700;
  line-height: 1.1;
}

/* Sizes are in em so the whole folder scales with this one font size. */
.folder-scene {
  position: relative;
  width: 15em;
  height: 10.5em;
  /* Room above for the icons to fan out into. */
  margin-top: 6em;
  /* The open fan spans about 24em, so narrow phones shrink it (the 3.7vw) to stay on screen. */
  font-size: min(max(14px, 1.6vw), 20px, 3.7vw);
  perspective: 100em;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.folder-base,
.folder-front,
.files {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.folder-base {
  z-index: 1;
}

.files {
  z-index: 2;
}

.file {
  position: absolute;
  /* Centered, so the icons spread out evenly on both sides. */
  left: 50%;
  top: 1em;
  width: 5.2em;
  height: 5.2em;
  transform-origin: bottom center;
  filter: drop-shadow(0 0.5em 1em rgba(0, 0, 0, 0.25));
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
  /* Tucked away, they can't be clicked by accident; they become links once the folder opens. */
  pointer-events: none;
}

.file img {
  display: block;
  width: 100%;
  height: 100%;
}
/* Closed: icons tucked in the folder, slightly fanned. Each icon's open position is kept in
   --open, so the click-to-open and hover rules below can share it. */
.file-1 {
  transform: translateX(calc(-50% - 1.8em)) translateY(-0.4em) rotate(-8deg) scale(0.95);
  --open: translateX(calc(-50% - 8.2em)) translateY(-4em) rotate(-14deg) scale(1.05);
  z-index: 3;
}

.file-2 {
  transform: translateX(calc(-50% - 0.6em)) translateY(-0.8em) rotate(-3deg) scale(0.95);
  --open: translateX(calc(-50% - 2.75em)) translateY(-5.4em) rotate(-4deg) scale(1.05);
  z-index: 4;
  transition-delay: 0.03s;
}

.file-3 {
  transform: translateX(calc(-50% + 0.6em)) translateY(-0.8em) rotate(3deg) scale(0.95);
  --open: translateX(calc(-50% + 2.75em)) translateY(-5.4em) rotate(4deg) scale(1.05);
  z-index: 5;
  transition-delay: 0.06s;
}

.file-4 {
  transform: translateX(calc(-50% + 1.8em)) translateY(-0.4em) rotate(8deg) scale(0.95);
  --open: translateX(calc(-50% + 8.2em)) translateY(-4em) rotate(14deg) scale(1.05);
  z-index: 6;
  transition-delay: 0.09s;
}

/* Open: icons rise out and fan apart. Their bottoms stay over the folder so the hover isn't lost on the way up. */
.folder-scene.open .file {
  pointer-events: auto;
  transform: var(--open);
}

/* The flap starts slightly open and tips further forward when the folder opens. */
.folder-front {
  z-index: 10;
  transform-origin: bottom;
  transform: rotateX(-20deg);
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.folder-scene.open .folder-front {
  transform: rotateX(-50deg) scaleY(0.82);
}

/* Only devices with a real hover open on hover, so a tap on a phone doesn't leave it stuck open. */
@media (hover: hover) {
  .folder-scene:hover .file {
    pointer-events: auto;
    transform: var(--open);
  }

  .folder-scene:hover .folder-front {
    transform: rotateX(-50deg) scaleY(0.82);
  }

  .folder-scene .file:hover img {
    transform: scale(1.08);
  }

  .file img {
    transition: transform 0.2s ease;
  }
}

.folder-scene:focus-visible,
.file:focus-visible {
  outline: 2px solid rgb(var(--cream-rgb) / 0.6);
  outline-offset: 0.5em;
  border-radius: 0.5em;
}

@media (prefers-reduced-motion: reduce) {
  .file,
  .file img,
  .folder-front {
    transition: none;
  }
}
</style>
