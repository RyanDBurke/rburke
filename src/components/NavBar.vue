<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

// Pages other than the main one pass `home`, the main page's path, so the links lead back to its sections.
const { home = '' } = defineProps<{ home?: string }>()

// `starAfter` splits a label with a small star after that part.
const sections: { id: string; label: string; act: string; starAfter?: string }[] = [
  { id: 'intro', label: 'HOME', act: 'PROLOGUE' },
  { id: 'about', label: 'ABOUT', act: 'ACT I' },
  { id: 'experience', label: 'EXPERIENCE', act: 'ACT II' },
  { id: 'bean', label: 'BEAN', act: 'ACT III' },
  { id: 'photography', label: 'FILM', act: 'ACT IV' },
  { id: 'golf', label: 'GOLF', act: 'ACT V' },
  { id: 'contact', label: 'CONTACT', act: 'EPILOGUE', starAfter: 'CON' },
]

const open = ref(false)
const menuButton = ref<HTMLButtonElement>()
const navBar = ref<HTMLElement>()
const menu = ref<HTMLElement>()

// The section on screen: the last one whose top has passed the upper third of the screen.
// The menu marks it so you can see where you are. Other pages have no sections, so nothing is marked.
const current = ref(home ? '' : 'intro')
let frame: number | undefined

function updateCurrent() {
  frame = undefined
  if (home) return
  const line = window.innerHeight / 3
  let id = sections[0].id
  for (const section of sections) {
    const el = document.getElementById(section.id)
    if (el && el.getBoundingClientRect().top <= line) id = section.id
  }
  current.value = id
}

function scheduleUpdate() {
  if (frame === undefined) frame = requestAnimationFrame(updateCurrent)
}

// Escape closes the open menu and puts focus back on the menu button.
function onKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !open.value) return
  open.value = false
  nextTick(() => menuButton.value?.focus())
}

// While the menu is open, the page behind it holds still and can't be reached with Tab or a
// screen reader; only the nav bar, the menu and the theme picker (drawn above the menu) can.
// (The main page's content is inside #app; on /blip and /tray-young, <main> sits beside it.)
// Runs right away (sync), so a menu link's jump happens after the page is unlocked.
watch(open, isOpen => {
  if (isOpen) updateCurrent()
  document.documentElement.classList.toggle('menu-open', isOpen)
  for (const el of document.querySelectorAll<HTMLElement>('#app > *, body > main')) {
    if (el !== navBar.value && el !== menu.value && !el.classList.contains('theme-picker')) el.inert = isOpen
  }
}, { flush: 'sync' })

// Only Chromium can warp what's behind the nav with an SVG filter; Safari and Firefox
// would draw nothing, so they keep the plain frosted glass.
const warp = ref(false)
onMounted(() => {
  warp.value = 'userAgentData' in navigator
  updateCurrent()
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate)
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', scheduleUpdate)
  window.removeEventListener('resize', scheduleUpdate)
  window.removeEventListener('keydown', onKeydown)
  if (frame !== undefined) cancelAnimationFrame(frame)
  open.value = false
})
</script>

<template>
  <!-- Ribbed-glass distortion for the nav's backdrop: noise that's stretched sideways nudges what's behind it. -->
  <svg class="filters" aria-hidden="true">
    <filter id="nav-glass" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.008 0.06" numOctaves="2" seed="3" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="24" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </svg>

  <nav ref="navBar" :class="{ open, warp }">
    <a class="logo" :href="`${home}#intro`" @click="open = false">RB</a>
    <button
      ref="menuButton"
      class="menu-button"
      :class="{ open }"
      :aria-expanded="open"
      aria-controls="nav-menu"
      :aria-label="open ? 'Close menu' : 'Open menu'"
      @click="open = !open"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>
  </nav>

  <!-- Kept outside <nav>: its transform would trap a fixed-position child inside it. -->
  <div id="nav-menu" ref="menu" class="menu" :class="{ open }">
    <ul>
      <li v-for="section in sections" :key="section.id">
        <a
          :href="`${home}#${section.id}`"
          :class="{ current: current === section.id }"
          :aria-current="current === section.id ? 'location' : undefined"
          @click="open = false"
        >
          <span class="act">{{ section.act }}</span>
          <span v-if="section.starAfter" class="label">{{ section.starAfter }}<img class="label-star" src="/images/star.webp" alt="" loading="lazy" decoding="async" width="151" height="120">{{ section.label.slice(section.starAfter.length) }}</span>
          <span v-else class="label">{{ section.label }}</span>
        </a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
nav {
  position: fixed;
  top: 1rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  width: 80%;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 0.5rem 1rem;
  /* A pane of glass: faintly tinted, with a bright top edge, blurring the page behind it. */
  background: var(--nav-tint);
  border: 1px solid rgb(var(--cream-rgb) / 0.25);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 4px 20px rgba(0, 0, 0, 0.15);
  -webkit-backdrop-filter: blur(3px) saturate(1.5);
  backdrop-filter: blur(3px) saturate(1.5);
  /* Keeps the text readable over light photos. */
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  transition: background 0.5s ease;
}

nav.warp {
  backdrop-filter: url(#nav-glass) blur(1px) saturate(1.5);
}

nav.open {
  background: var(--page-background);
}

.filters {
  position: absolute;
  width: 0;
  height: 0;
}

@media (min-width: 768px) {
  nav { width: 25%; }
}

a {
  color: inherit;
  text-decoration: none;
}

.logo {
  grid-column: 2;
  font-size: 1.25rem;
  font-weight: 700;
}

.menu-button {
  grid-column: 3;
  justify-self: end;
  display: grid;
  gap: 4px;
  padding: 0.5rem;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
}

.menu-button span {
  display: block;
  width: 20px;
  height: 2px;
  background: currentColor;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

/* Hamburger turns into an X while the menu is open. */
.menu-button.open span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
.menu-button.open span:nth-child(2) { opacity: 0; }
.menu-button.open span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }

/* Full-screen menu that slides down from the top. */
.menu {
  position: fixed;
  inset: 0;
  z-index: 9;
  display: flex;
  align-items: center;
  padding: 0 10vw;
  background: var(--page-background);
  transform: translateY(-100%);
  visibility: hidden;
  transition: transform 0.5s ease, visibility 0s 0.5s;
}

.menu.open {
  transform: translateY(0);
  visibility: visible;
  transition: transform 0.5s ease;
}

/* Two columns shared by every row, so the labels line up however wide each act number is. */
.menu ul {
  display: grid;
  grid-template-columns: auto auto;
  column-gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.menu li {
  display: contents;
}

.menu a {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: subgrid;
  align-items: baseline;
  font-size: clamp(2.5rem, 8vw, 5rem);
  line-height: 1.2;
}

.act {
  font-size: 1rem;
  opacity: 0.5;
}

.label {
  opacity: 0.6;
  transition: opacity 0.2s ease;
}

/* The small star inside a label, sized to the letters. */
.label-star {
  height: 0.4em;
  width: auto;
  margin: 0 0.1em;
  vertical-align: 0.15em;
}

.menu a:hover .label,
.menu a:focus-visible .label {
  opacity: 1;
}

/* The section you're in: full brightness, with its act number in the site's red. */
.menu a.current .label {
  opacity: 1;
}

.menu a.current .act {
  color: var(--accent);
  opacity: 1;
}

/* Phones: the all-caps labels are wide, so they size to the screen to keep EXPERIENCE whole. */
@media (max-width: 767px) {
  .menu {
    padding: 0 7vw;
  }

  .menu a {
    font-size: 7.4vw;
  }
}

@media (prefers-reduced-motion: reduce) {
  nav, .menu, .menu.open, .menu-button span { transition: none; }
}
</style>
