// Merge the one-page Vite build, illustrations, soundtrack and type into a self-contained file.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { painting, gallery } from '../src/theatre/art.ts'
import { extraPaintings } from '../src/theatre/direction.ts'

const screening = process.argv.includes('--rehearsal')
const candidate = process.argv.includes('--candidate')
if (screening && candidate) throw new Error('Choose one preview at a time')
const preview = candidate ? '.asset-staging/reading01' : screening ? '.asset-staging/stage01' : undefined
const dist = preview ? join(preview,'web') : 'dist'
const media = preview ? 'public' : dist
if (candidate) {
  const address = process.env.EP_FEEDBACK_EMAIL?.trim() ?? ''
  if (address && !/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(address)) {
    throw new Error('Invalid EP_FEEDBACK_EMAIL')
  }
  const { build } = await import('vite')
  await build({mode:'candidate',define:{'import.meta.env.EP_FEEDBACK_EMAIL':JSON.stringify(address)},build:{outDir:dist,emptyOutDir:false,copyPublicDir:false,
    rollupOptions:{output:{entryFileNames:'assets/candidate.js',assetFileNames:'assets/[name][extname]'}}}})
}
if (screening) {
  const { rehearse } = await import('./rehearse.mjs')
  await rehearse(dist)
}

const read = f => readFileSync(f, 'utf8')
const asURL = (type, f) => 'data:' + type + ';base64,' + readFileSync(f).toString('base64')
const data = {}
const paths = new Set(['front', ...gallery].map(id => painting(id).path))
for (const path of [...paths,...extraPaintings]) data[path] = asURL('image/jpeg', join(media, path))
for (const theme of ['undertow','sounding','embers']) {
  data['audio/'+theme+'.mp3'] = asURL('audio/mpeg', join(media,'audio',theme+'.mp3'))
}

let html = read(join(dist,'index.html'))
if (candidate) html=html.replace('潮井之下</title>','校读试玩</title>')
const js = html.match(/<script [^>]*src="(\.\/assets\/[^"]+\.js)"><\/script>/)
const css = html.match(/<link [^>]*href="(\.\/assets\/[^"]+\.css)">/)
const files = readdirSync(join(dist,'assets'))
if (!js || !css || files.filter(f => f.endsWith('.js')).length !== 1 || files.filter(f => f.endsWith('.css')).length !== 1) {
  throw new Error('Expected one script and one stylesheet')
}
const source = read(join(dist, js[1])).replace(/<\/script/gi, '<\\/script')
const style = read(join(dist, css[1])).replace(/url\(["']?(\.\/[^"'()]+\.woff2)["']?\)/g,
  (_, filename) => 'url(' + asURL('font/woff2', join(dist, dirname(css[1]), filename)) + ')')
if (/url\((?!data:)/.test(style)) throw new Error('External resource in stylesheet')

const notices = [read('public/fonts/OFL.txt'), read('node_modules/react/LICENSE'), read('node_modules/react-dom/LICENSE')].join('\n')
if (!preview) writeFileSync(join(dist,'NOTICES.txt'), notices)
html = html.replace(css[0], () => '<style>' + style + '</style>')
  .replace('</body>', () => '<!--\n' + notices + '\n-->\n</body>')
const entry = '<script type="module">' + source + '</script>'
// A GitHub source archive can share the original JPEG/MP3 objects. Its entry point works over file:// too.
if (!preview) writeFileSync(join(dist,'EP01灰港.html'), html.replace(js[0], () => entry))
html = html.replace(js[0], () => '<script>window.__EP01=' + JSON.stringify(data) + '</script>\n' + entry)
const output = preview ?? (process.env.EP01_PREVIEW ? '.asset-staging/glass/build' : '离线试玩')
mkdirSync(output, { recursive: true })
const target = join(output,candidate?'EP01灰港·校读试玩.html':screening?'EP01灰港·演出试玩.html':'EP01灰港.html')
writeFileSync(target, html)
console.log(target + ' · ' + (Buffer.byteLength(html)/1048576).toFixed(1) + ' MiB')
