import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const read = path => readFileSync('dist/' + path)
let script
const page = read('index.html').toString()
  .replace(/<script [^>]*src="\.\/([^"]+)"[^>]*><\/script>/, (_, file) => {
    script = read(file).toString().replace(/<\/script/gi, '<\\/script')
    return ''
  })
  .replace(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)"[^>]*>/, (_, file) => {
    const css = read(file).toString().replace(/url\(\.\/([^)]+\.woff2)\)/g,
      (_, font) => 'url(data:font/woff2;base64,' + read('assets/' + font).toString('base64') + ')')
    return '<style>' + css + '</style>'
  })
  .replace('./artwork/mark.svg', './public/artwork/mark.svg')

if (!script || !page.includes('<style>')) throw Error('Unexpected Vite output')
const audio = readdirSync('dist', { recursive: true })
  .filter(file => file.endsWith('.mp3'))
  .map(file => {
    const path = file.replaceAll('\\', '/').replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    return '<script type="application/octet-stream" id="audio/' + path + '">' +
      read(file).toString('base64') + '</script>'
  })
writeFileSync('Open Portfolio.html', page.replace('</body>', () =>
  audio.join('\n') + '<script>' + script + '</script></body>'))
