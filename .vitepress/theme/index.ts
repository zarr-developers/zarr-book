import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'

import Quiz from './components/Quiz.vue'
import ChunkGrid from './components/ChunkGrid.vue'
import './custom.css'

// Register interactive components globally so any chapter can use them
// in markdown without per-file imports.
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Quiz', Quiz)
    app.component('ChunkGrid', ChunkGrid)
  },
} satisfies Theme
