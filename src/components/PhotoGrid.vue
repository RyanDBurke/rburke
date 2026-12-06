<script setup lang="ts">
import { computed, ref } from 'vue'
import PhotoCard, { type Photo } from './PhotoCard.vue'

// Three masonry columns of photos: each keeps its own shape (4:5, or 5:4 for landscapes), so
// the columns stagger. Photos are dealt across the columns in turn, so the list order reads
// left to right along the top. (Real columns rather than CSS `columns`, whose 3D rendering
// bugs would break the flip.)
// Tapping a photo flips it over to show its title and caption; tapping again flips it back.
const props = defineProps<{ photos: Photo[] }>()
const COLUMNS = 3

const columns = computed(() =>
  Array.from({ length: COLUMNS }, (_, c) =>
    props.photos.map((photo, i) => ({ photo, i })).filter(({ i }) => i % COLUMNS === c)),
)

const flipped = ref<number>() // index of the photo showing its caption, if any
function toggle(index: number) {
  flipped.value = flipped.value === index ? undefined : index
}
</script>

<template>
  <div class="grid">
    <div v-for="(column, c) in columns" :key="c" class="column">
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

<style scoped>
.grid {
  display: flex;
  align-items: flex-start;
  gap: 2rem;
  width: 80vw;
  margin: 0 auto;
}

.column {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.column .photo {
  display: block;
  width: 100%;
  cursor: pointer;
  --radius: 28px;
}
</style>
