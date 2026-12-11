'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..', 'src');
const origin = 'https://boomrap-cat.vercel.app';
const check = process.argv.includes('--check');
const { fitxes, portada } = vm.runInNewContext(fs.readFileSync(path.join(root, 'rimes.js'), 'utf8') + '\n;({fitxes,portada});', {}, {timeout: 1000});
const portraits = vm.runInNewContext(fs.readFileSync(path.join(root, 'retrats.js'), 'utf8') + '\n;portraits;', {}, {timeout: 1000});
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const route = id => {
  if (!/^[a-z0-9-]+$/.test(id)) throw new Error('Àlies incorrecte: ' + id);
  return '/artistes/' + id;
};
const external = (label, href) => {
  const url = new URL(href, origin);
  if (url.protocol !== 'https:') throw new Error('Enllaç no HTTPS');
  return `<a href="${esc(url.href)}">${esc(label)}</a>`;
};
const artists = Object.entries(fitxes).sort((a,b) => a[1].name.localeCompare(b[1].name,'ca'));
const displayRole = f => f.role === 'GRUP' ? 'Grup' : f.role;
const siteNav = '<nav class="directory-nav" aria-label="Més seccions de Boomrap.cat"><a href="/#emissora">Emissora</a><a href="/#mapa">Mapa</a><a href="/#agenda">Agenda</a><a href="/connexions">Connexions</a></nav>';
function layout({title, description, href, body, json}) {
  const url = origin + href;
  const data = json ? `<script type="application/ld+json">${JSON.stringify(json).replace(/</g,'\\u003c')}</script>` : '';
  return `<!doctype html>
<html lang="ca"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:locale" content="ca_ES">
<meta property="og:site_name" content="Boomrap.cat"><meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${origin}/assets/compartir.jpg">
<meta property="og:image:alt" content="Boomrap.cat · Rap dels Països Catalans">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/x-icon" href="/favicon.ico?v=segell1">
<link rel="stylesheet" href="/connexions/style.css?v=artfotos1">
<style>.directory-nav{display:flex;flex-wrap:wrap;gap:.45rem 1rem;margin:1.2rem 0}.directory{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:.8rem;margin:0 0 2rem;padding:0;list-style:none}.directory li,.fitxa-seo{border:2px solid currentColor;padding:.8rem 1rem;overflow-wrap:anywhere}.directory h2,.fitxa-seo h2{font-size:1.45rem;margin:0}.directory p,.fitxa-seo p{margin:.25rem 0 .45rem}.directory a,.fitxa-seo a,.directory-nav a{text-underline-offset:.18em}.fitxa-seo{max-width:48rem;margin:.75rem 0;background:#fffdf7}.fitxa-seo ul{margin:.5rem 0 0;padding-left:1.25rem}.fitxa-seo .main-play{display:inline-block;font-weight:750;color:#8f1320;margin:.4rem 0}.profile-intro h1{overflow-wrap:anywhere}</style>
${data}
</head><body>
<a class="skip" href="#contingut">Ves al contingut</a>
<header><div class="shell mast"><a href="/" aria-label="Torna a Boomrap.cat" style="color:inherit;text-decoration:none"><strong class="brand">BOOMRAP<span>.CAT</span></strong></a></div></header>
<main id="contingut" class="shell">
${body}
</main>
<footer><div class="shell">BOOMRAP<span>.CAT</span> <small>Directori d’artistes</small></div></footer>
</body></html>
`;
}
function save(rel, html) {
  const dest = path.resolve(root, rel);
  if (!dest.startsWith(root + path.sep)) throw new Error('Ruta fora de src');
  if (check) {
    if (fs.readFileSync(dest,'utf8') !== html) throw new Error('Fitxer desactualitzat: '+rel);
  } else {
    fs.mkdirSync(path.dirname(dest), {recursive:true});
    fs.writeFileSync(dest,html);
  }
}
function linkList(items) {
  return items.length ? '<ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>' : '';
}
const rows = artists.map(([id,f]) => `<li><h2><a href="${route(id)}">${esc(f.name)}</a></h2><p>${esc(displayRole(f))} · ${esc(f.place)}</p>${external('Escolta «'+f.song+'»',f.listenUrl)}</li>`).join('\n');
save('artistes/index.html',layout({
  title:'Artistes de rap dels Països Catalans | Boomrap.cat',
  description:'Directori del fanzín Boomrap.cat: descobreix MC, grups i productors dels Països Catalans, escolta un tema i obre la seva fitxa.',
  href:'/artistes',body:`<section class="intro"><p class="eyebrow">EL DIRECTORI DEL FANZÍN</p><h1>Artistes<span>.</span></h1><p>Rap dels Països Catalans. Tria un nom per obrir la fitxa o entra directament a un tema.</p></section>
${siteNav}
<ul class="directory">
${rows}
</ul>`
}));
for (const [id,f] of artists) {
  const href=route(id), canonical=origin+href;
  const name=esc(f.name), place=esc(f.place);
  const title=f.name+' · '+f.place+' | Boomrap.cat';
  const description=f.name+' · '+displayRole(f)+' · '+f.place+'. Escolta «'+f.song+'» i descobreix la seva fitxa a Boomrap.cat.';
  const versions = [...portada.filter(t=>t.artists.includes(id)), ...f.extraTracks||[]];
  const seen = new Set([f.listenUrl]);
  function unique([label,url]) {
    if (!url || seen.has(url)) return false;
    seen.add(url);
    return true;
  }
  const themes = versions.map(t=>['Escolta «'+t.song+'»', t.listenUrl]).filter(unique).map(([label,url])=>external(label,url));
  const sources = [...f.links||[],['Font del vincle territorial', f.locationSource],['Font musical', f.styleSource]].filter(unique).map(([label,url])=>external(label,url));
  const related = (f.credits||[]).filter(key=>Object.hasOwn(fitxes,key)).map(key=>`<a href="${route(key)}">${esc(fitxes[key].name)}</a>`);
  const json = {'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[
    {'@type':'ListItem',position:1,name:'Boomrap.cat',item:origin+'/'},
    {'@type':'ListItem',position:2,name:'Artistes',item:origin+'/artistes'},
    {'@type':'ListItem',position:3,name:f.name,item:canonical}
  ]};
  const photo=portraits[id];
  const figure=photo?.directory && /^[a-z0-9-]+$/.test(photo.file)
    ? '<figure style="margin:.75rem 0"><img src="/assets/retrats/'+photo.file+'.webp" alt="'+esc(f.name)+'" style="display:block;width:100%;height:auto" decoding="async"><figcaption>'+esc(photo.caption)+'</figcaption></figure>'
    : '';
  const play=external('Escolta «'+f.song+'»',f.listenUrl);
  const body=`<nav class="directory-nav" aria-label="Ruta de navegació"><a href="/">Portada</a><a href="/artistes">Artistes</a><span aria-current="page">${name}</span></nav>
<section class="intro profile-intro"><p class="eyebrow">FITXA D’ARTISTA · ${esc(displayRole(f))}</p><h1>${name}</h1><p>${place}</p></section>
<section class="fitxa-seo"><h2>Obra de referència</h2>${figure}<p>${esc(f.work)}</p><p>${esc(f.why)}</p><p class="main-play">${play}</p>${linkList(themes)}</section>
${related.length ? '<section class="fitxa-seo"><h2>Fitxes relacionades</h2>'+linkList(related)+'</section>' : ''}
${sources.length ? '<section class="fitxa-seo"><h2>Fonts i enllaços</h2>'+linkList(sources)+'</section>' : ''}
<nav class="directory-nav" aria-label="Fitxa al fanzín"><a href="/#${id}">Obre la fitxa al fanzín i vota</a><a href="/#mapa-${esc(f.map)}">Veure al mapa</a><a href="/#emissora">Emissora</a></nav>`;
  save(href.slice(1)+'/index.html',layout({title,description,href,body,json}));
}
const home = fs.readFileSync(path.join(root,'index.html'),'utf8');
const fallback = artists.map(([id,f])=>`<article><h3><a href="${route(id)}">${esc(f.name)}</a></h3><p>${esc(f.place)} · ${esc(f.work)}</p>${external('Escolta «'+f.song+'»',f.listenUrl)}</article>`).join('\n');
const marker = /(<div id="hero-cards" [^>]+>)[\s\S]*?(<\/div>\n <p id="catalog-empty")/;
if (!marker.test(home)) throw new Error('Falta el catàleg HTML inicial');
save('index.html',home.replace(marker,(_,a,b)=>a+'\n'+fallback+'\n'+b));
const locations=['/','/artistes','/connexions',...artists.map(([id])=>route(id))];
save('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+locations.map(url=>'  <url><loc>'+origin+url+'</loc></url>').join('\n')+'\n</urlset>\n');
