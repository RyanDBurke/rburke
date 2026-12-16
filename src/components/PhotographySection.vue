<script setup lang="ts">
import ScrollingHeading from './ScrollingHeading.vue'
import Watermark from './Watermark.vue'
import PhotoCarousel from './PhotoCarousel.vue'
import PhotoGrid from './PhotoGrid.vue'
import type { Back } from './PhotoCard.vue'

// Every image in src/assets/photography. Drop a photo in that folder to add it; list it in
// `backs` below to give it a title and a place in the order.
// At build time each photo becomes WebP in four widths (the browser picks the one that fits
// the screen) plus a tiny copy for the blurred back of the card. The originals are never sent.
const files = import.meta.glob<string>('../assets/photography/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?w=800&format=webp&quality=64',
})
const srcsets = import.meta.glob<string>('../assets/photography/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?w=480;640;800;1200&format=webp&quality=64&as=srcset',
})
const thumbs = import.meta.glob<string>('../assets/photography/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?w=240&format=webp&quality=50',
})
// Every photo is shown as a 4:5 portrait, except these, which are shown as 5:4 landscapes.
const landscape = new Set(['la-romana', 'west-village-2'])

// The photos, IN DISPLAY ORDER, with the back of each one (shown when it's tapped):
// a title, then "Shot on <camera> with <film>". `article` is the optional "a" before the camera.
// Keyed by file name (without the extension). A photo in the folder but missing here goes at
// the end and shows just its file name.
const backs: Record<string, Back> = {
  'la-romana': { title: 'La Romana', article: 'a', camera: 'Nikon L35AF', film: 'Portra 400' },
  'west-village-2': { title: 'West Village', camera: 'Fuji X100VI', film: 'Portra 400 Emulation' },
  'cari-paros': { title: 'Paros', article: 'a', camera: 'Nikon L35AF', film: 'Kodak Gold 200' },
  'collin-thao': { title: 'Brooklyn Bridge', camera: 'Fuji GA645zi', film: 'Portra 400' },
  'paros': { title: 'Paros', article: 'a', camera: 'Nikon L35AF', film: 'Kodak Gold 200' },
  'vine': { title: 'West Village', camera: 'Fuji GA645zi', film: 'Portra 400' },
  'fountain': { title: 'Central Park', camera: 'Fuji GA645zi', film: 'Portra 400' },
  'dami': { title: 'Dami', camera: 'Bronica-SQA', film: 'Portra 800' },
  'film-sheet': { title: 'I Love You, I\'m Sorry', camera: 'Bronica-SQA', film: 'Portra 800' },
  'iloveyouimsorry': { title: 'I Love You, I\'m Sorry', camera: 'Bronica-SQA', film: 'Portra 800' },
  'joel-sittin-2': { title: 'I Love You, I\'m Sorry', camera: 'Bronica-SQA', film: 'Portra 800' },
  'abuelita': { title: 'Abuelita', article: 'a', camera: 'Nikon L35AF', film: 'Portra 400' },
  'arizona-title-card': { title: 'Arizona', article: 'a', camera: 'Fuji GA645zi', film: 'Kodak Gold 200' },
  'brandon-4x5': { title: 'Desert Biking', camera: 'Nikon L35AF', film: 'Kodak Gold 200' },
  'brookside': { title: 'Brookside', camera: 'Olympus OM-2N', film: 'Kodak Gold 200' },
  'france-feet': { title: 'Louvre', camera: 'Olympus XA', film: 'Kodak Ultramax 400' },
  'sevilla': { title: 'Sevilla', camera: 'Fuji GA645zi', film: 'Fuji Pro 400H' },
  'madrid': { title: 'Madrid', camera: 'Olympus XA', film: 'Kodak Gold 200' },
  'giustis': { title: 'The Giustis', camera: 'Bronica-SQA', film: 'Portra 800' },
  'paddleboard': { title: 'Coastal', camera: 'Nikon L35AF', film: 'Portra 400' },
  'solo-sitting': { title: 'Rio', camera: 'Bronica SQ-A', film: 'Kodak 400 TMax' },
}

// Position in the list above; photos not listed sort after it, by file name.
const order = Object.keys(backs)
const fileName = (path: string) => path.split('/').pop()!.replace(/\.\w+$/, '')
const rank = (path: string) => {
  const i = order.indexOf(fileName(path))
  return i === -1 ? order.length : i
}

const photos = Object.keys(files).sort().sort((a, b) => rank(a) - rank(b)).map(path => {
  const file = fileName(path)
  const name = file.replace(/[-_]+/g, ' ')
  return {
    src: files[path],
    srcset: srcsets[path],
    thumb: thumbs[path],
    alt: (backs[file] ?? { title: name }).title,
    landscape: landscape.has(file),
    back: backs[file] ?? { title: name, camera: '', film: '' },
  }
})
</script>

<template>
  <!-- The heading sits above the photos; the nav link lands on it. -->
  <div id="photography">
  <ScrollingHeading heading="Film photography" :words="['FILM']" />
  <Watermark word="FILM">
  <section aria-label="Film photography">
    <!-- Phones: a drifting, draggable row. -->
    <PhotoCarousel class="phone-only" :photos="photos" />
    <!-- Tablets and up: two columns, each landscape on a row of its own. -->
    <PhotoGrid class="desktop-only" :photos="photos" />
  </section>
  </Watermark>
  </div>
</template>

<style scoped>
section {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: center;
  /* Keeps the photos clear of the floating nav. */
  padding: 5rem 0;
}

.phone-only {
  display: none;
}

@media (max-width: 767px) {
  .phone-only {
    display: block;
  }

  section .desktop-only {
    display: none;
  }

  section {
    /* The row runs edge to edge. The global `main > section` rule no longer reaches this
       section now that it sits under its heading, so it keeps the page from widening
       sideways itself. */
    overflow-x: clip;
    padding: 3rem 0 5rem;
  }
}
</style>
