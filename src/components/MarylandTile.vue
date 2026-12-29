<template>
  <a class="tile maryland" href="https://umd.edu/" target="_blank" rel="noopener">
    <img src="/images/umd-seal.webp" alt="" width="330" height="330" loading="lazy" decoding="async">
    <span><span class="big">University of Maryland</span> B.S. Computer Science</span>
  </a>
</template>

<style scoped>
.maryland {
  background: #b5121b;
  color: #ffffff;
}

/* As big as fits over the words. */
img {
  flex: 1 1 0;
  min-height: 0;
  width: 100%;
  object-fit: contain;
}

/* Very narrow phones: the seal already says the name, so it gets the room. */
@container (max-width: 135px) {
  .big { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .maryland > span { font-size: 11px; }
}
</style>
