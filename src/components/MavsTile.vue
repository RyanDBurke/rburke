<script setup lang="ts">
// The Mavericks' next game, or the score while they play. Turns over to a word on Cooper Flagg.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { getMavsGame, type MavsGame } from '../mavs'
import FitText from './FitText.vue'
import FlipTile from './FlipTile.vue'
import MavsFront from './MavsFront.vue'

const MINUTE = 60_000

const game = ref<MavsGame | null>(null)
let updated = 0
let due = 0
let busy = false
let timer: ReturnType<typeof setTimeout> | undefined

/** Every minute while they play. Otherwise every hour, or at tip-off if that's sooner. */
function untilNext() {
  if (game.value?.state === 'live') return MINUTE
  if (game.value?.state !== 'next') return 60 * MINUTE
  return Math.min(60 * MINUTE, Math.max(MINUTE, game.value.tipoff.getTime() - Date.now()))
}

async function refresh() {
  // Nothing is fetched for a tab in the background. It catches up when it's looked at again.
  if (busy || document.hidden || Date.now() < due) return
  busy = true
  let wait = 5 * MINUTE
  try {
    game.value = await getMavsGame()
    updated = Date.now()
    wait = untilNext()
  } catch {
    // Keep what's there, but not a score that's getting old.
    if (game.value?.state === 'live') {
      if (Date.now() - updated > 10 * MINUTE) game.value = null
      else wait = MINUTE
    }
  }
  busy = false
  due = Date.now() + wait
  clearTimeout(timer)
  timer = setTimeout(refresh, wait + 50) // a little after, as timers can be early
}

onMounted(() => {
  refresh()
  document.addEventListener('visibilitychange', refresh)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  document.removeEventListener('visibilitychange', refresh)
})
</script>

<template>
  <FlipTile>
    <template #front><MavsFront :game="game" /></template>
    <template #back>
      <span class="quote"><FitText>Cooper Flagg's ability to finish with his off-hand so early in his career is absurd</FitText></span>
    </template>
  </FlipTile>
</template>

<style scoped>
.quote {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  padding: 20px;
  background: #0064b1;
}

@media (max-width: 767px) {
  .quote { padding: 14px; }
}
</style>
