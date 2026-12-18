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
  repo?: string // shown as a GitHub icon after the title
  dates: string
  bullets: string[]
  tech: string[]
  clips?: { video: string; still: string; alt: string; label: string; caption: string }[]
}

const jobs: Job[] = [
  {
    title: 'Senior Full Stack Software Engineer',
    at: 'at DealerOn',
    dates: 'February 2026 – Present',
    bullets: [
      `Led the migration of the mission-critical <span class="red">Leads platform</span> (<span class="blue">500K+ leads/day</span>)
        from a monolith to three independently deployable microservices, with <span class="red">zero downtime</span> and no data loss.`,
      `Built a greenfield, drag-and-drop <span class="blue">page editor</span> and rendering platform,
        launched to <span class="red">8,000+ dealerships</span>, giving dealers a modern, no-code way to design their sites.`,
      `One of a few select engineers on the company's <span class="blue">architecture group</span>, setting standards for security, testing
        and technology adoption; helped lead the move of end-to-end testing to <span class="red">Playwright</span>.`,
      `Subject matter expert and <span class="blue">technical resource</span> for engineers across teams, turning business requirements into technical plans and estimates.`,
    ],
    tech: ['C#', '.NET', 'TypeScript', 'Vue.js', 'Razor', 'RabbitMQ', 'Azure Service Bus', 'MassTransit', 'Azure', 'SQL', 'Redis', 'Docker', '.NET Aspire', 'Playwright', 'Claude Code', 'Microservices', 'Event-Driven Architecture'],
  },
  {
    title: 'Full Stack Software Engineer',
    at: 'at DealerOn',
    dates: 'February 2021 – February 2026',
    bullets: [
      `Co-led the decomposition of the company's largest legacy monolith (<span class="blue">900K+ requests/day</span>)
        into <span class="red">six independently owned services</span> across 7 engineering teams.`,
      `Raised our Leads platform's uptime from 97.6% to <span class="red">99.9%</span> and cut severity incidents by
        <span class="blue">30%</span> with service isolation, fault-tolerant messaging, retries and graceful degradation.`,
      `Designed <span class="blue">REST APIs</span>, data contracts, shared internal libraries and test suites used across teams.`,
      `Sped up the frontend with non-blocking CSS and client-side caching; built <span class="red">Grafana</span> dashboards
        and alerts to catch issues before customers did.`,
    ],
    tech: ['C#', 'ASP.NET Core', 'SQL', 'Entity Framework Core', 'Dapper', 'RabbitMQ', 'Azure', 'IIS', 'Grafana', 'REST API Design', 'Distributed Systems', 'Resilience Patterns', 'CI/CD'],
  },
  {
    title: 'Blip',
    page: '/blip',
    repo: 'https://github.com/RyanDBurke/blip',
    dates: 'Side project',
    bullets: [
      `A small <span class="together"><span class="red">Frenchie</span> <img class="inline-pic" src="/images/bean.webp" alt="" loading="lazy" decoding="async" width="211" height="200"></span> who sits in your Windows taskbar and keeps an eye on your
        <span class="blue">Claude Code</span> sessions.`,
    ],
    // The promo videos from Blip's README, made in the blip-promo project. The /blip page (public/blip.html)
    // shows the same files. Captions use the dots from the app, also from Blip's README.
    clips: [
      {
        video: '/videos/blip-demo.mp4',
        still: '/videos/blip-demo.webp',
        alt: "A prompt is sent to Claude Code and Blip's dot in the taskbar blinks yellow. It turns red when Claude asks a question, yellow again once it's answered, and green when Claude is done.",
        label: 'Yellow while Claude thinks, red when it needs you, green when it’s done.',
        caption: `<span class="phrase"><img class="dot" src="/images/blip-dot-yellow.png" alt="Yellow" width="48" height="48"> while Claude thinks,</span> <span class="phrase"><img class="dot" src="/images/blip-dot-red.png" alt="red" width="48" height="48"> when it needs you,</span> <span class="phrase"><img class="dot" src="/images/blip-dot-green.png" alt="green" width="48" height="48"> when it’s done.</span>`,
      },
      {
        video: '/videos/blip-sessions.mp4',
        still: '/videos/blip-sessions.webp',
        alt: "Each new Claude Code session gets a dot in the taskbar, up to five; later sessions share the last one. Hovering over a dot shows its sessions and their status, and clicking a red one opens that session's tab in Windows Terminal.",
        label: 'Every session gets its own dot. Click one to jump to it.',
        caption: `Every session gets its <span class="phrase">own <img class="dot" src="/images/blip-dot-gray.png" alt="dot" width="48" height="48">.</span> Click one to jump to it.`,
      },
    ],
    tech: ['Go', 'Windows API', 'Claude Code Hooks', 'GitHub Actions', 'Remotion'],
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
    dates: 'December 2020',
    bullets: [
      `<span class="blue">The Scholar Program</span>`,
      `<span class="red">UMD Filmmakers</span>`,
      `<span class="blue">Code: Black</span>`,
    ],
    tech: [],
  },
]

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
            <template v-else>{{ job.title }}</template>{{ ' ' }}
            <a v-if="job.repo" class="repo" :href="job.repo" target="_blank" rel="noopener noreferrer" :aria-label="`${job.title} on GitHub`" title="GitHub">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
            </a>
            <span v-else class="company">{{ job.at }}</span>
          </span>
          <img class="title-star flipped" src="/images/star.webp" alt="" loading="lazy" decoding="async" width="151" height="120" />
        </h3>
        <p class="fade dates" style="--i: 1">{{ job.dates }}</p>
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
        <ul v-if="job.tech.length" class="fade meta tech" style="--i: 3" aria-label="Tech used">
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

.company {
  white-space: nowrap;
  font-size: 0.6em;
  opacity: 0.75;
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

/* A project's videos, stacked at the same width as the bullets. */
.clips {
  display: grid;
  gap: 2rem;
  max-width: 58rem;
  margin: 2rem auto 0;
}

a.page {
  color: inherit;
  text-underline-offset: 0.15em;
}

/* The GitHub icon after a project's title, about as tall as its capitals. */
.repo {
  display: inline-block;
  margin-left: 0.1em;
  color: inherit;
  vertical-align: -0.1em;
}

.repo svg {
  display: block;
  width: 0.85em;
  height: 0.85em;
  fill: currentColor;
}

.repo:hover {
  color: var(--gold);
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
