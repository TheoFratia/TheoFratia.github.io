import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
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
    const page = readFileSync('dist/index.html', 'utf8').replace(HOME_ONLY, '')
    for (const route of ROUTES) {
      mkdirSync(`dist/${route}`, { recursive: true })
      writeFileSync(`dist/${route}/index.html`, page)
    }
  },
})

// Sur l'accueil, le navigateur commence à télécharger la 3D dès la lecture du
// HTML, sans attendre que React démarre. Les autres pages n'en ont pas besoin.
const HOME_ONLY = / *<link data-home[^>]*>\n?/g

const preloadHomeScene = () => ({
  name: 'preload-home-scene',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler: (html, { bundle }) => {
      const files = Object.values(bundle)
      const scene = files.find(({ name, isDynamicEntry }) => isDynamicEntry && name === 'HomeScene')
      const avatar = files.find(({ name }) => name === 'avatar-anime.glb')
      return html.replace('  </head>', [
        `    <link data-home rel="modulepreload" crossorigin href="/${scene.fileName}">`,
        `    <link data-home rel="preload" as="fetch" crossorigin href="/${avatar.fileName}">`,
        '  </head>',
      ].join('\n'))
    },
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(), preloadHomeScene(), routePages()],
  assetsInclude: ['**/*.glb'],
})
