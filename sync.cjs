// Use the English project page as the homepage, preserving the verified canonical URLs.
const fs = require('node:fs')
const path = require('node:path')
const repo = path.resolve(process.argv[2] || '../osu-wave')
const source = path.join(repo, 'docs')
const dest = path.join(__dirname, 'docs')
const prefix = '/osu-wave/'
const html = fs.readFileSync(path.join(source, 'index.html'), 'utf8')
if (!html.includes('rel="canonical" href="https://tohrumeow.github.io/osu-wave/"')) {
  throw new Error('Expected the English osu!wave project page')
}

fs.mkdirSync(dest, {recursive:true})
for (const name of ['favicon.png', 'apple-touch-icon.png']) {
  fs.copyFileSync(path.join(source, name), path.join(dest, name))
}
fs.copyFileSync(path.join(repo, 'dist/osu-wave.ico'), path.join(dest, 'favicon.ico'))
const home = html
  .replace(/(href|src)="\.\//g, '$1="' + prefix)
  .replace('href="/osu-wave/favicon.png"', 'href="/favicon.png"')
  .replace('href="/osu-wave/apple-touch-icon.png"', 'href="/apple-touch-icon.png"')
  .replace(/<link rel="icon" type="image\/svg\+xml"[^>]+>\r?\n/, '')
  .replace(/(\/releases\/latest">)v[\d.]+<\/a>/, '$1Latest release</a>')
fs.writeFileSync(path.join(dest, 'index.html'), home)
