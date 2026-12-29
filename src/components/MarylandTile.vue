<template>
  <a class="tile maryland at-maryland" href="https://umd.edu/" target="_blank" rel="noopener">
    <!-- The Maryland flag. Each pattern is drawn once and used in two corners. -->
    <svg viewBox="0 0 300 200" aria-hidden="true">
      <defs>
        <clipPath id="maryland-band"><path d="M0 0H25L150 83.3V100H125L0 16.7Z" /></clipPath>
        <clipPath id="maryland-cross">
          <rect x="68" y="12" width="14" height="76" /><rect x="26" y="43" width="98" height="14" /><circle cx="75" cy="9" r="8.5" /><circle cx="66" cy="19" r="8.5" /><circle cx="84" cy="19" r="8.5" /><circle cx="75" cy="91" r="8.5" /><circle cx="84" cy="81" r="8.5" /><circle cx="66" cy="81" r="8.5" /><circle cx="21" cy="50" r="8.5" /><circle cx="31" cy="41" r="8.5" /><circle cx="31" cy="59" r="8.5" /><circle cx="129" cy="50" r="8.5" /><circle cx="119" cy="59" r="8.5" /><circle cx="119" cy="41" r="8.5" />
        </clipPath>
        <!-- Gold and black stripes, swapped along a diagonal band. -->
        <g id="maryland-calvert">
          <rect x="0" width="25" height="100" fill="#ffd200" /><rect x="25" width="25" height="100" fill="#000000" /><rect x="50" width="25" height="100" fill="#ffd200" /><rect x="75" width="25" height="100" fill="#000000" /><rect x="100" width="25" height="100" fill="#ffd200" /><rect x="125" width="25" height="100" fill="#000000" />
          <g clip-path="url(#maryland-band)"><rect x="0" width="25" height="100" fill="#000000" /><rect x="25" width="25" height="100" fill="#ffd200" /><rect x="50" width="25" height="100" fill="#000000" /><rect x="75" width="25" height="100" fill="#ffd200" /><rect x="100" width="25" height="100" fill="#000000" /><rect x="125" width="25" height="100" fill="#ffd200" /></g>
        </g>
        <!-- White and red quarters, swapped inside a cross. -->
        <g id="maryland-crossland">
          <rect width="150" height="100" fill="#ffffff" /><path d="M75 0H150V50H75ZM0 50H75V100H0Z" fill="#e21833" />
          <g clip-path="url(#maryland-cross)"><rect width="150" height="100" fill="#e21833" /><path d="M75 0H150V50H75ZM0 50H75V100H0Z" fill="#ffffff" /></g>
        </g>
      </defs>
      <use href="#maryland-calvert" />
      <use href="#maryland-crossland" x="150" />
      <use href="#maryland-crossland" y="100" />
      <use href="#maryland-calvert" x="150" y="100" />
    </svg>
    <span><span class="big">University<br>of Maryland</span> B.S. Computer Science, 2020</span>
  </a>
</template>

<style scoped>
.maryland {
  flex: 1 1 0;
  min-height: 0;
  aspect-ratio: auto;
  flex-direction: row-reverse;
  align-items: center;
  background: #b5121b;
  color: #ffffff;
}

.maryland > span {
  flex: none;
  align-self: flex-end;
  margin-right: auto;
}

svg {
  flex: 0 1 240px;
  min-width: 0;
  max-height: 100%;
  border-radius: 2px;
}

.big { font-size: clamp(18px, 7.2cqw, 40px); }

/* Too narrow for the flag and the words. */
@container (max-width: 270px) {
  svg { display: none; }
}

@media (max-width: 767px) {
  .maryland { aspect-ratio: 374 / 162; }
}
</style>
