import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// base './' so the build works on GitHub Pages, Netlify, or any sub-path.
export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
  build: { target: 'es2020', cssMinify: true },
})
