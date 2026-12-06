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
  props.photos.forEach((photo, i) => {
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

.grid .photo {
  display: block;
  width: 100%;
  cursor: pointer;
  --radius: 28px;
}
</style>
