// ~/tools/StankyDanko/vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/', // Pictures, music and scripts load from the root of stankydanko.github.io
  // The front page is the lantern boat, a finished page in public/index.html. This site is the workshop behind it.
  build: { rollupOptions: { input: 'workshop/index.html' } },
})