<script setup lang="ts">
import FlipTile from './FlipTile.vue'
</script>

<template>
  <FlipTile>
    <template #front>
      <span class="side front">
        <!-- Cooper Flagg's number 32. -->
        <svg viewBox="0 0 120 130" aria-hidden="true">
          <path class="jersey" d="M34 5H46Q60 34 74 5H86Q84 36 105 45V125H15V45Q36 36 34 5Z" />
          <path class="trim" d="M46 5Q60 34 74 5M34 5Q36 36 15 45M86 5Q84 36 105 45M15 117H105" />
          <text x="60" y="57" font-size="14" letter-spacing="1">DALLAS</text>
          <text x="60" y="104" font-size="48" letter-spacing="-2">32</text>
        </svg>
        <span class="big">Dallas Mavericks</span>
      </span>
    </template>
    <template #back>
      <span class="side quote"><span class="big">Cooper Flagg's ability to finish with his off-hand so early in his career is absurd</span></span>
    </template>
  </FlipTile>
</template>

<style scoped>
.side {
  position: absolute;
  inset: 0;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
}

.front { background: #00285e; }
.quote { justify-content: flex-end; background: #0064b1; }

.front .big { text-align: center; }
.big { margin: 0; font-size: clamp(18px, 13.5cqw, 42px); }
.quote .big { font-size: clamp(14px, 10.5cqw, 34px); line-height: 1.15; }

/* On a computer the tile is short, so the name takes one line and leaves room for the jersey. */
@media (min-width: 768px) {
  .front .big { font-size: clamp(14px, 11cqw, 34px); white-space: nowrap; }
}

svg {
  flex: 1 1 0;
  min-height: 0;
  width: 100%;
}

.jersey { fill: #0064b1; }
.trim { fill: none; stroke: #c4ced4; stroke-width: 4; }

text {
  fill: #ffffff;
  font-weight: 700;
  text-anchor: middle;
}

@media (max-width: 767px) {
  .side { padding: 14px; }
}
</style>
