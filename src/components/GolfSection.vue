<script setup lang="ts">
import ScrollingHeading from './ScrollingHeading.vue'
import Watermark from './Watermark.vue'
import { vScrollScale } from '../scrollScale'

// A round's hole-by-hole card: par and Ryan's score for holes 1-18.
type Card = { pars: number[]; scores: number[] }
type Round = { score: number; date: string; course: string; card?: Card }

// Laytonsville Golf Course, par 71 (36 out, 35 in), from its published scorecard.
const laytonsvillePars = [4, 4, 3, 5, 3, 5, 4, 4, 4, 4, 4, 3, 4, 4, 4, 3, 4, 5]

// Each personal best, best score first. The first one is the current best and headlines the
// section; all of them show in the progression line under it. Add a new round to the top of
// the list when the record falls. The current best's `card` shows as its scorecard.
const rounds: Round[] = [
  {
    score: 93, date: 'July 15, 2026', course: 'Laytonsville',
    card: { pars: laytonsvillePars, scores: [5, 4, 5, 7, 3, 6, 4, 6, 5, 6, 6, 5, 4, 5, 6, 5, 4, 7] },
  },
  { score: 96, date: 'April 19, 2026', course: 'Laytonsville' },
  { score: 100, date: 'March 8, 2026', course: 'Needwood' },
  { score: 108, date: 'January 12, 2026', course: 'Northwest Park' },
  { score: 111, date: 'October 26, 2025', course: 'Fairway Hills' },
  { score: 119, date: 'August 29, 2025', course: 'Needwood' },
]

const best = rounds[0]
// The progression line under the scorecard reads oldest to newest, ending on the current best.
const trend = [...rounds].reverse()

// "August 29, 2025" -> "Aug 2025"
const shortDate = (date: string) => `${date.slice(0, 3)} ${date.slice(-4)}`

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)

// A card split into its two nines, as on a paper scorecard. The back nine also carries the total.
function nines(card: Card) {
  return [
    { label: 'Out', start: 0, total: false },
    { label: 'In', start: 9, total: true },
  ].map(({ label, start, total }) => ({
    label,
    holes: Array.from({ length: 9 }, (_, i) => ({
      number: start + i + 1,
      par: card.pars[start + i],
      score: card.scores[start + i],
    })),
    par: sum(card.pars.slice(start, start + 9)),
    score: sum(card.scores.slice(start, start + 9)),
    total: total ? { par: sum(card.pars), score: sum(card.scores) } : undefined,
  }))
}

// Scorecard markings: a circle under par, a box for a bogey, a double box for worse.
function mark(score: number, par: number) {
  const diff = score - par
  if (diff < 0) return 'under'
  if (diff === 1) return 'bogey'
  if (diff >= 2) return 'double'
  return ''
}
</script>

<template>
  <!-- The heading sits above the rounds; the nav link lands on it. -->
  <div id="golf">
  <ScrollingHeading :words="['GOLF']" />
  <!-- Like the other sections, the list sticks while this container scrolls past. -->
  <Watermark word="GOLF">
  <div class="golf-scroll">
    <section aria-label="Golf">
      <div v-scroll-scale class="rounds">
        <!-- The current best, with Ryan's picture and the golf icon. -->
        <p class="best">
          shot my <img class="inline-pic" src="/images/me.png" alt="" width="773" height="977"> personal best <span class="score">{{ best.score }}</span>
          on {{ best.date }} at <img class="inline-pic" src="/images/golf-flag.svg" alt="" width="600" height="560"> <span class="course">{{ best.course }}</span>
        </p>
        <!-- The round's scorecard, front nine and back nine. -->
        <div v-if="best.card" class="scorecard">
            <table v-for="nine in nines(best.card)" :key="nine.label">
              <caption class="visually-hidden">{{ best.course }}, {{ best.date }}: {{ nine.label === 'Out' ? 'front' : 'back' }} nine</caption>
              <tbody>
                <tr class="hole-row">
                  <th scope="row">Hole</th>
                  <th v-for="hole in nine.holes" :key="hole.number" scope="col">{{ hole.number }}</th>
                  <th scope="col" class="sum">{{ nine.label }}</th>
                  <th v-if="nine.total" scope="col" class="sum">Tot</th>
                </tr>
                <tr class="par-row">
                  <th scope="row">Par</th>
                  <td v-for="hole in nine.holes" :key="hole.number">{{ hole.par }}</td>
                  <td class="sum">{{ nine.par }}</td>
                  <td v-if="nine.total" class="sum">{{ nine.total.par }}</td>
                </tr>
                <tr class="score-row">
                  <th scope="row">Score</th>
                  <td v-for="hole in nine.holes" :key="hole.number">
                    <span :class="['mark', mark(hole.score, hole.par)]">{{ hole.score }}</span>
                  </td>
                  <td class="sum">{{ nine.score }}</td>
                  <td v-if="nine.total" class="sum">{{ nine.total.score }}</td>
                </tr>
              </tbody>
            </table>
        </div>
        <!-- Every personal best, oldest first, each one breaking the last. -->
        <ol class="trend" aria-label="Personal bests, oldest first">
          <li v-for="round in trend" :key="round.date" :class="{ current: round === best }">
            <span class="trend-score">{{ round.score }}</span>
            <span class="trend-meta">{{ shortDate(round.date) }}<br>{{ round.course }}</span>
          </li>
        </ol>
      </div>
    </section>
  </div>
  </Watermark>
  </div>
</template>

<style scoped>
.golf-scroll {
  height: 125vh;
}

/* Like the other sections: centered in a full-screen panel that sticks while its taller
   container scrolls past. */
section {
  display: grid;
  place-items: center;
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100svh; /* the visible screen with the phone toolbar showing, like the intro */
  overflow-x: clip;
  padding: 5rem 1rem;
}

.rounds {
  display: grid;
  gap: 0.6em;
  width: 70vw; /* matches the About section's paragraph width */
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: min(max(1.1rem, 2.2vw), 4dvh);
  line-height: 1.3;
  text-align: center;
}

/* Ryan's picture and the golf-hole icon, sitting in the line of text like the About section's. */
.inline-pic {
  display: inline-block;
  width: auto;
  height: 1.2em;
  vertical-align: -0.2em;
}

/* The current best: bigger, with the score in the site's red. */
.best {
  margin: 0;
  font-size: 1.35em;
  font-weight: 700;
}

/* Every personal best in a row, oldest to newest, with an arrow between each. The scores
   brighten toward the current best on the right. */
.trend {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
  gap: 0.4em 0;
  margin: 1.4em 0 0;
  padding: 0;
  list-style: none;
}

.trend li {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  padding: 0 1.1em;
  opacity: 0.55;
}

.trend li + li::before {
  content: '→';
  position: absolute;
  left: -0.45em;
  top: 0.1em;
  color: var(--accent);
  opacity: 0.8;
}

.trend li.current {
  opacity: 1;
}

.trend-score {
  font-size: 1.2em;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.trend li.current .trend-score {
  color: var(--accent);
}

.trend-meta {
  font-size: 0.5em;
  line-height: 1.35;
  opacity: 0.75;
}

.best .score {
  color: var(--accent);
}

.best .course {
  color: var(--accent-alt);
}

/* The scorecard under the current best: two nines, side by side where there's room. */
.scorecard {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.8em 1.2em;
  margin-top: 0.7em;
  font-size: 0.6em; /* the same size it had when it sat inside the larger best line */
  font-weight: 400;
}

.scorecard table {
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
}

.scorecard th,
.scorecard td {
  min-width: 2em;
  padding: 0.35em 0.25em;
  border: 1px solid rgb(var(--cream-rgb) / 0.22);
  text-align: center;
  line-height: 1.2;
}

/* Row labels down the left side. */
.scorecard th[scope="row"] {
  padding-inline: 0.6em;
  text-align: left;
  font-weight: 400;
  opacity: 0.7;
}

.hole-row th {
  font-weight: 400;
  opacity: 0.7;
}

.par-row td {
  opacity: 0.8;
}

.score-row td {
  font-weight: 700;
}

/* Out, In and Tot columns. */
.scorecard .sum {
  font-weight: 700;
  background: rgb(var(--cream-rgb) / 0.06);
}

.score-row .sum {
  color: var(--accent);
}

/* Scorecard markings around each hole's score. */
.mark {
  display: inline-grid;
  place-items: center;
  min-width: 1.5em;
  height: 1.5em;
}

.mark.under {
  border: 1px solid currentColor;
  border-radius: 50%;
}

.mark.bogey {
  border: 1px solid currentColor;
}

.mark.double {
  border: 1px solid currentColor;
  outline: 1px solid currentColor;
  outline-offset: 2px;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (max-width: 767px) {
  section {
    padding: 4.5rem 1rem 1rem;
  }

  .rounds {
    width: 100%;
    font-size: min(5vw, 2.6dvh);
  }

  /* Phones: two rows of three, so neither row starts with a stray arrow. */
  .trend {
    display: grid;
    grid-template-columns: repeat(3, auto);
    justify-content: center;
  }

  .trend li:nth-child(3n + 1)::before {
    display: none;
  }
}
</style>
