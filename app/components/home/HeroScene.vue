<script setup lang="ts">
import { createHeroFollower } from '~/utils/hero-parallax'
import { createHeroFrameLoop } from '~/utils/hero-frame-loop'
import { type MenuSkyRenderer, createMenuSky, loadMenuSkyAssets } from '~/utils/menu-sky'
import { type MenuWater, createMenuWater } from '~/utils/menu-water'

defineProps<{
  /** Layout parity with ParallexScrollBase so the hero wrapper can swap dynamically. */
  cover?: boolean
}>()
const emit = defineEmits<{
  ready: []
}>()

// Fetch the menu scene assets alongside the page, not after hydration.
useHead({
  link: ['bg', 'star', 'moon', 'water', 'front2', 'front1'].map(name => ({
    rel: 'preload',
    as: 'image' as const,
    href: `/images/hero/menu/${name}.png`,
  })),
})

const root = ref<HTMLElement>()
const sceneCanvas = ref<HTMLCanvasElement>()
const waterCanvas = ref<HTMLCanvasElement>()
const debug = ref('')
const debugging = ref(false)
const staticScene = ref(false)
let activateScene = () => {}
let deactivateScene = () => {}
let cleanupScene = () => {}

onActivated(() => activateScene())
onDeactivated(() => deactivateScene())
onBeforeUnmount(() => cleanupScene())

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const finePointer = window.matchMedia('(pointer: fine)')
  debugging.value = new URLSearchParams(window.location.search).has('debug')

  const follower = createHeroFollower()
  let renderer: MenuSkyRenderer | undefined
  let water: MenuWater | undefined
  let ctx: CanvasRenderingContext2D | null = null
  let last = 0
  let visible = true
  let active = true
  let disposed = false

  function resize () {
    if (!active || !root.value || !sceneCanvas.value) { return }
    const rect = root.value.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) { return }
    const ratio = Math.min(1.75, window.devicePixelRatio || 1)
    sceneCanvas.value.width = Math.round(rect.width * ratio)
    sceneCanvas.value.height = Math.round(rect.height * ratio)
    ctx = sceneCanvas.value.getContext('2d')
    water?.resize(rect.width, rect.height, ratio)
    // Setting canvas dimensions clears it, so restore a frame immediately.
    paint(performance.now())
  }

  function paint (now: number) {
    if (!active || !renderer || !root.value || !ctx) { return }
    const rect = root.value.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) { return }
    const frames = reduced.matches ? 0 : Math.min(4, last ? (now - last) / (1000 / 60) : 1)
    last = now
    const c = reduced.matches ? { x: 0, y: 0 } : follower.tick(now)
    const scroll = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)))
    renderer.draw(ctx, {
      width: rect.width,
      height: rect.height,
      dpr: Math.min(1.75, window.devicePixelRatio || 1),
      cx: c.x,
      cy: c.y,
      scroll,
    }, frames, water ? 'shader' : 'canvas')
    if (water) {
      const region = renderer.waterRegion()
      if (region) { water.render(region, now / 1000) }
    }
    if (debugging.value) {
      debug.value = `c: ${c.x.toFixed(3)}, ${c.y.toFixed(3)} · scroll: ${scroll.toFixed(3)}`
    }
  }

  function onPointerMove (event: PointerEvent) {
    if (!root.value || !finePointer.matches) { return }
    follower.move(event.clientX, event.clientY, root.value.getBoundingClientRect())
  }
  function onPointerLeave () {
    follower.leave()
  }

  const observer = new IntersectionObserver((entries) => {
    visible = entries.some(entry => entry.isIntersecting)
  })
  const loop = createHeroFrameLoop({
    request: callback => requestAnimationFrame(callback),
    cancel: id => cancelAnimationFrame(id),
    bounds: () => {
      const rect = root.value?.getBoundingClientRect()
      return { width: rect?.width ?? 0, height: rect?.height ?? 0, visible: active && visible }
    },
    paint,
  })
  activateScene = () => {
    active = true
    visible = true
    last = 0
    if (!renderer) { return }
    resize()
    if (!reduced.matches) { loop.start() }
  }
  deactivateScene = () => {
    active = false
    loop.stop()
  }
  if (root.value) { observer.observe(root.value) }

  resize()
  window.addEventListener('resize', resize)

  loadMenuSkyAssets().then((assets) => {
    if (disposed) { return }
    renderer = createMenuSky(assets)
    // Populate the star field before the first painted frame.
    renderer.prewarm(600)
    if (!reduced.matches && waterCanvas.value && window.CSS?.supports('mix-blend-mode', 'plus-lighter')) {
      water = createMenuWater(waterCanvas.value)
      resize()
    }
    // The loading screen only releases after the first scene frame is painted.
    paint(performance.now())
    emit('ready')
    if (!reduced.matches) {
      if (finePointer.matches) {
        window.addEventListener('pointermove', onPointerMove, { passive: true })
        document.documentElement.addEventListener('pointerleave', onPointerLeave)
      }
      if (active) { loop.start() }
    }
  }).catch(async (error) => {
    if (disposed) { return }
    console.error(error)
    renderer = undefined
    loop.stop()
    staticScene.value = true
    await nextTick()
    if (!disposed) { emit('ready') }
  })

  cleanupScene = () => {
    disposed = true
    deactivateScene()
    observer.disconnect()
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onPointerMove)
    document.documentElement.removeEventListener('pointerleave', onPointerLeave)
  }
})
</script>

<template>
  <section
    ref="root"
    class="hero-scene"
    :class="{ 'hero-scene--static': staticScene }"
  >
    <canvas
      ref="sceneCanvas"
      class="hero-scene__canvas"
      aria-hidden="true"
    />
    <canvas
      ref="waterCanvas"
      class="hero-scene__water"
      aria-hidden="true"
    />
    <div class="hero-scene__content">
      <slot />
    </div>
    <pre
      v-if="debugging"
      class="hero-scene__debug"
    >{{ debug }}</pre>
  </section>
</template>

<style lang="scss" scoped>
  .hero-scene {
    position: relative;
    height: 100%;
    min-height: 100svh;
    overflow: hidden;
    // Night-sky base shown until the menu scene assets finish loading.
    background: #070b1e;
    isolation: isolate;
  }

  .hero-scene--static {
    background: #070b1e url('/images/hero/menu/bg.png') center / cover no-repeat;

    canvas { visibility: hidden; }
  }

  .hero-scene__canvas {
    position: absolute;
    z-index: 1;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .hero-scene__water {
    position: absolute;
    z-index: 2;
    inset: 0;
    width: 100%;
    height: 100%;
    mix-blend-mode: plus-lighter;
    pointer-events: none;
  }

  .hero-scene__content {
    position: relative;
    z-index: 3;
    height: 100%;
  }

  .hero-scene__debug {
    position: absolute;
    z-index: 9;
    top: calc(var(--header-height) + 0.5rem);
    left: 0.75rem;
    margin: 0;
    padding: 0.4rem 0.6rem;
    color: #9fe8ff;
    font-size: 11px;
    line-height: 1.4;
    background: rgb(0 0 0 / 55%);
    border-radius: 6px;
    pointer-events: none;
  }
</style>
