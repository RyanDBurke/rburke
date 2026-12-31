<script setup lang="ts">
// The whole site is one wall of tiles. On a computer it's two halves side by side, each a stack of
// two-column blocks and big photos; on a phone the same tiles are placed by name (see wall.css).
import { useHead } from '@unhead/vue'
import interLatin from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url'
import BeanTile from './components/BeanTile.vue'
import CopyNotice from './components/CopyNotice.vue'
import DealerTile from './components/DealerTile.vue'
import GenomeTile from './components/GenomeTile.vue'
import GolfTile from './components/GolfTile.vue'
import InfoTile from './components/InfoTile.vue'
import MarylandTile from './components/MarylandTile.vue'
import MavsTile from './components/MavsTile.vue'
import PhotoTile from './components/PhotoTile.vue'
import SiteFooter from './components/SiteFooter.vue'
import VanGoghTile from './components/VanGoghTile.vue'
import VideoTile from './components/VideoTile.vue'
import WatchTile from './components/WatchTile.vue'
import { photo } from './photos'

// Fetch the font right away instead of waiting for the stylesheet to ask for it. (Same hashed file
// the stylesheet uses.)
useHead({
  link: [{ rel: 'preload', href: interLatin, as: 'font', type: 'font/woff2', crossorigin: '' }],
})
</script>

<template>
  <div class="page">
    <div class="wall">
      <main>
        <div class="half">
          <div class="columns">
            <InfoTile class="portrait at-info" />
            <DealerTile id="experience" class="portrait at-dealeron" />
          </div>
          <div class="columns uneven">
            <PhotoTile class="at-sheet" larger :photo="photo('film-sheet')" />
            <div class="column">
              <a class="tile blip at-blip" href="/blip">
                <img src="/images/blip.gif" alt="" width="384" height="384">
                <span><span class="big">Blip</span> A watchdog for your <img class="claude" src="/images/claude-logo.webp" alt="Claude Code" width="544" height="148"> sessions</span>
              </a>
              <MavsTile class="at-mavs" />
            </div>
          </div>
          <WatchTile id="watch" class="at-watch" />
          <PhotoTile class="tall at-paros" feature :photo="photo('cari-paros')" />
          <div class="columns">
            <div class="column">
              <GolfTile id="golf" class="at-golf" />
              <PhotoTile class="at-madrid" :photo="photo('madrid')" />
            </div>
            <div class="column">
              <PhotoTile class="at-paddleboard" :photo="photo('paddleboard')" />
              <MarylandTile class="at-maryland" />
            </div>
          </div>
        </div>
        <div class="half">
          <PhotoTile id="photography" class="at-romana" feature eager :photo="photo('la-romana')" />
          <div class="columns">
            <div class="column">
              <a class="tile tray at-tray" href="/tray-young">
                <img src="/images/basketball.webp" alt="" width="532" height="520">
                <span><span class="big">Tray Young</span> Live NBA <img class="nba" src="/images/nba.webp" alt="" width="160" height="160"> scores in your Windows tray</span>
              </a>
              <PhotoTile class="at-fountain" :photo="photo('fountain')" />
              <BeanTile id="bean" class="at-bean" />
            </div>
            <div class="column">
              <VideoTile
                class="at-portugal"
                src="/videos/portugal.mp4"
                poster="/videos/portugal.webp"
                title="Portugal"
                about="On my honeymoon, enjoying the sunset"
                alt="A small boat on the Tagus at sunset, with the Cristo Rei statue on the hill behind it"
              />
              <PhotoTile class="at-hands" larger :photo="photo('iloveyouimsorry')" />
            </div>
          </div>
          <PhotoTile class="at-village" feature :photo="photo('west-village-2')" />
          <div class="columns">
            <PhotoTile class="at-bridge" :photo="photo('collin-thao')" />
            <PhotoTile class="at-sevilla" :photo="photo('sevilla')" />
          </div>
        </div>
      </main>
      <!-- Rows of photos and paintings. Phones show the small ones two at a time and the larger ones
           across the whole screen, in the order --phone-order gives. Sevilla and the
           Mavericks tile (0) and the film sheet (1) join in there too (see wall.css). -->
      <section class="rest" aria-label="More photos and oil pastels">
        <div class="row">
          <PhotoTile :photo="photo('vine')" style="--phone-order: 2" />
          <PhotoTile :photo="photo('joel-sittin-2')" style="--phone-order: 2" />
          <VanGoghTile id="van-gogh" style="--phone-order: 4" />
          <PhotoTile :photo="photo('abuelita')" style="--phone-order: 4" />
          <PhotoTile :photo="photo('arizona-title-card')" style="--phone-order: 4" />
        </div>
        <div class="row">
          <PhotoTile larger :photo="photo('paros')" style="--phone-order: 3" />
          <div class="stack">
            <PhotoTile larger :photo="photo('brookside')" style="--phone-order: 5" />
            <GenomeTile class="at-genome" style="--phone-order: 5" />
          </div>
          <PhotoTile larger :photo="photo('dami')" style="--phone-order: 7" />
        </div>
        <div class="row">
          <PhotoTile :photo="photo('brandon-4x5')" style="--phone-order: 6" />
          <PhotoTile :photo="photo('france-feet')" style="--phone-order: 6" />
          <PhotoTile :photo="photo('giustis')" style="--phone-order: 8" />
          <PhotoTile :photo="photo('solo-sitting')" style="--phone-order: 8" />
        </div>
      </section>
    </div>
    <SiteFooter />
    <CopyNotice />
  </div>
</template>
