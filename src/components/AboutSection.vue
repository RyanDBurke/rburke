<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { vReveal } from '../reveal'
import ScrollingHeading from './ScrollingHeading.vue'
import Watermark from './Watermark.vue'

// Bean's speech bubble pops up for a moment: once on its own when the About panel first
// reaches the middle of the screen, then again each time someone clicks or taps Bean.
const BUBBLE_MS = 3000
const panel = ref<HTMLElement>()
const bubbleShown = ref(false)
let hideTimer: ReturnType<typeof setTimeout> | undefined
let frame: number | undefined

function popBubble() {
  bubbleShown.value = true
  clearTimeout(hideTimer)
  hideTimer = setTimeout(() => { bubbleShown.value = false }, BUBBLE_MS)
}

// The panel is in place once its middle reaches the middle of the screen.
function checkInPlace() {
  frame = undefined
  const bounds = panel.value?.getBoundingClientRect()
  if (!bounds || bounds.top + bounds.height / 2 > window.innerHeight / 2) return
  window.removeEventListener('scroll', scheduleCheck)
  popBubble()
}

function scheduleCheck() {
  if (frame === undefined) frame = requestAnimationFrame(checkInPlace)
}

onMounted(() => {
  window.addEventListener('scroll', scheduleCheck, { passive: true })
  scheduleCheck()
})

onUnmounted(() => {
  window.removeEventListener('scroll', scheduleCheck)
  if (frame !== undefined) cancelAnimationFrame(frame)
  clearTimeout(hideTimer)
})
</script>

<template>
  <!-- The heading sits above the paragraph; the nav link lands on it. -->
  <div id="about">
  <ScrollingHeading class="after-intro" heading="About" :words="['ABOUT']" />
  <Watermark word="ABOUT">
    <section ref="panel" aria-label="About">
      <div v-reveal>
        <!-- Bean's pixel speech bubble pops up when the panel reaches mid-screen, and on a click. -->
        <p>
          <!-- Keep explicit spaces where the source line breaks between sentences. -->
          <span class="lead">I'm Ryan</span> <a href="https://www.linkedin.com/in/ryanburke77/" target="_blank"
            rel="noopener noreferrer"><img class="inline-pic" src="/images/me.webp" alt="Ryan on LinkedIn" loading="lazy" decoding="async" width="127"
            height="160"></a><span class="muted">, a </span><span class="accent">senior software engineer</span><span class="muted"> living on the east coast.</span>{{ ' ' }}
          <br class="mobile-break"><br class="mobile-break"><span class="lead"><span class="blue">Professionally</span>,</span> <span class="muted">I architect thoughtfully-designed</span> <span class="accent">software systems</span><span class="muted">.</span>{{ ' ' }}
          <br class="mobile-break"><br class="mobile-break"><span class="lead">For fun,</span> <span class="muted">I play basketball, take film pics, mess around with
            <img class="inline-pic" src="/images/flower.webp" alt="" loading="lazy" decoding="async" width="177" height="160"> <span class="blue">oil pastels</span>, golf, and chill out with my dog</span> <span
            class="bean-tip" :class="{ show: bubbleShown }" tabindex="0" role="button" aria-label="Bean, my dog"
            @click="popBubble" @keydown.enter.prevent="popBubble" @keydown.space.prevent="popBubble"><img class="inline-pic"
            src="/images/bean.webp" alt="" loading="lazy" decoding="async" width="211" height="200"><span class="bubble" aria-hidden="true"><span
            class="bubble-box">this is bean</span><span class="bubble-tail"></span></span></span> <span class="muted">and <span class="blue">wife</span></span> <img
            class="inline-pic" src="/images/wife.webp" alt="" loading="lazy" decoding="async" width="135" height="160">
        </p>
      </div>
    </section>
  </Watermark>
  </div>
</template>

<style scoped>
/* About follows the intro, which has no watermark, so its ticker keeps the full gap
   that clears the floating nav. */
.ticker.after-intro {
  padding-top: 5rem;
}

/* The paragraph, centered, scrolling with the page like the sections after it. */
section {
  display: grid;
  place-items: center;
  overflow-x: clip;
  padding: 4rem 1rem 6rem;
}

p {
  margin: 0;
  width: 70vw;
  font-size: min(max(1.4rem, 3.15vw), 5.46svh);
  line-height: 1.4;
  text-align: center;
}

/* The opening words of each paragraph stand out from the rest. */
.lead {
  font-size: 1.15em;
}

.muted {
  font-size: 0.85em;
}

.accent {
  color: var(--accent);
  font-weight: 700;
  opacity: 1;
}

.blue {
  color: var(--accent-alt);
}

/* Small pictures that sit in the line of text, about as tall as the letters. */
.inline-pic {
  display: inline-block;
  width: auto;
  height: 1.2em;
  vertical-align: -0.2em;
}

.mobile-break {
  display: none;
}

/* Bean's picture, with an 8-bit speech bubble that pops up beneath him for a moment
   (see popBubble). */
.bean-tip {
  position: relative;
  display: inline-block;
  outline: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.bean-tip:focus-visible .inline-pic {
  outline: 2px solid var(--cream);
  outline-offset: 3px;
}

.bubble {
  --px: 0.28em; /* one "pixel" of the bubble, in the bubble's own font size */
  position: absolute;
  top: calc(100% + 0.3em);
  left: 50%;
  z-index: 10;
  display: flex;
  flex-direction: column-reverse; /* tail on top, pointing up at Bean */
  align-items: center;
  font-family: 'Press Start 2P', ui-monospace, monospace;
  font-size: 0.3em;
  font-weight: 400;
  line-height: 1;
  white-space: nowrap;
  color: var(--page-background);
  pointer-events: none;
  opacity: 0;
  transform: translate(-50%, -0.6em);
  /* Moves in two hard steps, like an old game sprite. */
  transition: opacity 0.16s steps(2), transform 0.16s steps(2);
  /* A hard, unblurred outline around the box and tail, so it reads over the text behind it. */
  filter:
    drop-shadow(var(--px) 0 0 var(--page-background)) drop-shadow(calc(-1 * var(--px)) 0 0 var(--page-background))
    drop-shadow(0 var(--px) 0 var(--page-background)) drop-shadow(0 calc(-1 * var(--px)) 0 var(--page-background));
}

.bean-tip.show .bubble {
  opacity: 1;
  transform: translate(-50%, 0);
}

/* A cream box with stepped, pixel-notched corners. */
.bubble-box {
  padding: 1.1em 1.3em;
  background: var(--cream);
  clip-path: polygon(
    var(--px) 0, calc(100% - var(--px)) 0, calc(100% - var(--px)) var(--px), 100% var(--px),
    100% calc(100% - var(--px)), calc(100% - var(--px)) calc(100% - var(--px)),
    calc(100% - var(--px)) 100%, var(--px) 100%, var(--px) calc(100% - var(--px)),
    0 calc(100% - var(--px)), 0 var(--px), var(--px) var(--px)
  );
}

/* The tail: a little staircase pointing up at Bean. */
.bubble-tail {
  width: calc(var(--px) * 4);
  height: calc(var(--px) * 3);
  margin-bottom: -1px; /* no seam between box and tail */
  background: var(--cream);
  clip-path: polygon(0 100%, 100% 100%, 100% 66%, 75% 66%, 75% 33%, 50% 33%, 50% 0, 25% 0, 25% 33%, 0 33%);
}

@media (prefers-reduced-motion: reduce) {
  .bubble { transition: none; }
}

/* Sized to fill the screen on phones. */
@media (max-width: 767px) {
  section > div,
  p {
    width: 100%;
  }

  p {
    font-size: min(7.5vw, 3.2svh);
    text-align: center;
  }

  .mobile-break {
    display: revert;
  }

}
</style>
