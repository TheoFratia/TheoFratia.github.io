import { copyFileSync, mkdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { projects } from './src/constants/projects.js'

// Routes de src/App.jsx : GitHub Pages a besoin d'un fichier pour chacune,
// sinon un accès direct ou une actualisation renvoie une erreur 404
const ROUTES = [
  'about',
  'projects',
  ...projects.map(({ slug }) => `projects/${slug}`),
]

const routePages = () => ({
  name: 'route-pages',
  apply: 'build',
  closeBundle() {
    for (const route of ROUTES) {
      mkdirSync(`dist/${route}`, { recursive: true })
      copyFileSync('dist/index.html', `dist/${route}/index.html`)
    }
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(), routePages()],
  assetsInclude: ['**/*.glb', '**/*.fbx'],
})
