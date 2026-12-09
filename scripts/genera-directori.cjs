'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..', 'src');
const { fitxes } = vm.runInNewContext(fs.readFileSync(path.join(root, 'rimes.js'), 'utf8') + '\n;({fitxes});', {}, {timeout: 1000});
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const rows = Object.entries(fitxes).sort((a,b) => a[1].name.localeCompare(b[1].name,'ca')).map(([id,f]) => {
  if (!/^[a-z0-9-]+$/.test(id)) throw new Error('Àlies incorrecte: ' + id);
  const url = new URL(f.listenUrl);
  if (url.protocol !== 'https:') throw new Error('Enllaç no HTTPS: ' + id);
  return `<li><h2><a href="/#${id}">${esc(f.name)}</a></h2><p>${esc(f.role)} · ${esc(f.place)}</p><a href="${esc(url.href)}">Escolta «${esc(f.song)}»</a></li>`;
}).join('\n');
const title = 'Artistes de rap dels Països Catalans | Boomrap.cat';
const description = 'Directori del fanzín Boomrap.cat: descobreix MC, grups i productors dels Països Catalans, escolta un tema i obre la seva fitxa.';
const url = 'https://boomrap-cat.vercel.app/artistes';
const html = `<!doctype html>
<html lang="ca"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:locale" content="ca_ES">
<meta property="og:site_name" content="Boomrap.cat"><meta property="og:title" content="${title}">
<meta property="og:description" content="${description}"><meta property="og:url" content="${url}">
<meta property="og:image" content="https://boomrap-cat.vercel.app/assets/compartir.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/x-icon" href="/favicon.ico?v=segell1">
<link rel="stylesheet" href="/connexions/style.css?v=artfotos1">
<style>.directory-nav{display:flex;flex-wrap:wrap;gap:.45rem 1rem;margin:1.2rem 0}.directory{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:.8rem;margin:0 0 2rem;padding:0;list-style:none}.directory li{border:2px solid currentColor;padding:.8rem 1rem;overflow-wrap:anywhere}.directory h2{font-size:1.45rem;margin:0}.directory p{margin:.25rem 0 .45rem}.directory a{text-underline-offset:.18em}</style>
</head><body>
<a class="skip" href="#contingut">Ves al contingut</a>
<header><div class="shell mast"><a href="/" aria-label="Torna a Boomrap.cat" style="color:inherit;text-decoration:none"><strong class="brand">BOOMRAP<span>.CAT</span></strong></a></div></header>
<main id="contingut" class="shell">
<section class="intro"><p class="eyebrow">EL DIRECTORI DEL FANZÍN</p><h1>Artistes<span>.</span></h1><p>Rap dels Països Catalans. Tria un nom per obrir la fitxa o entra directament a un tema.</p></section>
<nav class="directory-nav" aria-label="Més seccions de Boomrap.cat"><a href="/#emissora">Emissora</a><a href="/#mapa">Mapa</a><a href="/#agenda">Agenda</a><a href="/connexions">Connexions</a></nav>
<ul class="directory">
${rows}
</ul></main>
<footer><div class="shell">BOOMRAP<span>.CAT</span> <small>Directori d’artistes</small></div></footer>
</body></html>
`;
const dest = path.join(root, 'artistes', 'index.html');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(dest,'utf8') !== html) throw new Error('Directori desactualitzat: executa node scripts/genera-directori.cjs');
} else {
  fs.mkdirSync(path.dirname(dest), {recursive:true});
  fs.writeFileSync(dest, html);
}
