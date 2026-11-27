# Arulmozhi Karunagaran - Portfolio

Vite + TypeScript + Tailwind v4. No framework, no three.js: the 3D background is a hand-written WebGL particle scene (`src/scene.ts`), so the whole site ships at about 15 KB gzipped.

## Edit content
- Text: `src/content.ts`. Every field marked `TODO` is a placeholder.
- Photos: `public/photos/`
  - `profile.jpg`: portrait, about 800×1000
  - `talk-1.jpg` … `talk-6.jpg`: seminar/college photos (add or remove entries in `talks`)
  - Missing photos show a styled placeholder.
- Resume: `public/resume.pdf`

## Run
```
npm install
npm run dev       # local dev
npm run build     # output in dist/
npm run preview   # serve the build
```
`base: './'` in `vite.config.ts` means `dist/` works on GitHub Pages, Netlify, or any sub-path.
