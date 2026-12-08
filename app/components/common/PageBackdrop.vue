<template>
  <div
    class="page-backdrop"
    aria-hidden="true"
  />
</template>

<style lang="scss">
  // Fixed to the layout viewport with inset: 0 instead of any vh/svh sizing,
  // so mobile browsers can collapse their address bar without exposing edges
  // or requiring scroll locking. All artwork is anchored with percentages and
  // tiled textures, never with viewport-height units.
  .page-backdrop {
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    overflow: hidden;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background-image: var(--starfield-image);
      background-size: var(--starfield-size);
      background-position: var(--starfield-position);
    }
  }
</style>
