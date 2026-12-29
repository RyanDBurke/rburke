<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import ScrollingHeading from './ScrollingHeading.vue'
import ProjectClip from './ProjectClip.vue'
import Watermark from './Watermark.vue'

// Each entry gets its own panel, in this order, taken from Ryan's resume
// (public/RyanBurkeResume.pdf). Bullets are trusted, hand-written HTML so phrases can be
// colored with the .red and .blue classes.
type Job = {
  title: string
  page?: string // the project's own page on this site, linked from its title
  at?: string
  repo?: string // shown as a GitHub icon under the dates, left of any download button
  dates: string
  download?: string // label of a button under the dates that opens the project's page
  bullets: string[]
  tech: string[]
  clips?: { video: string; still: string; mobileVideo: string; mobileStill: string; alt: string; label: string }[]
}

const jobs: Job[] = [
  {
    title: 'Senior Full Stack Software Engineer',
    at: 'at DealerOn',
    dates: '2021 – Present',
    bullets: [
      `Architecting complex automotive <span class="blue">cloud-native</span> software systems for over <span class="red">8,000 dealerships</span> in North America.`,
    ],
    tech: ['C#', '.NET', 'ASP.NET Core', 'TypeScript', 'Vue.js', 'Razor', 'SQL', 'Entity Framework Core', 'Dapper', 'RabbitMQ', 'Azure Service Bus', 'MassTransit', 'Azure', 'IIS', 'Redis', 'Docker', '.NET Aspire', 'Grafana', 'Playwright', 'Claude Code', 'REST API Design', 'Microservices', 'Event-Driven Architecture', 'Distributed Systems', 'Resilience Patterns', 'CI/CD'],
  },
  {
    title: 'Blip',
    page: '/blip',
    repo: 'https://github.com/RyanDBurke/blip',
    dates: 'Side project',
    download: 'Download for Windows',
    bullets: [
      `A <span class="together"><span class="red">watchdog</span> <img class="inline-pic" src="/images/bean.webp" alt="" loading="lazy" decoding="async" width="211" height="200"></span> for your
        <span class="blue">Claude Code</span> sessions. See what every agent is doing, right from your Windows taskbar.`,
    ],
    // The showcase video, wide and square (for phones), made in the showcase project. The /blip page (blip.html)
    // shows the same files.
    clips: [
      {
        video: '/videos/blip-showcase-desktop.mp4?v=4',
        still: '/videos/blip-showcase-desktop.webp?v=2',
        mobileVideo: '/videos/blip-showcase-mobile.mp4?v=4',
        mobileStill: '/videos/blip-showcase-mobile.webp?v=2',
        alt: "Each Claude Code session gets its own dot in the taskbar. A dot is yellow while Claude thinks, turns red when Claude needs your input and green when it's done. Clicking the red dot opens that session's tab in Windows Terminal.",
        label: 'Blip in the taskbar',
      },
    ],
    tech: ['Go', 'Windows API', 'Claude Code Hooks', 'GitHub Actions', 'PowerShell'],
  },
  {
    title: 'Tray Young',
    page: '/tray-young',
    repo: 'https://github.com/RyanDBurke/tray-young',
    dates: 'Side project',
    download: 'Download for Windows',
    bullets: [
      `<span class="red">NBA scores</span> and <span class="together"><span class="blue">tip-off times</span> <img class="inline-pic" src="/images/bball.webp" alt="" loading="lazy" decoding="async" width="98" height="96"></span>,
        right from your Windows tray.`,
    ],
    // Made in the showcase project, like Blip's. The /tray-young page (tray-young.html) shows the same files.
    clips: [
      {
        video: '/videos/tray-young-showcase-desktop.mp4?v=2',
        still: '/videos/tray-young-showcase-desktop.webp?v=2',
        mobileVideo: '/videos/tray-young-showcase-mobile.mp4?v=2',
        mobileStill: '/videos/tray-young-showcase-mobile.webp?v=2',
        alt: "A right-click on the basketball in the Windows tray opens a grid of all 30 NBA teams. Dallas is picked, so its live game moves to the top of the day's scores, with a star. A click on Yesterday shows its final scores, and a click on Tomorrow shows the next day's tip-off times.",
        label: 'Tray Young in the Windows tray',
      },
    ],
    tech: ['Go', 'Windows API', 'GitHub Actions', 'PowerShell'],
  },
  {
    title: 'SARS-CoV-2 Genome Variant',
    repo: 'https://github.com/RyanDBurke/coronavirus-genome-variant',
    dates: 'Side project',
    bullets: [
      `A <span class="blue">Windows desktop app</span> and <span class="red">command-line tool</span> that aligns
        sequencing reads to the <span class="blue">SARS-CoV-2</span> genome and shows where they differ from it.`,
    ],
    tech: ['C', 'TypeScript', 'Electron', 'Node.js', 'Dynamic Programming', 'Burrows-Wheeler Transform', 'Suffix Arrays', 'FM-Index', 'Playwright', 'GitHub Actions', 'Claude'],
  },
  {
    title: 'B.S. Computer Science',
    at: 'at University of Maryland, College Park',
    dates: '2020',
    bullets: [
      `Member of the <span class="blue">Scholars program</span>, <span class="red">UMD Filmmakers</span>, and <span class="blue">Code: Black</span>.`,
    ],
    tech: [],
  },
]

// The tech tags under each entry are hidden for now; set to true to show them again.
const showTech = false

const sections = ref<HTMLElement[]>([])
const visible = ref(jobs.map(() => false))
let observer: IntersectionObserver | undefined

// Fade each panel's content in the first time it scrolls into view.
onMounted(() => {
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      visible.value[sections.value.indexOf(entry.target as HTMLElement)] = true
      observer?.unobserve(entry.target)
    }
  }, { threshold: 0.1 })
  sections.value.forEach(section => observer!.observe(section))
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <div id="experience">
  <!-- The heading, then one panel per entry. -->
  <ScrollingHeading heading="Experience" :words="['EXPERIENCE']" />
  <Watermark word="EXPERIENCE">
    <section v-for="(job, i) in jobs" :key="job.title" ref="sections" class="panel" :aria-label="job.title" :class="{ visible: visible[i] }">
      <!-- The title, dates, bullets, and tech line fade in in order. -->
      <div class="jobs">
        <h3 class="fade" style="--i: 0">
          <img class="title-star" src="/images/star.webp" alt="" loading="lazy" decoding="async" width="151" height="120" />
          <span class="title-text">
            <a v-if="job.page" class="page" :href="job.page">{{ job.title }}</a>
            <template v-else>{{ job.title }}</template>
          </span>
          <img class="title-star flipped" src="/images/star.webp" alt="" loading="lazy" decoding="async" width="151" height="120" />
        </h3>
        <div class="where-when">
          <p v-if="job.at" class="fade company" style="--i: 1">{{ job.at }}</p>
          <p class="fade dates" style="--i: 1">{{ job.dates }}</p>
        </div>
        <p v-if="job.repo || job.download" class="fade links" style="--i: 2">
          <a v-if="job.repo" class="repo" :href="job.repo" target="_blank" rel="noopener noreferrer" :aria-label="`${job.title} on GitHub`" title="GitHub">
            <img src="/icons/github.svg" alt="" width="42" height="42">
          </a>
          <a v-if="job.download" class="button" :href="job.page">{{ job.download }}<span class="download-arrow" aria-hidden="true"></span></a>
        </p>
        <!-- eslint-disable vue/no-v-html -- static, hand-written markup above -->
        <ul v-if="job.bullets.length > 1" class="fade description" style="--i: 2">
          <li v-for="(bullet, b) in job.bullets" :key="b" v-html="bullet"></li>
        </ul>
        <p v-else-if="job.bullets.length" class="fade description single" style="--i: 2" v-html="job.bullets[0]"></p>
        <!-- eslint-enable vue/no-v-html -->
        <div v-if="job.clips" class="fade clips" style="--i: 3">
          <ProjectClip v-for="clip in job.clips" :key="clip.video" v-bind="clip" />
        </div>
        <!-- The tools used, as small outlined tags that wrap onto as many lines as needed. -->
        <ul v-if="showTech && job.tech.length" class="fade meta tech" style="--i: 3" aria-label="Tech used">
          <li v-for="tool in job.tech" :key="tool">{{ tool }}</li>
        </ul>
      </div>
    </section>
  </Watermark>
  </div>
</template>

<style scoped>
/* Entries stack one after another and scroll with the page. */
.panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: center;
  overflow-x: clip;
  padding: 3.5rem 1rem;
}

/* Every other entry sits on a full-width band, so it's clear where one ends and the next begins. */
.panel:nth-child(even) {
  background: var(--band);
  border-block: 1px solid rgb(var(--cream-rgb) / 0.2);
}

.jobs {
  min-width: 0;
  width: 70vw; /* matches the About section's paragraph width */
  text-align: center;
}

h3 {
  margin: 0 0 0.5rem;
  /* Keep titles readable on shorter screens. */
  font-size: min(max(1.25rem, 2.4vw), 3.6svh);
  line-height: 1.2;
}

/* The small stars drawn on either side of each title. */
.title-star {
  height: 0.9em;
  width: auto;
  margin-right: 0.3em;
  vertical-align: -0.1em;
}

/* The star after the title is mirrored, so the two face each other. */
.title-star.flipped {
  margin: 0 0 0 0.3em;
  transform: scaleX(-1);
}

/* Where the job or degree was and its dates, on one line under the title if they fit. */
.where-when {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: center;
  gap: 0.2rem 0.75rem;
}

.company {
  margin: 0;
  font-size: min(max(1rem, 1.45vw), 2.4svh);
  font-weight: 700;
}

.meta {
  margin: 0 0 0.25rem;
  font-size: min(max(0.8rem, 1.1vw), 1.8svh);
  opacity: 0.7;
}

.dates {
  margin: 0;
  font-size: min(max(0.9rem, 1.2vw), 2.2svh);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.6;
}

/* A project's GitHub icon and download button, side by side. */
.links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  margin: 1.25rem 0 0;
}

/* The same cream pill as the download buttons on /blip (see blip.html). */
.button {
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
  padding: 0.7rem 1.3rem;
  border-radius: 999px;
  background: var(--cream);
  color: var(--page-background);
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.2;
  text-decoration: none;
  transition: background 0.2s ease;
}

.button:hover {
  background: var(--gold);
}

.links a:focus-visible {
  outline: 2px solid var(--cream);
  outline-offset: 4px;
}

/* The arrow drawing is white, so it's used as a mask to take the button's text color. */
.download-arrow {
  width: 1em;
  height: 1.07em; /* download-arrow.webp is 60x64 */
  background: currentColor;
  mask: url('/images/download-arrow.webp') center / contain no-repeat;
}

/* Bullets read left to right in a centered column, a little smaller than the About paragraph. */
.description {
  width: 100%;
  max-width: 58rem;
  margin: 1.5rem auto 0;
  padding: 0;
  list-style: none;
  font-size: min(max(1.05rem, 1.5vw), 3svh);
  line-height: 1.45;
  text-align: left;
}

.description li {
  position: relative;
  padding-left: 1.6em;
}

.description li + li {
  margin-top: 0.7em;
}

/* The hand-drawn flower stands in for a bullet, its bloom level with the first line. */
.description li::before {
  content: '';
  position: absolute;
  left: 0.15em;
  top: 0.1em;
  width: 0.85em;
  height: 1.27em; /* flower2.webp is 80x120 */
  background: url('/images/flower2.webp') center / contain no-repeat;
}

/* A one-line project summary stays centered and a little larger. */
.description.single {
  font-size: min(max(1.25rem, 2.2vw), 4svh);
  text-align: center;
}

/* Same red and blue as the About section. :deep reaches the spans inside each v-html description. */
.description :deep(.red) {
  color: var(--accent);
}

.description :deep(.blue) {
  color: var(--accent-alt);
}

/* Keep each highlighted phrase (like "six years") on one line. */
.description :deep(.red),
.description :deep(.blue) {
  white-space: nowrap;
}

/* A small picture that sits in the line of text, same as the About section's, kept on the
   same line as the word before it. */
.description :deep(.inline-pic) {
  display: inline-block;
  width: auto;
  height: 1.2em;
  vertical-align: -0.2em;
}

.description :deep(.together) {
  white-space: nowrap;
}

/* A project's videos, stacked, no wider than the bullets. */
.clips {
  display: grid;
  gap: 2rem;
  max-width: 58rem;
  margin: 2rem auto 0;
}

a.page {
  color: inherit;
  text-decoration: none;
}

/* The same GitHub icon as the Contact section's, about as tall as the download button. */
.repo img {
  display: block;
  width: 2.6rem;
  height: 2.6rem;
  transition: transform 0.2s ease;
}

.repo:hover img {
  transform: scale(1.08);
}

/* The tools, centered under the bullets and no wider than them, as small outlined tags. */
.tech {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5em;
  max-width: 58rem;
  margin: 1.5rem auto 0;
  padding: 0;
  list-style: none;
  font-size: clamp(0.9rem, 1.2vw, 1.1rem);
  line-height: 1.4;
}

.tech li {
  padding: 0.2em 0.8em;
  border: 1px solid rgb(var(--cream-rgb) / 0.3);
  border-radius: 999px;
  white-space: nowrap;
}

@media (max-width: 767px) {
  .panel {padding: 2.5rem 1rem}
  .jobs {width:100%}
  h3 {
    font-size: min(7vw, 3.5svh);
    /* Stars sit on either side of the two-line title, centered on its full height. */
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .title-star {
    flex: none;
  }

  .meta {
    font-size: min(4vw, 2.5svh);
  }

  .dates {
    font-size: min(3.6vw, 2svh);
  }

  .description {
    font-size: min(4.3vw, 2.3svh);
    width: 100%;
  }

  .description.single {
    font-size: min(6.5vw, 3svh);
  }

}

/* Tighter spacing on short phones. */
@media (max-width: 767px) and (max-height: 760px) {
  .description {
    margin-top: 0.75rem;
  }
}

/* Each item fades in after the one above it once the section is in view. */
.fade {
  opacity: 0;
}

.visible .fade {
  opacity: 1;
  animation: fade-in 0.6s ease backwards;
  animation-delay: calc(var(--i) * 0.15s);
}

.visible .company {
  opacity: 0.75;
}

.visible .meta {
  opacity: 0.7;
}

/* After .visible .fade, so the dates stay a little dimmer than the title. */
.visible .dates {
  opacity: 0.6;
}

@keyframes fade-in {
  from { opacity: 0; transform: translateY(0.5rem); }
}

@media (prefers-reduced-motion: reduce) {
  .visible .fade { animation: none; }
}
</style>
