// Merge the one-page Vite build, illustrations, soundtrack and type into a self-contained file.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { painting, gallery } from '../src/theatre/art.ts'

const read = f => readFileSync(f, 'utf8')
const asURL = (type, f) => 'data:' + type + ';base64,' + readFileSync(f).toString('base64')
const data = {}
const paths = new Set(['front', ...gallery].map(id => painting(id).path))
for (const path of paths) data[path] = asURL('image/jpeg', join('dist', path))
for (const theme of ['undertow','sounding','embers']) {
  data['audio/'+theme+'.mp3'] = asURL('audio/mpeg', 'dist/audio/'+theme+'.mp3')
}

let html = read('dist/index.html')
const js = html.match(/<script [^>]*src="(\.\/assets\/[^"]+\.js)"><\/script>/)
const css = html.match(/<link [^>]*href="(\.\/assets\/[^"]+\.css)">/)
const files = readdirSync('dist/assets')
if (!js || !css || files.filter(f => f.endsWith('.js')).length !== 1 || files.filter(f => f.endsWith('.css')).length !== 1) {
  throw new Error('Expected one script and one stylesheet')
}
const source = read(join('dist', js[1])).replace(/<\/script/gi, '<\\/script')
const style = read(join('dist', css[1])).replace(/url\(["']?(\.\/[^"'()]+\.woff2)["']?\)/g,
  (_, filename) => 'url(' + asURL('font/woff2', join('dist', dirname(css[1]), filename)) + ')')
if (/url\((?!data:)/.test(style)) throw new Error('External resource in stylesheet')

const notices = [read('public/fonts/OFL.txt'), read('node_modules/react/LICENSE'), read('node_modules/react-dom/LICENSE')].join('\n')
writeFileSync('dist/NOTICES.txt', notices)
html = html.replace(css[0], () => '<style>' + style + '</style>')
  .replace('</body>', () => '<!--\n' + notices + '\n-->\n</body>')
const entry = '<script type="module">' + source + '</script>'
// A GitHub source archive can share the original JPEG/MP3 objects. Its entry point works over file:// too.
writeFileSync('dist/EP01灰港.html', html.replace(js[0], () => entry))
html = html.replace(js[0], () => '<script>window.__EP01=' + JSON.stringify(data) + '</script>\n' + entry)
const output = process.env.EP01_PREVIEW ? '.asset-staging/casebook/build' : '离线试玩'
mkdirSync(output, { recursive: true })
writeFileSync(join(output,'EP01灰港.html'), html)
console.log(output + '/EP01灰港.html · ' + (Buffer.byteLength(html)/1048576).toFixed(1) + ' MiB')
