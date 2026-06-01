<script setup lang="ts">
// Flagship data-model visualization: show how a 2D array is split into a grid
// of chunks, and how each chunk maps to a single key in the store. This is the
// "Aquascope analog" — the richest interactive, aimed at the concept newcomers
// find hardest (chunks -> store keys). Pure JS/SVG, no Python kernel.
import { ref, computed } from 'vue'

const props = withDefaults(
  defineProps<{
    rows?: number
    cols?: number
    arrayName?: string
  }>(),
  { rows: 6, cols: 8, arrayName: 'temperature' },
)

// Array shape (height x width) and chunk shape, both editable by the reader.
const height = ref(props.rows)
const width = ref(props.cols)
const chunkH = ref(3)
const chunkW = ref(4)

const hovered = ref<{ ci: number; cj: number } | null>(null)

// Ceil-division: a chunk grid covers the whole array even when the shape
// isn't an exact multiple of the chunk shape (the last chunks are partial).
const nChunkRows = computed(() => Math.ceil(height.value / chunkH.value))
const nChunkCols = computed(() => Math.ceil(width.value / chunkW.value))

const cell = 26 // px per array element
const gap = 3 // px gutter between chunks, purely visual

const chunks = computed(() => {
  const out: { ci: number; cj: number; x: number; y: number; w: number; h: number }[] = []
  for (let ci = 0; ci < nChunkRows.value; ci++) {
    for (let cj = 0; cj < nChunkCols.value; cj++) {
      const r0 = ci * chunkH.value
      const c0 = cj * chunkW.value
      const rows = Math.min(chunkH.value, height.value - r0)
      const cols = Math.min(chunkW.value, width.value - c0)
      out.push({
        ci,
        cj,
        x: c0 * cell + cj * gap,
        y: r0 * cell + ci * gap,
        w: cols * cell,
        h: rows * cell,
      })
    }
  }
  return out
})

const svgW = computed(() => width.value * cell + (nChunkCols.value - 1) * gap + 1)
const svgH = computed(() => height.value * cell + (nChunkRows.value - 1) * gap + 1)

// The Zarr v3 chunk key for a chunk at grid index (ci, cj).
function keyFor(ci: number, cj: number) {
  return `${props.arrayName}/c/${ci}/${cj}`
}

const activeKey = computed(() =>
  hovered.value ? keyFor(hovered.value.ci, hovered.value.cj) : null,
)

function isHovered(ci: number, cj: number) {
  return hovered.value?.ci === ci && hovered.value?.cj === cj
}
</script>

<template>
  <div class="zb-widget">
    <div class="zb-widget__label">Interactive · hover a chunk to see its store key</div>

    <div class="cg">
      <svg
        :width="svgW"
        :height="svgH"
        :viewBox="`0 0 ${svgW} ${svgH}`"
        class="cg__svg"
        role="img"
        aria-label="A 2D array divided into a grid of chunks"
      >
        <g
          v-for="c in chunks"
          :key="`${c.ci}-${c.cj}`"
          @mouseenter="hovered = { ci: c.ci, cj: c.cj }"
          @mouseleave="hovered = null"
        >
          <rect
            :x="c.x"
            :y="c.y"
            :width="c.w"
            :height="c.h"
            rx="4"
            class="cg__chunk"
            :class="{ 'cg__chunk--on': isHovered(c.ci, c.cj) }"
          />
          <text
            :x="c.x + c.w / 2"
            :y="c.y + c.h / 2"
            class="cg__label"
            dominant-baseline="central"
            text-anchor="middle"
          >
            {{ c.ci }},{{ c.cj }}
          </text>
        </g>
      </svg>

      <div class="cg__key">
        <span class="cg__key-caption">Store key</span>
        <code v-if="activeKey">{{ activeKey }}</code>
        <code v-else class="cg__key-empty">hover a chunk…</code>
        <p class="cg__hint">
          {{ nChunkRows * nChunkCols }} chunks ·
          {{ height }}×{{ width }} array, {{ chunkH }}×{{ chunkW }} chunks
        </p>
      </div>
    </div>

    <div class="cg__controls">
      <label>array height <input type="range" min="1" max="12" v-model.number="height" /> {{ height }}</label>
      <label>array width <input type="range" min="1" max="16" v-model.number="width" /> {{ width }}</label>
      <label>chunk height <input type="range" min="1" max="8" v-model.number="chunkH" /> {{ chunkH }}</label>
      <label>chunk width <input type="range" min="1" max="8" v-model.number="chunkW" /> {{ chunkW }}</label>
    </div>
  </div>
</template>

<style scoped>
.cg {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  align-items: flex-start;
}
.cg__svg {
  background: var(--vp-c-bg);
  border-radius: 8px;
}
.cg__chunk {
  fill: color-mix(in srgb, var(--vp-c-brand-1) 14%, transparent);
  stroke: var(--vp-c-brand-1);
  stroke-width: 1.5;
  transition: fill 0.12s;
}
.cg__chunk--on {
  fill: color-mix(in srgb, var(--vp-c-brand-1) 42%, transparent);
}
.cg__label {
  font-size: 11px;
  fill: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
  pointer-events: none;
}
.cg__key {
  min-width: 200px;
}
.cg__key-caption {
  display: block;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--vp-c-text-2);
  margin-bottom: 0.4rem;
}
.cg__key code {
  font-size: 1rem;
  color: var(--vp-c-brand-1);
}
.cg__key-empty {
  color: var(--vp-c-text-3) !important;
}
.cg__hint {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  margin-top: 0.75rem;
}
.cg__controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 0.5rem 1.25rem;
  margin-top: 1.25rem;
  font-size: 0.82rem;
}
.cg__controls label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--vp-c-text-2);
}
.cg__controls input {
  flex: 1;
}
</style>
