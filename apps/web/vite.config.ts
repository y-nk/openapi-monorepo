import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { watchAndRun } from 'vite-plugin-watch-and-run'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  server: {
    port: 4000,
  },
  plugins: [
    react(),
    tsconfigPaths(),
    watchAndRun([
      {
        name: 'openapi-spec',
        watch: import.meta.resolve('@acme/api').replace('file://', ''),
        run: 'echo ca marche?',
      },
    ]),
  ],
})
