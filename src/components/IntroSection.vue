<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

// `red` and `blue` pick out words to show in the site's red or blue;
// `picture` puts a small image right after the word given in `after`.
const roles: { text: string; red?: string; blue?: string; picture?: { after: string; src: string } }[] = [
  { text: 'Software Engineer' },
  { text: 'Film Photographer', blue: 'Film' },
  { text: 'Oil Pastel Art Painter', red: 'Art Painter' },
  { text: 'Basketball Junkie', blue: 'Basketball', picture: { after: 'Junkie', src: '/images/bball.webp' } },
  { text: 'Twenty-Two Handicap Golfer', red: 'Golfer' },
  { text: 'Frank Ocean Listener', red: 'Listener', blue: 'Ocean' },
  { text: 'Diddy Kong Main', red: 'Kong' },
]

// Splits a descriptor into pieces, tagging the rust and ochre words with their color.
function pieces(role: (typeof roles)[number]) {
  const colors: Record<string, string> = {}
  if (role.red) colors[role.red] = 'red'
  if (role.blue) colors[role.blue] = 'blue'
  const words = Object.keys(colors)
  if (!words.length) return [{ text: role.text, color: '' }]
  return role.text
    .split(new RegExp(`(${words.join('|')})`))
    .filter(Boolean)
    .map(text => ({ text, color: colors[text] ?? '' }))
}

// Quick links under the name, so the resume and profiles are one click from the first screen.
const links = [
  { href: '/RyanBurkeResume.pdf', text: 'résumé', download: 'RyanBurkeResume.pdf' },
  { href: 'https://github.com/RyanDBurke', text: 'github' },
  { href: 'https://www.linkedin.com/in/ryanburke77/', text: 'linkedin' },
  { href: 'mailto:ryanburketv@gmail.com', text: 'email' },
]

// How far (in svh) the page scrolls per descriptor while the intro stays pinned.
const scrollPerRole = 12

// Each descriptor is a little fainter than the one above it, down to 0.4 so the last stays readable.
const roleOpacity = (i: number) => 0.9 - (i * 0.5) / (roles.length - 1)

// The first descriptor shows on load; scrolling through the pinned intro reveals the rest,
// and scrolling back up hides them again.
const section = ref<HTMLElement>()
const shown = ref(1)

function update() {
  const el = section.value!
  const scrolled = -el.getBoundingClientRect().top
  const perRole = (el.offsetHeight - window.innerHeight) / roles.length
  shown.value = Math.min(roles.length, Math.max(1, 1 + Math.floor(scrolled / perRole)))
}

onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
})

onUnmounted(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})
</script>

<template>
  <section id="intro" ref="section" :style="{ height: `calc(100svh + ${roles.length * scrollPerRole}svh)` }">
    <!-- Stays on screen while the section scrolls past underneath it. -->
    <div class="stage">
      <div>
        <h1>Ryan Burke</h1>
        <ul class="links" aria-label="Resume and profiles">
          <li v-for="link in links" :key="link.href">
            <a
              :href="link.href"
              :target="link.href.startsWith('http') ? '_blank' : undefined"
              :download="link.download"
              rel="noopener noreferrer"
            >{{ link.text }}</a>
          </li>
        </ul>
        <ul class="roles">
          <li
            v-for="(role, i) in roles"
            :key="role.text"
            :class="{ shown: i < shown }"
            :style="{ '--opacity': roleOpacity(i) }"
          >
            <template v-for="(piece, j) in pieces(role)" :key="j">
              <span :class="piece.color">{{ piece.text }}</span>
              <img v-if="role.picture?.after === piece.text.trim()" class="picture" :src="role.picture.src" alt="" decoding="async" width="98" height="96" />
            </template>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
section {
  padding: 0;
  text-align: center;
}

.stage {
  position: sticky;
  top: 0;
  height: 100svh;
  display: grid;
  place-items: center;
  padding: 1rem;
}

h1 {
  margin: 0;
  font-size: clamp(2.5rem, 10vw, 7rem);
  letter-spacing: -0.03em;
}

/* A quiet row of links between the name and the descriptors. */
.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0;
  margin: 0.4rem 0 0;
  padding: 0;
  list-style: none;
  font-size: clamp(0.95rem, 1.4vw, 1.15rem);
  animation: fade-in 1.2s ease 0.8s backwards;
}

/* The hand-drawn star from the doodles sits between each link. */
.links li + li::before {
  content: '';
  display: inline-block;
  width: 0.95em;
  height: 0.75em; /* star.webp is 151x120 */
  margin: 0 0.6em;
  vertical-align: -0.05em;
  background: url('/images/star.webp') center / contain no-repeat;
}

.links a {
  color: inherit;
  opacity: 0.7;
  text-decoration: underline;
  text-decoration-color: rgb(var(--cream-rgb) / 0.3);
  text-underline-offset: 0.2em;
  transition: opacity 0.2s ease;
}

.links a:hover,
.links a:focus-visible {
  opacity: 1;
}

.roles {
  margin: 1.25rem 0 0;
  padding: 0;
  list-style: none;
  font-size: clamp(1.125rem, 3vw, 1.75rem);
  line-height: 1.4;
  text-align: left;
}

@media (max-width: 767px) {
  h1 { font-size: 14vw; }
  .roles { font-size: 1.375rem; }
  /* Taller tap targets for fingers, without moving the text. */
  .links a { display: inline-block; padding: 0.6em 0; margin: -0.6em 0; }
}

.roles li {
  opacity: 0;
  transition: opacity 1.2s ease;
}

.roles li.shown {
  opacity: var(--opacity);
}

/* A small picture sitting in the line of text, sized to the letters. */
.picture {
  height: 1em;
  width: auto;
  margin: 0 0.15em;
  vertical-align: -0.12em;
}

/* Same rust and ochre as the rest of the site. */
.red {
  color: var(--accent);
}

.blue {
  color: var(--accent-alt);
}

/* The first descriptor fades in as soon as the page loads. */
.roles li:first-child {
  animation: fade-in 1.2s ease 0.4s backwards;
}

@keyframes fade-in {
  from { opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .roles li { transition: none; }
  .roles li:first-child, .links { animation: none; }
}
</style>
