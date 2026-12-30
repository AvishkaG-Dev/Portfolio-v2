import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  // Same output folder Create React App used, so hosting settings keep working
  build: { outDir: 'build' },
  test: { environment: 'jsdom', setupFiles: './src/setupTests.ts' },
})
