import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { headTags, robots, sitemap } from './scripts/seo.js'
import { ROUTES } from './src/constants/pages.js'

const SERVER_DIR = 'dist-ssr'

// Compile le site pour Node, afin d'écrire d'avance le contenu de chaque page
const loadRender = async () => {
  await build({
    configFile: false,
    logLevel: 'warn',
    plugins: [react()],
    assetsInclude: ['**/*.glb'],
    ssr: { noExternal: true },
    build: { ssr: 'src/entry-server.jsx', outDir: SERVER_DIR, copyPublicDir: false },
  })
  const { render } = await import(pathToFileURL(resolve(SERVER_DIR, 'entry-server.js')).href)
  rmSync(SERVER_DIR, { recursive: true })
  return render
}

// GitHub Pages a besoin d'un fichier pour chaque route de src/App.jsx, sinon un
// accès direct ou une actualisation renvoie une erreur 404. Chacun porte aussi
// son titre et son aperçu, que les réseaux sociaux lisent sans JavaScript.
const routePages = () => ({
  name: 'route-pages',
  apply: 'build',
  transformIndexHtml: (html) => html.replace(/<title>.*<\/title>/, () => headTags('/')),
  async closeBundle() {
    const template = readFileSync('dist/index.html', 'utf8')
    const render = await loadRender()
    const withContent = (html, path) =>
      html.replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`)
    const pageFor = (path) =>
      withContent(template.replace(HOME_ONLY, '').replace(headTags('/'), () => headTags(path)), path)
    writeFileSync('dist/index.html', withContent(template, '/'))
    for (const route of ROUTES.filter((path) => path !== '/')) {
      mkdirSync(`dist${route}`, { recursive: true })
      writeFileSync(`dist${route}/index.html`, pageFor(route))
    }
    // Servie par GitHub Pages pour toute adresse inconnue
    writeFileSync('dist/404.html', pageFor('/404'))
    writeFileSync('dist/sitemap.xml', sitemap())
    writeFileSync('dist/robots.txt', robots())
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
