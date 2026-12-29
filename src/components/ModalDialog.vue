<script setup lang="ts">
// A pop-up over the page. Escape, the X or a click outside the content closes it, and the browser
// puts focus back where it was.
import { ref } from 'vue'

defineProps<{ label: string }>()
defineOptions({ inheritAttrs: false })
const dialog = ref<HTMLDialogElement>()
defineExpose({ open: () => dialog.value?.showModal() })

function onClick(event: MouseEvent) {
  if (event.target === dialog.value) dialog.value?.close()
}
</script>

<template>
  <dialog ref="dialog" :aria-label="label" v-bind="$attrs" @click="onClick">
    <slot />
    <button type="button" class="round-button close" aria-label="Close" @click="dialog?.close()">
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4L16 16M16 4L4 16" /></svg>
    </button>
  </dialog>
</template>

<style scoped>
dialog {
  color: #f2f2f2;
  border: 0;
}

dialog::backdrop {
  background: rgb(0 0 0 / 0.92);
}

.close {
  position: absolute;
  top: 12px;
  right: 12px;
}
</style>
