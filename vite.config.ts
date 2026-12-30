import { realpathSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Windows terminals can report the drive as "c:", which makes Vitest load twice and fail
process.chdir(realpathSync.native(process.cwd()))

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  // Same output folder Create React App used, so hosting settings keep working
  build: { outDir: 'build' },
  test: { environment: 'jsdom', setupFiles: './src/setupTests.ts' },
})
