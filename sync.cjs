// Use the English project page as the homepage, preserving the verified canonical URLs.
const fs = require('node:fs')
const path = require('node:path')
const repo = path.resolve(process.argv[2] || '../ozu-wave')
const source = path.join(repo, 'docs')
const dest = path.join(__dirname, 'docs')
const prefix = '/ozu-wave/'
const html = fs.readFileSync(path.join(source, 'index.html'), 'utf8')
if (!html.includes('rel="canonical" href="https://tohrumeow.github.io/ozu-wave/"')) {
  throw new Error('Expected the English ozu!wave project page')
}

fs.mkdirSync(dest, {recursive:true})
for (const name of ['favicon.png', 'apple-touch-icon.png', 'sitemap.xml']) {
  fs.copyFileSync(path.join(source, name), path.join(dest, name))
}
fs.copyFileSync(path.join(repo, 'dist/ozu-wave.ico'), path.join(dest, 'favicon.ico'))
const home = html
  .replace(/(href|src)="\.\//g, '$1="' + prefix)
  .replace('href="/ozu-wave/favicon.png"', 'href="/favicon.png"')
  .replace('href="/ozu-wave/apple-touch-icon.png"', 'href="/apple-touch-icon.png"')
  .replace(/<link rel="icon" type="image\/svg\+xml"[^>]+>\r?\n/, '')
fs.writeFileSync(path.join(dest, 'index.html'), home)

// Project Pages do not follow a GitHub repository rename. Preserve old bookmarks.
const legacy=path.join(dest,'osu-wave')
for (const locale of ['', 'ru/', 'ja/']) {
  for (const section of ['', 'updates/']) {
    const route=locale+section
    const target='https://tohrumeow.github.io'+prefix+route
    const folder=path.join(legacy,route)
    fs.mkdirSync(folder,{recursive:true})
    fs.writeFileSync(path.join(folder,'index.html'),`<!doctype html>
<html lang="${locale.slice(0,2)||'en'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>ozu!wave</title><link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0;url=${target}">
<link rel="icon" href="/favicon.png">
<style>body{background:#151418;color:white;font:600 24px system-ui;display:grid;place-items:center;min-height:90vh}a{color:#ff81ab}</style>
</head><body><a href="${target}">ozu!wave →</a>
<script>location.replace('${target}'+location.search+location.hash)</script></body></html>\n`)
  }
}
for(const name of fs.readdirSync(source).filter(n=>/^google[0-9a-f]+\.html$/.test(n))){
  fs.copyFileSync(path.join(source,name),path.join(legacy,name))
}
