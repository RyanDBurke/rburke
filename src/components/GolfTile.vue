<script setup lang="ts">
// Ryan's best round. The back shows every stroke as a dot, in a column for each hole: white up to
// par, yellow over it.
import { best, sum } from '../golf'
import FlipTile from './FlipTile.vue'

const { pars, scores } = best
const par = sum(pars)

const STEP = 20
const height = Math.max(...scores) * STEP
const holes = scores.map((score, i) => ({
  number: i + 1,
  par: pars[i],
  score,
  dots: Array.from({ length: score }, (_, stroke) => ({
    x: (i + 0.5) * STEP,
    y: height - (stroke + 0.5) * STEP,
    over: stroke >= pars[i],
  })),
}))
</script>

<template>
  <FlipTile>
    <template #front>
      <span class="tile golf">
        <span>Best round, {{ best.date.replace(/ \d+,/, '') }}</span>
        <span><span class="score">{{ best.score }}</span> {{ best.course }}, par {{ par }}</span>
      </span>
    </template>
    <template #back>
      <span class="tile golf">
        <span class="heading">Every stroke</span>
        <svg
          :viewBox="`0 0 ${holes.length * STEP} ${height}`"
          preserveAspectRatio="xMidYMax meet"
          role="img"
          :aria-label="`Scores by hole: ${scores.join(', ')}`"
        >
          <g v-for="hole in holes" :key="hole.number">
            <title>Hole {{ hole.number }}: {{ hole.score }} on a par {{ hole.par }}</title>
            <circle v-for="dot in hole.dots" :key="dot.y" :class="{ over: dot.over }" :cx="dot.x" :cy="dot.y" r="7.6" />
          </g>
        </svg>
        <span><b>{{ par }}</b> for par, <b class="extra">{{ best.score - par }}</b> extra</span>
      </span>
    </template>
  </FlipTile>
</template>

<style scoped>
.golf { background: #1f6b45; color: #ffffff; }

.score {
  display: block;
  margin-bottom: 14px;
  font-size: 43cqw;
  line-height: 0.9;
  font-weight: 600;
  letter-spacing: -0.05em;
}

.heading {
  font-size: clamp(14px, 8cqw, 36px);
  line-height: 1.15;
  font-weight: 600;
  letter-spacing: -0.02em;
}

svg {
  flex: 1 1 0;
  min-height: 0;
  width: 100%;
}

circle { fill: #ffffff; }
circle.over { fill: #f2c230; }
.extra { color: #f2c230; }

@media (max-width: 767px) {
  .score { margin-bottom: 8px; font-size: 54cqw; }
}

/* Very narrow phones, where "Best round" takes two lines. */
@container (max-width: 135px) {
  .golf > span { font-size: 11px; }
  .golf .score { font-size: 40cqw; }
}
</style>
