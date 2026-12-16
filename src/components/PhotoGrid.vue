<script setup lang="ts">
import { computed, ref } from 'vue'
import PhotoCard, { type Photo } from './PhotoCard.vue'

// The photos in list order, as a stack of blocks: each landscape (5:4) gets a full-width row
// of its own, and each run of portraits between them sits in two columns, dealt across in
// turn so the order reads left to right. (Real columns rather than CSS `columns`, whose 3D
// rendering bugs would break the flip.)
// Tapping a photo flips it over to show its title and caption; tapping again flips it back.
const props = defineProps<{ photos: Photo[] }>()
const COLUMNS = 2
// The grid opens with the first few photos (the two landscapes and three rows of portraits);
// a button underneath shows the rest, so the section doesn't take half the page.
const FIRST_SHOWN = 8
const expanded = ref(false)
const shownPhotos = computed(() => (expanded.value ? props.photos : props.photos.slice(0, FIRST_SHOWN)))
const hiddenCount = computed(() => props.photos.length - FIRST_SHOWN)

type Item = { photo: Photo; i: number }
type Block = { wide: Item } | { columns: Item[][] }

const blocks = computed(() => {
  const out: Block[] = []
  let run: Item[] = []
  const flush = () => {
    if (!run.length) return
    const items = run
    out.push({ columns: Array.from({ length: COLUMNS }, (_, c) => items.filter((_, k) => k % COLUMNS === c)) })
    run = []
  }
  shownPhotos.value.forEach((photo, i) => {
    if (photo.landscape) {
      flush()
      out.push({ wide: { photo, i } })
    } else {
      run.push({ photo, i })
    }
  })
  flush()
  return out
})

const flipped = ref<number>() // index of the photo showing its caption, if any
function toggle(index: number) {
  flipped.value = flipped.value === index ? undefined : index
}
</script>

<template>
  <div class="grid">
    <template v-for="(block, b) in blocks" :key="b">
      <PhotoCard
        v-if="'wide' in block"
        :photo="block.wide.photo"
        :flipped="flipped === block.wide.i"
        @click="toggle(block.wide.i)"
      />
      <div v-else class="columns">
        <div v-for="(column, c) in block.columns" :key="c" class="column">
          <PhotoCard
            v-for="{ photo, i } in column"
            :key="photo.src"
            :photo="photo"
            :flipped="flipped === i"
            @click="toggle(i)"
          />
        </div>
      </div>
    </template>
    <button
      v-if="hiddenCount > 0"
      type="button"
      class="more"
      :aria-expanded="expanded"
      @click="expanded = !expanded"
    >
      {{ expanded ? 'See less' : 'See more' }}
    </button>
  </div>
</template>

<style scoped>
.grid {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 70vw;
  margin: 0 auto;
}

.columns {
  display: flex;
  align-items: flex-start;
  gap: 2rem;
}

.column {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.more {
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.8rem 1.6rem;
  color: var(--cream);
  background: none;
  border: 1px solid rgb(var(--cream-rgb) / 0.3);
  border-radius: 999px;
  font: inherit;
  font-size: 1.15rem;
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.more:hover {
  border-color: var(--cream);
  background: rgb(var(--cream-rgb) / 0.06);
}

.more:focus-visible {
  outline: 2px solid var(--cream);
  outline-offset: 4px;
}

.grid .photo {
  display: block;
  width: 100%;
  cursor: pointer;
  --radius: 28px;
}
</style>
