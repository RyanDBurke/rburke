<script setup lang="ts">
// The best round's scorecard.
import { ref } from 'vue'
import { best, mark, nines } from '../golf'
import ModalDialog from './ModalDialog.vue'

const modal = ref<InstanceType<typeof ModalDialog>>()
defineExpose({ open: () => modal.value?.open() })
</script>

<template>
  <ModalDialog ref="modal" label="Golf scorecard" class="golf-card">
    <h2>{{ best.score }}</h2>
    <p>{{ best.course }}, {{ best.date }}</p>
    <div v-if="best.card" class="nines">
      <table v-for="nine in nines(best.card)" :key="nine.label">
        <caption class="visually-hidden">{{ nine.label === 'Out' ? 'Front' : 'Back' }} nine</caption>
        <tbody>
          <tr class="quiet">
            <th scope="row">Hole</th>
            <th v-for="hole in nine.holes" :key="hole.number" scope="col">{{ hole.number }}</th>
            <th scope="col">{{ nine.label }}</th>
            <th v-if="nine.total" scope="col">Tot</th>
          </tr>
          <tr class="quiet">
            <th scope="row">Par</th>
            <td v-for="hole in nine.holes" :key="hole.number">{{ hole.par }}</td>
            <td>{{ nine.par }}</td>
            <td v-if="nine.total">{{ nine.total.par }}</td>
          </tr>
          <tr class="scores">
            <th scope="row">Score</th>
            <td v-for="hole in nine.holes" :key="hole.number">
              <span :class="['mark', mark(hole.score, hole.par)]">{{ hole.score }}</span>
            </td>
            <td>{{ nine.score }}</td>
            <td v-if="nine.total">{{ nine.total.score }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </ModalDialog>
</template>

<style scoped>
.golf-card {
  width: min(760px, 100vw - 16px);
  max-width: none;
  max-height: calc(100dvh - 16px);
  padding: clamp(16px, 4vw, 32px);
  border-radius: 4px;
  background: #1f6b45;
  color: #ffffff;
  font-size: 14px;
}

h2 {
  margin: 0;
  font-size: clamp(84px, 16vw, 132px);
  line-height: 0.9;
  font-weight: 600;
  letter-spacing: -0.05em;
}

p { margin: 12px 0 24px; }

.nines {
  display: grid;
  gap: 14px;
}

table {
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
}

th, td {
  height: 32px;
  padding: 0;
  border-bottom: 1px solid rgb(255 255 255 / 0.25);
  text-align: center;
  font-weight: 400;
}

th[scope="row"] {
  width: 13%;
  text-align: left;
}

.scores td {
  height: 40px;
  font-weight: 600;
}

/* Scorecard markings around each hole's score. */
.mark {
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
}

.mark.under { border: 1px solid currentColor; border-radius: 50%; }
.mark.bogey { border: 1px solid currentColor; }
.mark.double { border: 3px double currentColor; }

/* Phones: smaller, so "Score" and all eleven numbers fit side by side. */
@media (max-width: 767px) {
  table { font-size: 12px; }
  th[scope="row"] { width: 18%; }
  .mark { width: 19px; height: 19px; }
}
</style>
