<script setup lang="ts">
// The whole site is one wall of tiles. On a computer it's two halves side by side, each a stack of
// two-column blocks and big photos; on a phone the same tiles are placed by name (see wall.css).
import { ref } from 'vue'
import { useHead } from '@unhead/vue'
import interLatin from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url'
import BeanTile from './components/BeanTile.vue'
import DealerPhone from './components/DealerPhone.vue'
import InfoTile from './components/InfoTile.vue'
import MarylandTile from './components/MarylandTile.vue'
import MavsTile from './components/MavsTile.vue'
import PhotoTile from './components/PhotoTile.vue'
import ScorecardDialog from './components/ScorecardDialog.vue'
import SiteFooter from './components/SiteFooter.vue'
import { best, sum } from './golf'
import { photo, type PhotoId } from './photos'

// Fetch the font right away instead of waiting for the stylesheet to ask for it. (Same hashed file
// the stylesheet uses.)
useHead({
  link: [{ rel: 'preload', href: interLatin, as: 'font', type: 'font/woff2', crossorigin: '' }],
})

const scorecard = ref<InstanceType<typeof ScorecardDialog>>()

// The rows of four photos under the tiles, above and below the row of three larger ones. Phones show
// all of these two at a time, with the larger ones across the whole screen, in the order `phone`
// gives. Sevilla and the Mavericks tile (0) and the film sheet (1) join in there too (see wall.css).
const rowAbove: { id: PhotoId; phone: number }[] = [
  { id: 'vine', phone: 2 },
  { id: 'joel-sittin-2', phone: 2 },
  { id: 'abuelita', phone: 4 },
  { id: 'arizona-title-card', phone: 4 },
]
const rowBelow: { id: PhotoId; phone: number }[] = [
  { id: 'brandon-4x5', phone: 6 },
  { id: 'france-feet', phone: 6 },
  { id: 'giustis', phone: 8 },
  { id: 'solo-sitting', phone: 8 },
]
</script>

<template>
  <div class="page">
    <div class="wall">
      <main>
        <div class="half">
          <div class="columns">
            <InfoTile class="portrait at-info" />
            <a id="experience" class="tile portrait dealeron at-dealeron" href="https://www.dealeron.com/" target="_blank" rel="noopener">
              <span>
                <img src="/images/dealeron.webp" alt="DealerOn" width="876" height="150">
                <span class="big">Software behind 8,000+ automotive dealerships</span>
              </span>
              <DealerPhone />
            </a>
          </div>
          <div class="columns uneven">
            <PhotoTile class="at-sheet" larger :photo="photo('film-sheet')" />
            <div class="column">
              <a class="tile blip at-blip" href="/blip">
                <img src="/images/blip.gif" alt="" width="384" height="384">
                <span><span class="big">Blip</span> A watchdog for your Claude Code sessions</span>
              </a>
              <MavsTile class="at-mavs" />
            </div>
          </div>
          <PhotoTile class="tall at-paros" feature :photo="photo('cari-paros')" />
          <div class="columns">
            <div class="column">
              <button id="golf" type="button" class="tile golf at-golf" aria-haspopup="dialog" @click="scorecard?.open()">
                <span>Best round, {{ best.date.replace(/ \d+,/, '') }}</span>
                <span><span class="score">{{ best.score }}</span> {{ best.course }}<template v-if="best.card">, par {{ sum(best.card.pars) }}</template></span>
              </button>
              <PhotoTile class="at-madrid" :photo="photo('madrid')" />
            </div>
            <div class="column">
              <PhotoTile class="at-paddleboard" :photo="photo('paddleboard')" />
              <a class="tile genome at-genome" href="https://github.com/RyanDBurke/coronavirus-genome-variant" target="_blank" rel="noopener">
                <!-- Sequencing reads lined up under a genome. The white letters are where they differ. -->
                <svg viewBox="0 0 280 150" fill="#2a0a18" aria-hidden="true">
                  <rect x="0" y="4" width="280" height="12" rx="2" opacity=".35" />
                  <rect x="0" y="34" width="150" height="12" rx="2" />
                  <rect x="40" y="54" width="130" height="12" rx="2" />
                  <rect x="96" y="54" width="14" height="12" fill="#ffffff" />
                  <rect x="96" y="74" width="150" height="12" rx="2" />
                  <rect x="96" y="74" width="14" height="12" fill="#ffffff" />
                  <rect x="20" y="94" width="120" height="12" rx="2" />
                  <rect x="96" y="94" width="14" height="12" fill="#ffffff" />
                  <rect x="130" y="114" width="150" height="12" rx="2" />
                  <rect x="60" y="134" width="140" height="12" rx="2" />
                  <rect x="96" y="134" width="14" height="12" fill="#ffffff" />
                </svg>
                <span><span class="big">Genome Variant</span> Finds where <span class="together">SARS-CoV-2</span> samples differ</span>
              </a>
            </div>
          </div>
        </div>
        <div class="half">
          <PhotoTile id="photography" class="at-romana" feature eager :photo="photo('la-romana')" />
          <div class="columns">
            <div class="column">
              <a class="tile tray at-tray" href="/tray-young">
                <img src="/images/bball.webp" alt="" width="532" height="520">
                <span><span class="big">Tray Young</span> NBA scores in your Windows tray</span>
              </a>
              <PhotoTile class="at-fountain" :photo="photo('fountain')" />
            </div>
            <div class="column">
              <PhotoTile class="at-hands" :photo="photo('iloveyouimsorry')" />
              <BeanTile id="bean" class="at-bean" />
            </div>
          </div>
          <PhotoTile class="at-village" feature :photo="photo('west-village-2')" />
          <div class="columns">
            <PhotoTile class="at-bridge" :photo="photo('collin-thao')" />
            <PhotoTile class="at-sevilla" :photo="photo('sevilla')" />
          </div>
        </div>
      </main>
      <section class="rest" aria-label="More photos">
        <PhotoTile v-for="p in rowAbove" :key="p.id" :photo="photo(p.id)" :style="{ '--phone-order': p.phone }" />
        <PhotoTile larger :photo="photo('paros')" style="--phone-order: 3" />
        <div class="stack">
          <PhotoTile larger :photo="photo('brookside')" style="--phone-order: 5" />
          <MarylandTile style="--phone-order: 5" />
        </div>
        <PhotoTile larger :photo="photo('dami')" style="--phone-order: 7" />
        <PhotoTile v-for="p in rowBelow" :key="p.id" :photo="photo(p.id)" :style="{ '--phone-order': p.phone }" />
      </section>
    </div>
    <SiteFooter />
  </div>
  <ScorecardDialog ref="scorecard" />
</template>
