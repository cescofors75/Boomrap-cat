'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..', 'src');
const origin = 'https://boomrap.cat';
const { cities, events } = require('../src/radar.js');
const check = process.argv.includes('--check');
const { fitxes, portada, destacats } = vm.runInNewContext(fs.readFileSync(path.join(root, 'rimes.js'), 'utf8') + '\n;({fitxes,portada,destacats});', {}, {timeout: 1000});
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
const siteNav = '<nav class="directory-nav" aria-label="Més seccions de Boomrap.cat"><a href="/#emissora">Emissora</a><a href="/mapa">Mapa</a><a href="/agenda">Agenda</a><a href="/rap-en-catala">Guia d’escolta</a><a href="/connexions">Connexions</a><a href="/djs">DJs</a></nav>';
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
<script src="/analytics.js?v=domini1" defer></script>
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
const detail = (...items) => items.filter(Boolean).join(' · ');
const rows = artists.map(([id,f]) => `<li><h2><a href="${route(id)}">${esc(f.name)}</a></h2><p>${esc(detail(displayRole(f),f.place))}</p>${external('Escolta «'+f.song+'»',f.listenUrl)}</li>`).join('\n');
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
  const name=esc(f.name);
  const place=f.place ? '<p>'+esc(f.place)+'</p>' : '';
  const mapLink=f.map ? '<a href="/#mapa-'+esc(f.map)+'">Veure al mapa</a>' : '';
  const title=detail(f.name,f.place || displayRole(f))+' | Boomrap.cat';
  const lead=detail(f.name,displayRole(f),f.place)+'. Escolta «'+f.song+'».';
  const context=f.why?.split(/(?<=[.!?])\s+/)[0] || '';
  const description=context && (lead+' '+context).length <= 185 ? lead+' '+context : lead;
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
  const imagePath = photo?.file && /^[a-z0-9-]+$/.test(photo.file)
    ? '/assets/retrats/'+photo.file+'.webp'
    : (/^assets\/retrats\/[a-z0-9-]+\.(?:jpg|jpeg|webp|png)$/.test(photo?.src || '') ? '/'+photo.src : '');
  if (!imagePath || !fs.existsSync(path.join(root,imagePath.slice(1)))) throw new Error('Falta el retrat local de '+id);
  const photoLink = photo.url?.startsWith('assets/') ? '/'+photo.url : photo.url;
  const credit = photo.credit ? (photoLink ? external(photo.credit,photoLink) : esc(photo.credit)) : '';
  const license = photo.license ? external(photo.licenseLabel || 'CC BY-SA 4.0',photo.license) : '';
  const caption = [esc(photo.caption),credit,license].filter(Boolean).join(' · ');
  const figure = '<figure style="margin:.75rem 0;max-width:38rem"><img src="'+imagePath+'" alt="'+esc(photo.caption || f.name)+'" style="display:block;width:100%;height:auto" decoding="async"><figcaption>'+caption+'</figcaption></figure>';
  const play=external('Escolta «'+f.song+'»',f.listenUrl);
  const body=`<nav class="directory-nav" aria-label="Ruta de navegació"><a href="/">Portada</a><a href="/artistes">Artistes</a>${f.section==='djs'?'<a href="/djs">DJ / Turntablism</a>':''}<span aria-current="page">${name}</span></nav>
<section class="intro profile-intro"><p class="eyebrow">FITXA D’ARTISTA · ${esc(displayRole(f))}</p><h1>${name}</h1>${place}</section>
<section class="fitxa-seo"><h2>Obra de referència</h2>${figure}<p>${esc(f.work)}</p><p>${esc(f.why)}</p><p class="main-play">${play}</p>${linkList(themes)}</section>
${related.length ? '<section class="fitxa-seo"><h2>Fitxes relacionades</h2>'+linkList(related)+'</section>' : ''}
${sources.length ? '<section class="fitxa-seo"><h2>Fonts i enllaços</h2>'+linkList(sources)+'</section>' : ''}
<nav class="directory-nav" aria-label="Fitxa al fanzín"><a href="/#${id}">Obre la fitxa al fanzín i vota</a>${mapLink}<a href="/#emissora">Emissora</a></nav>`;
  save(href.slice(1)+'/index.html',layout({title,description,href,body,json}));
}
// Dedicated catalogue for turntablists, expandable by setting section:'djs' in fitxes.
const djArtists = artists.filter(([,f])=>f.section==='djs');
const djCards = djArtists.map(([id,f])=>{
  const photo=portraits[id];
  const src='/assets/retrats/'+photo.file+'.webp';
  return `<article class="card" style="max-width:38rem"><figure style="margin:-1rem -1rem .7rem;border-bottom:2px solid currentColor;background:#191818"><a href="${route(id)}"><img src="${esc(src)}" alt="${esc(photo.caption)}" loading="lazy" decoding="async" style="display:block;width:100%;aspect-ratio:1;object-fit:contain;object-position:${esc(photo.focus || '50% 50%')}"></a><figcaption style="padding:.4rem .8rem;font-size:.75rem;color:#f5f2ea">${esc(photo.caption)}${photo.credit ? " · "+(photo.url ? external(photo.credit,photo.url) : esc(photo.credit)) : ""}</figcaption></figure><p class="eyebrow">${esc(displayRole(f))}</p><h3><a href="${route(id)}">${esc(f.name)}</a></h3><p class="meta">${esc(f.place)}</p><p>${esc(f.work)}</p><div style="display:flex;flex-wrap:wrap;gap:.45rem 1rem;margin-top:auto"><a class="source" href="${route(id)}">Obre la fitxa ↗</a><a class="source" href="/#mapa-${esc(f.map)}">Mapa</a><a class="source" href="${esc(f.listenUrl)}">Escolta el tema ↗</a></div></article>`;
}).join('\n');
save('djs/index.html',layout({
  title:'DJ i Turntablism · Als plats | Boomrap.cat',
  description:'DJ i turntablism dels Països Catalans: scratch, sessions, crèdits i memòria de la cultura hip-hop. Descobreix els DJs de Boomrap.cat.',
  href:'/djs',
  body:`<section class="intro"><div class="record" aria-hidden="true"></div><p class="eyebrow">BOOMRAP.CAT · DJ / TURNTABLISM</p><h1>Als plats<span>.</span></h1><p>Scratch, sessions, portablism, tècnica i memòria. Un espai per a qui fa parlar els plats, des de les arrels fins a les noves generacions.</p></section>
  <nav class="directory-nav" aria-label="Explora Boomrap.cat"><a href="/">Portada</a><a href="/artistes">Artistes</a><a href="/mapa">Mapa</a><a href="/agenda">Agenda</a><a href="/actualitat">Actualitat</a></nav>
  <section aria-labelledby="djs-titol" style="margin:1rem 0 2rem"><div class="section-top"><h2 id="djs-titol">DJs, col·lectius i turntablists</h2><span>${djArtists.length} ${djArtists.length===1?'fitxa':'fitxes'}</span></div><div class="cards" style="margin-top:1rem">${djCards}</div></section>
  <section class="note"><h2>Fem memòria del turntablism</h2><p>Volem recuperar sessions, batalles, scratch amb plats portàtils, col·laboracions i la història dels DJs dels Països Catalans. Si vols formar part del directori, envia’ns una foto, la localitat amb què t’identifiques i un vídeo o tema amb els teus scratches.</p><a href="/#contacte">Contacta amb Boomrap.cat ↗</a></section>`
}));
const places = Object.entries(cities).map(([id,city]) => [id,city,artists.filter(([,f])=>f.map===id)])
  .filter(([, , people])=>people.length).sort((a,b)=>a[1].name.localeCompare(b[1].name,'ca'));
// Només el parell null explícit permet publicar una fitxa sense municipi confirmat.
for (const [,f] of artists) {
  if (f.map === null && f.place === null && f.section !== 'djs') continue;
  if (!f.place || !Object.hasOwn(cities,f.map)) throw new Error('Localització desconeguda: '+f.map);
}
const byDate = [...events].sort((a,b)=>b.date.localeCompare(a.date));
const dateFmt = new Intl.DateTimeFormat('ca-ES',{dateStyle:'long',timeZone:'UTC'});
const showTitle = event => event.title.replaceAll('&amp;','&');
const showDate = event => event.dateEnd ? dateFmt.formatRange(new Date(event.date+'T12:00:00Z'),new Date(event.dateEnd+'T12:00:00Z')) : dateFmt.format(new Date(event.date+'T12:00:00Z'));
const placeLinks = people => people.map(([id,f])=>`<a href="${route(id)}">${esc(f.name)}</a>`);
const crumbs = (name,href) => ({'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[
  {'@type':'ListItem',position:1,name:'Boomrap.cat',item:origin+'/'},
  {'@type':'ListItem',position:2,name,item:origin+href}
]});
const placeDir = places.map(([id,city,people])=>`<li><h2>${esc(city.name)}</h2><p>${esc(city.region)}</p><p>${placeLinks(people).join(' · ')}</p>${city.context ? '<p>'+esc(city.context)+'</p>' : ''}<a href="/#mapa-${esc(id)}">Obre ${esc(city.name)} al mapa interactiu</a></li>`).join('\n');
save('mapa/index.html',layout({
  title:'Mapa del rap en català als Països Catalans | Boomrap.cat',
  description:'Explora l’escena del rap en català per localitats als Països Catalans. Troba les fitxes dels artistes, els temes i el seu vincle amb el territori.',
  href:'/mapa',json:crumbs('Mapa del rap','/mapa'),
  body:`<section class="intro"><p class="eyebrow">RAP DELS PAÏSOS CATALANS</p><h1>Mapa del rap<span>.</span></h1><p>Artistes per localitats. Els punts indiquen un vincle amb l’escena: no sempre són el lloc de naixement.</p></section>
  <nav class="directory-nav" aria-label="Explora Boomrap.cat"><a href="/#mapa">Obre el mapa interactiu</a><a href="/artistes">Directori d’artistes</a><a href="/agenda">Agenda</a></nav>
  <ul class="directory">${placeDir}</ul>`
}));
const dateRows = byDate.map(event=>`<article class="fitxa-seo" id="${esc(event.id)}"><h2>${esc(showTitle(event))}</h2><p><time datetime="${esc(event.date+(event.time?'T'+event.time:''))}">${esc(showDate(event))}${event.time?' · '+esc(event.time)+' h':''}</time> · ${esc(cities[event.city].name)} · ${esc(event.venue)}</p><p>${esc(event.note)}</p>${linkList(event.sources.filter(([,url])=>url.startsWith('https://')).map(([label,url])=>external(label,url)))}<p><a href="/#e-${esc(event.id)}">Veure a l’agenda interactiva</a></p></article>`).join('\n');
save('agenda/index.html',layout({
  title:'Agenda de rap en català: concerts i sessions | Boomrap.cat',
  description:'Consulta les dates, sales, localitats i fonts de concerts i sessions de rap dels Països Catalans. Hi trobaràs cites publicades i passades.',
  href:'/agenda',json:crumbs('Agenda de rap','/agenda'),
  body:`<section class="intro"><p class="eyebrow">CONCERTS I SESSIONS</p><h1>Agenda de rap<span>.</span></h1><p>Cartellera i arxiu de cites de Boomrap.cat. Les hores són locals; consulta l’organització abans d’anar-hi.</p></section>
  <nav class="directory-nav" aria-label="Explora Boomrap.cat"><a href="/#agenda-mapa">Mapa de bolos amb barra temporal</a><a href="/#agenda">Obre el calendari interactiu</a><a href="/mapa">Mapa del rap</a><a href="/artistes">Directori d’artistes</a></nav>
  ${dateRows}`
}));
const guidePicks = [
  ['ainhara', 'Ponent', portada.find(t=>t.key==='lleida'), 'Comença amb tres veus al mateix tema: Ainhara, Ciniko i Sr. À. Si és el primer cop que sents Ainhara, la seva fitxa també et porta a una sessió amb una base de Miky.prod.'],
  ['vaxx', 'Vallès Occidental', null, 'Per seguir amb el boomrap dels noranta, ves cap a Terrassa. A «Aerolínies», Vaxx també fa lloc a bases sense bateria, amb Galgo Lento a la producció.'],
  ['aina-koda', 'La Ribera Baixa', null, 'Un tema que porta el nom del poble de l’artista. Si vols estirar el fil després d’escoltar-lo, a la fitxa hi tens «Percal», amb les lletres d’Aina Koda i producció d’Agon.'],
  ['manyacaes', 'Alacant', null, 'És el tema que el mateix manyacaes ens va recomanar per entrar a la seva música. Si t’interessa com hi sona la parla del sud valencià, segueix amb «mots perduts dels meus avantpassats».'],
  ['pode', 'Mallorca', null, 'Una manera d’arribar a la música de Pode a través d’un altre productor: la fitxa recull la versió de «Sortides i Arribades» que va remesclar BLACKTRACK.'],
  ['sr-a', 'Eivissa', portada.find(t=>t.key==='eivissa'), 'De Mallorca a Eivissa, torna a aparèixer Sr. À, ara en solitari. La seva fitxa també recull «Barbaritats», un altre punt d’entrada a l’obra que escriu entre Eivissa i Camarasa.'],
];
const guideRows = guidePicks.map(([id,region,track,note])=>{
  const f=fitxes[id], t=track || {song:f.song,name:f.name,listenUrl:f.listenUrl};
  return `<article class="fitxa-seo"><p class="eyebrow">${esc(region)}</p><h2>${esc(t.song)} · ${esc(t.name)}</h2><p>${esc(note)}</p><p class="main-play">${external('Escolta «'+t.song+'»',t.listenUrl)}</p><p><a href="${route(id)}">Fitxa de ${esc(f.name)} i crèdits</a></p></article>`;
}).join('\n');
save('rap-en-catala/index.html',layout({
  title:'Rap en català: sis temes per començar | Boomrap.cat',
  description:'Sis temes per descobrir el rap en català, de Lleida a Eivissa, passant pel Vallès, la Ribera Baixa, Alacant i Mallorca. Amb enllaços i crèdits.',
  href:'/rap-en-catala',json:crumbs('Rap en català: guia d’escolta','/rap-en-catala'),
  body:`<section class="intro"><p class="eyebrow">GUIA D’ESCOLTA DE BOOMRAP.CAT</p><h1>Rap en català: per on començar<span>?</span></h1><p>Sis temes per entrar-hi. Comença per Lleida si vols sentir tres veus sobre una mateixa base, o per «manyaco360» si vols anar directament a una veu d’Alacant.</p></section>
  <nav class="directory-nav" aria-label="Explora Boomrap.cat"><a href="/artistes">Directori d’artistes</a><a href="/mapa">Mapa del rap</a><a href="/#emissora">Emissora</a><a href="/agenda">Agenda</a></nav>
  ${guideRows}`
}));
const home = fs.readFileSync(path.join(root,'index.html'),'utf8');
const fallback = artists.map(([id,f])=>`<article><h3><a href="${route(id)}">${esc(f.name)}</a></h3><p>${esc(detail(f.place,f.work))}</p>${external('Escolta «'+f.song+'»',f.listenUrl)}</article>`).join('\n');
const marker = /(<div id="hero-cards" [^>]+>)[\s\S]*?(<\/div>\n <p id="catalog-empty")/;
if (!marker.test(home)) throw new Error('Falta el catàleg HTML inicial');
const mapFallback = linkList(places.map(([,city,people])=>`<strong>${esc(city.name)}</strong>: ${placeLinks(people).join(' · ')}`));
const agendaFallback = linkList(byDate.map(event=>`<time datetime="${esc(event.date)}">${esc(showDate(event))}</time> · <a href="/agenda#${esc(event.id)}">${esc(showTitle(event))}</a> · ${esc(cities[event.city].name)}`));
const trackFallback = linkList(destacats.map(t=>external(t.song+' · '+t.name,t.listenUrl)));
function setFallback(html,id,content) {
  const re=new RegExp('(<!--seo-'+id+':start-->)[\\s\\S]*?(<!--seo-'+id+':end-->)');
  if (!re.test(html)) throw new Error('Falta el bloc HTML inicial: '+id);
  return html.replace(re,(_,a,b)=>a+content+b);
}
let homeHtml=home.replace(marker,(_,a,b)=>a+'\n'+fallback+'\n'+b);
for (const [id,content] of [['map',mapFallback],['agenda',agendaFallback],['tracks',trackFallback]]) homeHtml=setFallback(homeHtml,id,content);
save('index.html',homeHtml);
const locations=['/','/artistes','/connexions','/mapa','/agenda','/rap-en-catala','/actualitat','/djs',...artists.map(([id])=>route(id))];
save('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+locations.map(url=>'  <url><loc>'+origin+url+'</loc></url>').join('\n')+'\n</urlset>\n');
