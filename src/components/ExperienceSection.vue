<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { vScrollScale } from '../scrollScale'
import ScrollingHeading from './ScrollingHeading.vue'
import Watermark from './Watermark.vue'

// Each entry gets its own sticky panel, in this order, taken from Ryan's resume
// (public/RyanBurkeResume.pdf). Bullets are trusted, hand-written HTML so phrases can be
// colored with the .red and .blue classes.
type Job = {
  title: string
  at: string
  link?: string
  dates: string
  bullets: string[]
  tech: string[]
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
      `One of 12 engineers on the company's <span class="blue">architecture group</span>, setting standards for security, testing
        and technology adoption; helped lead the move of end-to-end testing to <span class="red">Playwright</span>.`,
      `Go-to technical <span class="blue">mentor</span> across teams, turning business requirements into technical plans and estimates.`,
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
      `Raised platform uptime from 97.6% to <span class="red">99.9%</span> and cut severity incidents by
        <span class="blue">30%</span> with service isolation, fault-tolerant messaging, retries and graceful degradation.`,
      `Designed <span class="blue">REST APIs</span>, data contracts, shared internal libraries and test suites used across teams.`,
      `Sped up the frontend with non-blocking CSS and client-side caching; built <span class="red">Grafana</span> dashboards
        and alerts to catch issues before customers did.`,
    ],
    tech: ['C#', 'ASP.NET Core', 'SQL', 'Entity Framework Core', 'Dapper', 'RabbitMQ', 'Azure', 'IIS', 'Grafana', 'REST API Design', 'Distributed Systems', 'Resilience Patterns', 'CI/CD'],
  },
  {
    title: 'SARS-CoV-2 Genome Variant',
    at: 'on GitHub',
    link: 'https://github.com/RyanDBurke/coronavirus-genome-variant',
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
  }, { threshold: 0.3 })
  sections.value.forEach(section => observer!.observe(section))
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <div id="experience">
  <!-- The heading scrolls away normally; each entry's panel below then sticks on its own. -->
  <ScrollingHeading :words="['EXPERIENCE']" />
  <Watermark word="EXPERIENCE">
  <div v-for="(job, i) in jobs" :key="job.title" class="experience-scroll">
    <section ref="sections" class="panel" :aria-label="job.title" :class="{ visible: visible[i] }">
      <!-- The title, dates, bullets, and tech line fade in in order. -->
      <div v-scroll-scale class="jobs">
        <h3 class="fade" style="--i: 0">
          <img class="title-star" src="/images/star.png" alt="" width="797" height="633" />
          <span class="title-text">
            {{ job.title }}
            <a v-if="job.link" class="company" :href="job.link" target="_blank" rel="noopener noreferrer">{{ job.at }}</a>
            <span v-else class="company">{{ job.at }}</span>
          </span>
          <img class="title-star flipped" src="/images/star.png" alt="" width="797" height="633" />
        </h3>
        <p class="fade dates" style="--i: 1">{{ job.dates }}</p>
        <!-- eslint-disable vue/no-v-html -- static, hand-written markup above -->
        <ul v-if="job.bullets.length > 1" class="fade description" style="--i: 2">
          <li v-for="(bullet, b) in job.bullets" :key="b" v-html="bullet"></li>
        </ul>
        <p v-else-if="job.bullets.length" class="fade description single" style="--i: 2" v-html="job.bullets[0]"></p>
        <!-- eslint-enable vue/no-v-html -->
        <div v-if="job.tech.length" class="fade meta tech tech-marquee" style="--i: 3">
          <span class="visually-hidden">{{ job.tech.join(', ') }}</span>
          <div class="tech-track" aria-hidden="true">
            <div v-for="row in 2" :key="row" class="tech-row">
              <span v-for="tool in job.tech" :key="tool" class="tech-item">
                {{ tool }} <span class="tech-star">//</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
  </Watermark>
  </div>
</template>

<style scoped>
.experience-scroll {
  height: 125vh;
}

.panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  place-items: center;
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100svh; /* the visible screen with the phone toolbar showing, like the intro */
  overflow-x: clip;
  padding: 5rem 1rem;
}

.jobs {
  min-width: 0;
  width: 70vw; /* matches the About section's paragraph width */
  text-align: center;
}

h3 {
  margin: 0 0 0.5rem;
  /* Keep titles readable on shorter screens. */
  font-size: min(max(1.25rem, 2.4vw), 3.6dvh);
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
  opacity: 0.6;
}

.meta {
  margin: 0 0 0.25rem;
  font-size: min(max(0.8rem, 1.1vw), 1.8dvh);
  opacity: 0.7;
}

.dates {
  margin: 0;
  font-size: min(max(0.9rem, 1.2vw), 2.2dvh);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.6;
}

.visible .dates {
  opacity: 0.6;
}

/* Bullets read left to right in a centered column, smaller than the About paragraph so four
   of them fit on one pinned screen. */
.description {
  width: 100%;
  max-width: 58rem;
  margin: 1.5rem auto 0;
  padding: 0;
  list-style: none;
  font-size: min(max(1.05rem, 1.5vw), 3dvh);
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
  height: 1.27em; /* flower2.png is 597x890 */
  background: url('/images/flower2.png') center / contain no-repeat;
}

/* A one-line project summary stays centered and a little larger. */
.description.single {
  font-size: min(max(1.25rem, 2.2vw), 4dvh);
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

a.company {
  color: inherit;
  text-underline-offset: 0.15em;
}

.tech {
  margin-top: 0.75rem;
}

.tech-marquee {
  position: relative;
  width: 100%;
  overflow: hidden;
  font-size: clamp(1rem, 1.5vw, 1.3rem);
  line-height: 2.5rem;
  white-space: nowrap;
}

.tech-track {
  display: flex;
  width: max-content;
  animation: tech-scroll-right 30s linear infinite;
}

.tech-row {
  display: flex;
  flex: 0 0 auto;
  gap: 1.5rem;
  padding-right: 1.5rem;
}

.tech-item {
  display: inline-flex;
  align-items: center;
  gap: 1.5rem;
}

.tech-star {
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 1em;
  font-family: 'Oi', cursive;
  line-height: 1;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@keyframes tech-scroll-right {
  from { transform: translateX(-50%); }
  to { transform: translateX(0); }
}

@media (max-width: 767px) {
  .panel {padding:4.5rem 1rem 1rem}
  .jobs {width:100%}
  h3 {
    font-size: min(7vw, 3.5dvh);
    /* Stars sit on either side of the two-line title, centered on its full height. */
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .title-star {
    flex: none;
  }

  .meta {
    font-size: min(4vw, 2.5dvh);
  }

  .dates {
    font-size: min(3.6vw, 2dvh);
  }

  .description {
    font-size: min(4.3vw, 2.3dvh);
    width: 100%;
  }

  .description.single {
    font-size: min(6.5vw, 3dvh);
  }

  .tech-marquee {
    line-height: min(2.5rem, 5dvh);
  }

}

/* Tighter spacing on short phones. */
@media (max-width: 767px) and (max-height: 760px) {
  .description {
    margin-top: 0.75rem;
    font-size: min(4vw, 2.1dvh);
    line-height: 1.4;
  }

  .description li + li {
    margin-top: 0.45em;
  }

  .description.single {
    font-size: min(6vw, 2.8dvh);
  }

  /* Four bullets and a two-line title only just fit, so the title steps down too. */
  h3 {
    font-size: min(6.5vw, 3.2dvh);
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

.visible .tech-marquee {
  opacity: 1;
}

@keyframes fade-in {
  from { opacity: 0; transform: translateY(0.5rem); }
}

@media (prefers-reduced-motion: reduce) {
  .visible .fade { animation: none; }
  .tech-track { animation: none; transform: translateX(-50%); }
}
</style>
