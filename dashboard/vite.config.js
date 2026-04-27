import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the repo under https://<org>.github.io/<repo>/
// so assets must resolve under that subpath when BASE_PATH is set in CI.
const base = process.env.BASE_PATH ?? '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
  server: {
    allowedHosts: ['milo-interproglottidal-lang.ngrok-free.dev'],
  },
})
