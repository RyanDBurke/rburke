<script setup lang="ts">
// The front of the Mavericks tile: their next game, or the score. Just their name when there's no game
// to show.
import { computed } from 'vue'
import { gameTime, type MavsGame } from '../mavs'

const { game } = defineProps<{ game: MavsGame | null }>()

// The away team goes first, as on a scoreboard.
const rows = computed(() => {
  if (!game || game.state === 'next') return []
  const mavs = { name: 'Mavs', score: game.mavs, behind: game.mavs < game.them }
  const them = { name: game.opponent, score: game.them, behind: game.them < game.mavs }
  return game.home ? [them, mavs] : [mavs, them]
})
</script>

<template>
  <span class="front" :class="{ playing: rows.length }">
    <!-- Cooper Flagg's number 32. -->
    <svg viewBox="13 3 94 124" aria-hidden="true">
      <path class="jersey" d="M34 5H46Q60 34 74 5H86Q84 36 105 45V125H15V45Q36 36 34 5Z" />
      <path class="trim" d="M46 5Q60 34 74 5M34 5Q36 36 15 45M86 5Q84 36 105 45M15 117H105" />
      <text x="60" y="57" font-size="14" letter-spacing="1">DALLAS</text>
      <text x="60" y="104" font-size="48" letter-spacing="-2">32</text>
    </svg>
    <template v-if="rows.length && game && game.state !== 'next'">
      <span class="status"><i v-if="game.state === 'live'" class="dot" />{{ game.status }}</span>
      <span class="score">
        <span v-for="row in rows" :key="row.name" class="team" :class="{ behind: row.behind }">
          <span>{{ row.name }}</span> <span class="points">{{ row.score }}</span>
        </span>
      </span>
    </template>
    <span v-else class="next">
      <template v-if="game?.state === 'next'">
        <span class="mavs">Mavs</span>
        <span class="versus">{{ game.home ? 'vs' : 'at' }} {{ game.opponent }}</span>
        <span class="when">
          <span>{{ gameTime(game.tipoff, game.timeKnown) }}</span>
          <span v-if="game.network"><img class="star" src="/images/star.webp" alt="" width="151" height="120">{{ game.network }}</span>
        </span>
      </template>
      <span v-else class="big">Dallas Mavericks</span>
    </span>
  </span>
</template>

<style scoped>
.front {
  position: absolute;
  inset: 0;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  padding: 20px;
  background: #00285e;
}

/* In the corner, smaller while they play to make room for the score. */
svg {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 36cqw;
}

.playing svg { width: 19cqw; }

.jersey { fill: #0064b1; }
.trim { fill: none; stroke: #c4ced4; stroke-width: 4; }
text { fill: #ffffff; font-weight: 700; text-anchor: middle; }

.next { position: relative; }
.score, .next { margin-top: auto; }

.big { margin: 0; font-size: clamp(18px, 13.5cqw, 42px); }

.mavs {
  display: block;
  font-size: clamp(30px, 23cqw, 72px);
  line-height: 1;
  font-weight: 600;
  letter-spacing: -0.03em;
}

.versus {
  display: block;
  margin-top: 0.25em;
  font-size: clamp(14px, 8.6cqw, 27px);
  line-height: 1.2;
  font-weight: 600;
  color: #b3c4da;
}

.when {
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.4em;
  white-space: nowrap;
  font-size: clamp(12px, 6.4cqw, 20px);
  line-height: 1.35;
  color: #b3c4da;
}

.star {
  width: auto;
  height: 0.85em;
  margin-right: 0.4em;
  vertical-align: -0.06em;
}

.status {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: clamp(13px, 7.2cqw, 22px);
  line-height: 1.3;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.dot {
  width: 0.6em;
  height: 0.6em;
  border-radius: 50%;
  background: #ff5247;
  animation: pulse 1.6s ease-in-out infinite;
}

@keyframes pulse { 50% { opacity: 0.35; } }

.team {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  font-size: clamp(12px, 9.5cqw, 32px);
  line-height: 1;
  font-weight: 600;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.points { font-size: 2em; line-height: 1.1; font-variant-numeric: tabular-nums; }
.behind { color: #b3c4da; }

@media (max-width: 767px) {
  .front { padding: 14px; }
  svg { top: 14px; right: 14px; }
}

@media (prefers-reduced-motion: reduce) {
  .dot { animation: none; }
}
</style>
