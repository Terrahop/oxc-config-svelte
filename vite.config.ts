import { defineConfig } from 'vite-plus'
import { fmt, lint } from './index.js'

export default defineConfig({
  fmt,
  lint,
  staged: {
    '*': 'vp check',
  },
})
