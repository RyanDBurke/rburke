<template>
  <a class="tile genome" href="https://github.com/RyanDBurke/coronavirus-genome-variant" target="_blank" rel="noopener">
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
</template>

<style scoped>
/* A wide tile: the words on the left, the reads on the right. */
.genome {
  flex: 1 1 0;
  min-height: 0;
  aspect-ratio: auto;
  flex-direction: row-reverse;
  align-items: center;
  background: #ff8db4;
  color: #2a0a18;
}

.genome > span {
  flex: 0 0 48%;
  align-self: flex-end;
}

svg {
  flex: 1 1 0;
  min-width: 0;
  max-height: 100%;
}

.big { font-size: clamp(18px, 7.2cqw, 40px); }

/* Too narrow for both. */
@container (max-width: 270px) {
  .genome > span { flex-basis: 100%; }
  svg { display: none; }
}

@media (max-width: 767px) {
  .genome { aspect-ratio: 374 / 162; }
}
</style>
