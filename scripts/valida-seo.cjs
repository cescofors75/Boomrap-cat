'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..', 'src');
const read = file => fs.readFileSync(path.join(root,file),'utf8');

const sitemap = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]));
assert(sitemap.length > 3);
const origin = sitemap[0].origin;
assert.equal(origin,'https://boomrap.cat');
const routes = new Set(sitemap.map(url=>url.pathname));
assert.equal(routes.size,sitemap.length);
for (const route of ['/','/artistes','/mapa','/agenda','/rap-en-catala','/connexions','/actualitat','/djs']) assert(routes.has(route), route);
assert(!routes.has('/cinta/01'));
assert(read('robots.txt').includes('Sitemap: '+origin+'/sitemap.xml'));
const titles = new Set(), descriptions = new Set();
for (const url of sitemap) {
  assert.equal(url.origin,origin);
  assert.equal(url.protocol,'https:');
  const page = read(path.join(url.pathname,'index.html'));
  const [,title] = page.match(/<title>([^<]+)<\/title>/i) || [];
  const [,description] = page.match(/<meta name="description" content="([^"]+)"/i) || [];
  assert(title && description && !titles.has(title) && !descriptions.has(description), url.href);
  titles.add(title); descriptions.add(description);
  assert.equal((page.match(/<h1(?:\s|>)/gi)||[]).length,1,url.href);
  assert(page.includes('<link rel="canonical" href="'+url.href+'">'),url.href);
  assert(!page.match(/<meta name="robots"[^>]+noindex/i),url.href);
  for (const [,json] of page.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)) JSON.parse(json);
  for (const [,href] of page.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"[^>]*>/g)) {
    const target=new URL(href.replaceAll('&amp;','&'),origin);
    assert(routes.has(target.pathname) || fs.existsSync(path.join(root,target.pathname)), url.pathname+' → '+target.pathname);
  }
}
assert.match(read('cinta/01/index.html'), /<meta name="robots"[^>]+noindex/i);

const html=read('index.html');
assert.match(html, /<nav class="station-nav"[^>]*>[^\n]*<a href="\/actualitat">Actualitat<\/a>/);
const featured=html.match(/<\/header>\s*<main id="contingut"[^>]*>\s*(<section class="actualitat-destacada nord-intro"[\s\S]*?<\/section>)/)?.[1];
assert(featured,'Actualitat is the first section below the existing header and player');
assert.match(featured, /Actualitat[\s\S]*Novetats del fanzín · 17 entrades/);
assert.match(featured, /href="\/actualitat#noves-fitxes"/);
assert.match(featured, /Del Nord al Sud, <span>un mateix ritme\.<\/span>/);
assert.match(featured, /href="\/actualitat#nord-sud"/);
assert.match(featured, /href="#contacte"/);
assert.doesNotMatch(featured, /<(?:iframe|img|video|audio|script)\b/i);
const news=read('actualitat/index.html');
const nord=news.match(/<article class="nord-feature" id="nord-sud"[\s\S]*?<\/article>/)?.[0];
assert(nord);
assert.match(nord,/Del Nord al Sud, <span>un mateix ritme\.<\/span>/);
assert.match(nord,/no hi ha cap trobada programada/);
assert.match(nord,/href="\/#contacte"/);
assert.match(nord,/href="\/mapa"/);
const updates = [...news.matchAll(/<article class="card news-card incorporation" id="fitxa-([a-z0-9-]+)">([\s\S]*?)<\/article>/g)];
assert.deepEqual(updates.map(x=>x[1]),['llengua-morta','fuerads','neesound','bader','skratch-comando','dj-can','white-t','vanks','faggot-hunters','ladela','poggioli','ghetto-studio','amitapis','bibi085','jaime-reas','es-pera','manyacaes']);
for (const [,id,card] of updates) {
  assert(card.includes('href="/artistes/'+id+'"'));
  if (id==='bader') assert.doesNotMatch(card,/href="\/#mapa-/);
  else assert.match(card,/href="\/#mapa-/);
  const photo=card.match(/<img src="([^"]+)"/)[1];
  assert(fs.existsSync(path.join(root,photo)));
}
for (const id of ['faggot-hunters','ghetto-studio']) {
  assert.match(updates.find(row=>row[1]===id)[2],/Arxiu històric/);
}
assert.match(news, /<article class="card news-card" id="sr-a-mecagondeu">/);
assert.match(news, /href="https:\/\/youtu\.be\/IEjC8f5mtFE"/);
assert.doesNotMatch(news, /<iframe\b|(?:src|srcset)="https?:\/\//i);
assert.match(html,/<!--seo-map:start-->[\s\S]+?<a href="\/artistes\/es-pera">/);
assert.match(html,/<!--seo-agenda:start-->[\s\S]+?<time datetime=/);
const fallbackTracks=html.match(/<!--seo-tracks:start-->([\s\S]+?)<!--seo-tracks:end-->/)[1];
for(const title of ['PUM PUM','ANTIPERICO','Senya','NO EM PODEN']) assert(fallbackTracks.includes(title));
assert(!fallbackTracks.includes('Macarrisme català'));

const elements = new Map(), documentListeners = {};
function element(tag) {
  return {tag, id:tag, textContent:'', value:'', attributes:{}, children:[], hidden:false,
    parentElement:null, style:{}, dataset:{}, classList:{contains:()=>false,add(){},remove(){}},
    firstElementChild:{}, lastElementChild:{},
    append(...nodes){this.children.push(...nodes)}, add(node){this.children.push(node)},
    replaceChildren(...nodes){this.children=nodes},
    setAttribute(k,v){this.attributes[k]=v}, hasAttribute(k){return Object.hasOwn(this.attributes,k)},
    handlers:{}, addEventListener(n,f){(this.handlers[n]??=[]).push(f)}, focus(){}, scrollIntoView(){}, insertAdjacentHTML(_where, markup){this.innerHTML+=markup}};
}
function get(id) { if(!elements.has(id))elements.set(id,element(id));return elements.get(id); }
get('player').hidden=true;
get('talls').children.push('fallback');
const context=vm.createContext({
  document:{dispatchEvent(){},getElementById:get,createElement:element,querySelectorAll:()=>[],body:element('body'),
    addEventListener(name,fn){(documentListeners[name]??=[]).push(fn)}},
  window:{addEventListener(){}}, location:{hash:'#es-pera'}, paintVote(){}, URL, URLSearchParams,
  Event:function(type){this.type=type},
  Option:function(label,value){Object.assign(this,{label,value})}
});
for (const file of ['rimes','retrats','app','dial']) vm.runInContext(read(file+'.js'),context,{filename:file});
assert.equal(get('hero-cards').children.length,[...routes].filter(route=>route.startsWith('/artistes/')).length);
assert.equal(get('nom-fitxa').textContent,'ES-PERA');
assert(!get('profile-photo').hidden);
assert(get('hero-cards').children.some(card=>card.children[0].children[0].children.some(img=>img.attributes.src?.includes('aina-koda'))));
assert.equal(get('talls').children.length,4,'The dial replaces, not duplicates, static track links');
assert.deepEqual(get('talls').children.map(card=>card.children[1].textContent),['PUM PUM','ANTIPERICO','Senya','NO EM PODEN']);
assert.deepEqual(get('station-pick').children.slice(0,4).map(o=>o.value),['amitapis','bibi085','jaime-reas','poggioli']);
assert.equal(get('station-pick').children.filter(o=>/PUM PUM/.test(o.label)).length,1);
assert(get('station-pick').children.some(o=>/Macarrisme català/.test(o.label)));
assert(get('station-pick').children.some(o=>/Pilota i Galets/.test(o.label)));
assert(get('station-pick').children.some(o=>/E.I.V.I.S.S.A/.test(o.label)));
for(const card of get('talls').children) assert(fs.existsSync(path.join(root,card.children[0].children[0].attributes.src)));
const click = button => { for (const fn of documentListeners.click) fn({target:{closest:s=>s==='button'?button:null}}); };
assert(get('player').hidden);
assert.equal(get('frame').children.length,0);
click(get('dial-play'));
assert(!get('player').hidden);
assert.match(get('frame').children[0].src,/open\.spotify\.com\/embed\/track\/7GijGAwF73vjk3tFUftHpL/);
const oldLleida=get('station-pick').children.find(o=>/— Lleida$/.test(o.label));
assert(oldLleida,'Lleida remains available in the dial');
get('station-pick').value=oldLleida.value;
for (const fn of get('station-pick').handlers.change) fn();
assert(get('player').hidden);
click(get('station-play'));
assert.match(get('frame').children[0].src,/youtube-nocookie\.com\/embed\/6bn6GD-duug/);
assert.match(get('frame').children[0].src,/autoplay=1/);
const spotify = get('station-pick').children.find(opt=>/PUM PUM/.test(opt.label));
assert(spotify);
get('station-pick').value=spotify.value;
for (const fn of get('station-pick').handlers.change) fn();
assert(get('player').hidden,'Changing the selection does not load an embed');
assert.equal(get('frame').children.length,0);
assert.match(get('station-play').textContent,/Spotify/);
click(get('station-play'));
assert.match(get('frame').children[0].src,/open\.spotify\.com\/embed\/track\/7GijGAwF73vjk3tFUftHpL/);
click(get('station-play'));
assert(get('player').hidden);
assert.equal(get('frame').children.length,0);
context.location.hash='#mapa-el-raval';
vm.runInContext(read('radar.js'),context,{filename:'radar'});
assert.match(get('scene-map').innerHTML,/data-city="el-raval" aria-pressed="true"/);
assert.match(get('scene-map').innerHTML,/data-person="es-pera">ES-PERA/);
assert.match(get('radar-content').innerHTML,/Hores locals/);
context.location.hash='#mapa-sant-andreu';
vm.runInContext(read('radar.js'),context,{filename:'radar-sant-andreu'});
assert.match(get('scene-map').innerHTML,/data-city="sant-andreu" aria-pressed="true"/);
assert.match(get('scene-map').innerHTML,/data-person="amitapis">AMITAPIS/);
assert(vm.runInContext("profile('amitapis', false)",context));
assert.equal(get('nom-fitxa').textContent,'AMITAPIS');
assert.equal(get('obra-fitxa').textContent,'PUM PUM');
assert(!get('profile-photo').hidden);
assert.match(read('artistes/amitapis/index.html'), /src="\/assets\/retrats\/amitapis\.webp"/);
assert.deepEqual(get('lloc-fitxa').children.map(link=>link.attributes.href),['#mapa-sant-andreu']);
assert.match(read('artistes/amitapis/index.html'),/https:\/\/open\.spotify\.com\/track\/7GijGAwF73vjk3tFUftHpL/);
const archive = get('station-pick').children.find(opt=>/Ghetto Studio/.test(opt.label));
assert(archive);
const externalOpens=[];
context.window.open=(...args)=>externalOpens.push(args);
get('station-pick').value=archive.value;
for (const fn of get('station-pick').handlers.change) fn();
assert.equal(externalOpens.length,0);
assert(get('player').hidden);
click(get('station-play'));
assert.equal(externalOpens.length,1);
assert.equal(externalOpens[0][0],'https://www.enderrock.cat/sona9/grup2017/67/ghetto/studio');
assert.equal(externalOpens[0][2],'noopener,noreferrer');
assert(get('player').hidden);
assert.equal(get('frame').children.length,0);
context.location.hash='#mapa-banyuls-de-la-marenda';
vm.runInContext(read('radar.js'),context,{filename:'radar-banyuls'});
assert.match(get('scene-map').innerHTML,/data-city="banyuls-de-la-marenda" aria-pressed="true"/);
assert.match(get('scene-map').innerHTML,/data-person="ghetto-studio">Ghetto Studio/);
assert.match(get('scene-map').innerHTML,/ja no està en actiu/);
assert.match(read('artistes/ghetto-studio/index.html'),/Fitxa històrica, no formació en actiu/);
// neesound: artist-confirmed locality, both tracks and explicit non-boom-bap positioning.
const neesound=read('artistes/neesound/index.html');
assert.match(neesound,/Bellcaire d’Empordà/);
assert.match(neesound,/més enllà del boom bap clàssic/);
assert.match(neesound,/neesound-poble\.jpg/);
assert.match(read('mapa/index.html'),/\/artistes\/neesound/);
assert(vm.runInContext("profile('neesound', false)",context));
assert.deepEqual(get('lloc-fitxa').children.map(link=>link.attributes.href),['#mapa-bellcaire-d-emporda']);
for (const [key,title,video] of [['neesound','POBLE','hwnlFCDMjKI'],['neesound-soja','Soja','71_huqHVApc']]) {
  const url='https://www.youtube.com/watch?v='+video;
  assert(neesound.includes('href="'+url+'">Escolta «'+title+'»'));
  assert(get('station-pick').children.some(o=>o.value===key && o.label==='neesound — '+title));
  get('station-pick').value=key;
  for (const fn of get('station-pick').handlers.change) fn();
  assert.match(get('station-play').textContent,/YouTube/);
  click(get('station-play'));
  assert(!get('player').hidden);
  assert(get('frame').children[0].src.startsWith('https://www.youtube-nocookie.com/embed/'+video+'?'));
  assert.equal(get('watch').href,url);
}
context.location.hash='#mapa-bellcaire-d-emporda';
vm.runInContext(read('radar.js'),context,{filename:'radar-bellcaire'});
assert.match(get('scene-map').innerHTML,/data-city="bellcaire-d-emporda" aria-pressed="true"/);
assert.match(get('scene-map').innerHTML,/data-person="neesound">neesound/);
// FueraD$: direct artist recommendation, correct featured song and hometown.
const fuerads = read('artistes/fuerads/index.html');
assert.match(fuerads,/Olot \(Garrotxa\) · resident a Barcelona/);
assert.match(fuerads,/fuerads-passeig-maritim\.jpg/);
assert.match(fuerads,/Ni una engruna/);
assert(fuerads.includes('href="https://open.spotify.com/track/0VaaeLaFzynmaIB51jtzXV"'));
assert(fuerads.includes('href="/artistes/vinnie-kairos"'));
assert(vm.runInContext("profile('fuerads', false)",context));
assert.deepEqual(get('lloc-fitxa').children.map(link=>link.attributes.href),['#mapa-olot']);
assert(get('station-pick').children.some(o=>o.value==='fuerads' && o.label==='FueraD$ · Vinnie Kairos — Ni una engruna'));
get('station-pick').value='fuerads';
for (const fn of get('station-pick').handlers.change) fn();
click(get('station-play'));
assert.equal(get('frame').children[0].src,'https://open.spotify.com/embed/track/0VaaeLaFzynmaIB51jtzXV');
context.location.hash='#mapa-olot';
vm.runInContext(read('radar.js'),context,{filename:'radar-olot'});
assert.match(get('scene-map').innerHTML,/data-city="olot" aria-pressed="true"/);
assert.match(get('scene-map').innerHTML,/data-person="fuerads">FueraD\$/);
// Bader publishes without a location until the artist confirms one.
const bader=read('artistes/bader/index.html');
assert.match(bader,/bader-moises\.jpg/);
assert(bader.includes('https://www.tiktok.com/@bader_vm'));
assert.doesNotMatch(bader,/null|undefined|#mapa-/);
assert(!read('mapa/index.html').includes('/artistes/bader'));
assert(vm.runInContext("profile('bader', false)",context));
assert.equal(get('rol-fitxa').textContent,'Rap en català');
assert.equal(get('lloc-fitxa').children.length,0);
assert(get('lloc-fitxa').hidden);
for (const [key,title,album] of [['bader','Moisès','B0HW8SD4BK'],['bader-firecracker','FIRECRACKER','B0HSM7NFX7']]) {
  const url='https://music.amazon.es/albums/'+album;
  assert(bader.includes('href="'+url+'">Escolta «'+title+'»'));
  assert(get('station-pick').children.some(o=>o.value===key && o.label==='Bader — '+title));
  get('station-pick').value=key;
  for (const fn of get('station-pick').handlers.change) fn();
  assert.match(get('station-play').textContent,/Amazon Music/);
  click(get('station-play'));
  assert.equal(externalOpens.at(-1)[0],url);
}
assert(vm.runInContext("profile('amitapis', false)",context));
assert(!get('lloc-fitxa').hidden);
// White T: official track, supplied portrait, city pin and dial.
assert.match(read('artistes/white-t/index.html'),/white-t\.webp/);
assert.match(read('artistes/white-t/index.html'),/Flow 1900/);
assert.match(read('mapa/index.html'),/Sant Celoni[\s\S]*?href="\/artistes\/white-t"/);
assert(get('station-pick').children.some(o=>o.value==='white-t'));
context.location.hash='#mapa-sant-celoni';
vm.runInContext(read('radar.js'),context,{filename:'radar-sant-celoni'});
assert.match(get('scene-map').innerHTML,/data-city="sant-celoni" aria-pressed="true"/);
assert.match(get('scene-map').innerHTML,/data-person="white-t">White T/);
assert(vm.runInContext("profile('white-t', false)",context));
assert.equal(get('nom-fitxa').textContent,'White T');
assert(!get('profile-photo').hidden);
// First dedicated DJ / turntablism profile, while preserving the general catalogue and map.
assert.match(html,/href="\/djs">DJs<\/a>/);
const djs=read('djs/index.html');
assert.match(djs,/Als plats/);
assert.match(djs,/href="\/artistes\/dj-can"/);
assert.match(djs,/dj-can\.webp/);
assert.match(djs,/Mataró \(Maresme\)/);
assert.match(read('artistes/dj-can/index.html'),/Molts Motius/);
assert.match(read('artistes/dj-can/index.html'),/href="\/djs">DJ \/ Turntablism/);
assert.match(read('mapa/index.html'),/Mataró[\s\S]*?href="\/artistes\/dj-can"/);
assert(get('station-pick').children.some(o=>o.value==='dj-can'));
context.location.hash='#mapa-mataro-maresme';
vm.runInContext(read('radar.js'),context,{filename:'radar-dj-can'});
assert.match(get('scene-map').innerHTML,/data-person="dj-can">DJ Can/);
assert(vm.runInContext("profile('dj-can', false)",context));
assert.equal(get('nom-fitxa').textContent,'DJ Can');
assert(!get('profile-photo').hidden);
// All five editorial Lloret profiles and their actual map links.
context.location.hash='#mapa-lloret-de-mar';
vm.runInContext(read('radar.js'),context,{filename:'radar-lloret'});
for(const id of ['dj-tillo','none','dj-marc','skratch-comando','tito-juanpe']){
  assert(djs.includes('href="/artistes/'+id+'"'));
  assert(djs.includes('/assets/retrats/'+id+'-retrat.webp'));
  assert(read('artistes/'+id+'/index.html').includes('/assets/retrats/'+id+'-retrat.webp'));
  assert(get('scene-map').innerHTML.includes('data-person="'+id+'"'));
  assert(routes.has('/artistes/'+id));
  assert(vm.runInContext("profile('"+id+"', false)",context));
  assert(!get('profile-photo').hidden);
}
assert.match(djs,/6 fitxes/);
assert.match(djs,/portablism/);
// New Vanks profile and distinct Mataró route; retain legacy map alias.
assert.match(read('artistes/vanks/index.html'),/vanks\.webp/);
assert.match(read('artistes/vanks/index.html'),/mQXGaPzKIt0/);
assert.match(read('artistes/vanks/index.html'),/Vanks i bby bdass/);
assert.match(news,/senzill amb bby bdass/);
assert.match(read('artistes/vanks/index.html'),/FRPHJsHwnyY&amp;t=518s/);
assert.match(read('mapa/index.html'),/Mataró[\s\S]*?href="\/artistes\/vanks"/);
assert(get('station-pick').children.some(o=>o.value==='vanks'));
assert(get('station-pick').children.some(o=>o.value==='vanks-disc'));
context.location.hash='#mapa-mataro-maresme';
vm.runInContext(read('radar.js'),context,{filename:'radar-mataro'});
assert.match(get('scene-map').innerHTML,/data-city="mataro-maresme" aria-pressed="true"/);
assert.match(get('scene-map').innerHTML,/data-person="vanks">Vanks/);
assert(vm.runInContext("profile('vanks', false)",context));
assert.equal(get('nom-fitxa').textContent,'Vanks');
assert(!get('profile-photo').hidden);
context.location.hash='#mapa-mataro';
vm.runInContext(read('radar.js'),context,{filename:'radar-mataro-legacy'});
assert.match(get('scene-map').innerHTML,/data-city="el-pont-de-suert" aria-pressed="true"/);
// New artist, selected tracks and shared event dataset.
assert.match(read('artistes/ladela/index.html'),/ladela\.webp/);
assert.match(read('artistes/ladela/index.html'),/KONOR_PIKS/);
assert.match(read('artistes/ladela/index.html'),/Goita quin goig \(remix\)/);
assert.match(read('mapa/index.html'),/Sants[\s\S]*?href="\/artistes\/ladela"/);
assert(get('station-pick').children.some(o=>o.value==='ladela'));
assert(get('station-pick').children.some(o=>o.value==='ladela-remix'));
context.location.hash='#mapa-sants';
vm.runInContext(read('radar.js'),context,{filename:'radar-sants'});
assert.match(get('scene-map').innerHTML,/data-city="sants" aria-pressed="true"/);
assert.match(get('scene-map').innerHTML,/data-person="ladela">LADELA/);
assert(vm.runInContext("profile('ladela', false)",context));
assert.equal(get('nom-fitxa').textContent,'LADELA');
assert(!get('profile-photo').hidden);
assert.match(read('artistes/ladela/index.html'),/href="\/artistes\/faggot-hunters"/);
assert.match(read('artistes/faggot-hunters/index.html'),/Fitxa històrica, no formació en actiu/);
assert.match(read('artistes/faggot-hunters/index.html'),/href="\/artistes\/ladela"/);
assert.match(read('artistes/faggot-hunters/index.html'),/faggot-hunters\.webp/);
assert.match(read('artistes/faggot-hunters/index.html'),/ZmJxvPrPsdE/);
assert.match(get('scene-map').innerHTML,/data-person="faggot-hunters">Faggot Hunters/);
assert(get('station-pick').children.some(o=>o.value==='faggot-hunters'));
assert(vm.runInContext("profile('faggot-hunters', false)",context));
assert.equal(get('nom-fitxa').textContent,'Faggot Hunters');
assert(!get('profile-photo').hidden);
assert.match(read('artistes/poggioli/index.html'),/poggioli\.webp/);
assert.match(read('artistes/poggioli/index.html'),/NO EM PODEN/);
assert.match(read('artistes/poggioli/index.html'),/DEIXARÉ DE PENSAR EN TU \(amb Rodi Li!\)/);
assert.match(read('mapa/index.html'),/Sant Esteve de Palautordera[\s\S]*?href="\/artistes\/poggioli"/);
assert.match(read('agenda/index.html'),/id="poggioli-laut"[\s\S]*?2027-01-28T21:00/);
assert.match(read('agenda/index.html'),/href="\/#agenda-mapa"/);
const eventData=require('../src/radar.js');
const event=eventData.events.find(e=>e.id==='poggioli-laut');
assert.equal(event.city,'barcelona');
assert.equal(eventData.events.filter(e=>e.id==='poggioli-laut').length,1);
assert.equal(eventData.cities['sant-esteve-de-palautordera'].lat,41.7040768);
assert(get('station-pick').children.some(opt=>/Poggioli — NO EM PODEN/.test(opt.label)));
assert(get('station-pick').children.some(opt=>/Poggioli — DEIXARÉ DE PENSAR EN TU/.test(opt.label)));
// Render map route, then drag the range to January 2027 and filter to Barcelona.
const agendaMock=get('radar-content');
agendaMock.querySelector=selector=>get(selector);
get('bolo-map-content').querySelector=selector=>get(selector);
documentListeners.click=[];
documentListeners.input=[];
context.location.hash='#agenda-mapa';
vm.runInContext(read('radar.js'),context,{filename:'radar-agenda-map'});
assert.match(agendaMock.innerHTML,/id="bolo-month" type="range"/);
assert.match(agendaMock.innerHTML,/data-bolo-month="-1"/);
const currentMonth = new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit'}).format(new Date());
const monthNumber = value=>Number(value.slice(0,4))*12+Number(value.slice(5,7))-1;
const firstMonth = Math.min(monthNumber(currentMonth),...eventData.events.map(e=>monthNumber(e.date)));
get('bolo-month').value=String(monthNumber('2027-01')-firstMonth);
for(const fn of documentListeners.input) fn({target:get('bolo-month')});
assert.match(get('bolo-month-label').textContent,/gener.*2027/);
assert.match(get('bolo-map-content').innerHTML,/data-bolo-city="barcelona"/);
assert.match(get('bolo-map-content').innerHTML,/data-bolo-city="valencia"/);
assert.match(get('bolo-map-content').innerHTML,/Poggioli/);
assert.match(get('bolo-map-content').innerHTML,/Jaime Reas/);
const filter=element('button');
filter.dataset={boloCity:'barcelona'};
for (const fn of documentListeners.click) fn({target:{closest:()=>filter}});
assert.match(get('bolo-map-content').innerHTML,/Poggioli/);
assert.doesNotMatch(get('bolo-map-content').innerHTML,/Jaime Reas/);
for (const fn of documentListeners.click) fn({target:{closest:()=>filter}});
assert.match(get('bolo-map-content').innerHTML,/Jaime Reas/);
get('bolo-month').value=String(monthNumber('2027-02')-firstMonth);
for(const fn of documentListeners.input) fn({target:get('bolo-month')});
assert.match(get('bolo-map-content').innerHTML,/Chypers/);
assert.doesNotMatch(get('bolo-map-content').innerHTML,/Poggioli/);
// White T: artist-confirmed March show, no invented time, lineup or ticket link.
const whiteShow=eventData.events.find(e=>e.id==='white-t-poppcc');
assert(whiteShow);
assert.equal(whiteShow.date,'2027-03-19');
assert.equal(whiteShow.venue,'Sala Upload');
assert.equal(whiteShow.city,'barcelona');
assert(!whiteShow.time);
assert.equal(eventData.events.filter(e=>e.id==='white-t-poppcc').length,1);
assert.match(read('agenda/index.html'), /id="white-t-poppcc"[\s\S]*?<time datetime="2027-03-19">19 de març del 2027<\/time>/);
assert.match(html, /href="\/agenda#white-t-poppcc"/);
get('bolo-month').value=String(monthNumber('2027-03')-firstMonth);
for(const fn of documentListeners.input) fn({target:get('bolo-month')});
assert.match(get('bolo-map-content').innerHTML,/data-bolo-city="barcelona"/);
assert.match(get('bolo-map-content').innerHTML,/data-bolo-city="bocairent"/);
assert.match(get('bolo-map-content').innerHTML,/White T · POPPCC/);
assert.match(get('bolo-map-content').innerHTML,/Hora, cartell complet i entrades pendents/);
assert.match(get('bolo-map-content').innerHTML,/Jaime Reas/);
for (const fn of documentListeners.click) fn({target:{closest:()=>filter}});
assert.match(get('bolo-map-content').innerHTML,/White T · POPPCC/);
assert.doesNotMatch(get('bolo-map-content').innerHTML,/Jaime Reas/);
// Direct artist response: verified song, promotional photo, municipality and festival dates.
const lm=read('artistes/llengua-morta/index.html');
assert.match(lm,/llengua-morta\.webp/);
assert.match(lm,/Fotografia facilitada pel grup/);
assert(lm.includes('https://open.spotify.com/track/6qEN9eyKOGs9fGbYiO8tFb'));
assert(get('station-pick').children.some(o=>o.value==='llengua-morta'));
assert(vm.runInContext("profile('llengua-morta', false)",context));
assert.deepEqual(get('lloc-fitxa').children.map(link=>link.attributes.href),['#mapa-espluga-de-francoli']);
const camon=eventData.events.find(e=>e.id==='llengua-morta-camon');
assert.equal(camon.date,'2027-04-02');
assert.equal(camon.dateEnd,'2027-04-03');
assert(!camon.time);
const tingladu=eventData.events.find(e=>e.id==='llengua-morta-tingladu');
assert.equal(tingladu.date,'2027-07-23');
assert(!tingladu.time);
get('bolo-month').value=String(monthNumber('2027-04')-firstMonth);
for(const fn of documentListeners.input) fn({target:get('bolo-month')});
assert.match(get('bolo-map-content').innerHTML,/data-bolo-city="espluga-de-francoli"/);
assert.match(get('bolo-map-content').innerHTML,/2–3/);
get('bolo-month').value=String(monthNumber('2027-07')-firstMonth);
for(const fn of documentListeners.input) fn({target:get('bolo-month')});
assert.match(get('bolo-map-content').innerHTML,/data-bolo-city="vilanova-i-la-geltru"/);
assert.match(get('bolo-map-content').innerHTML,/Llengua Morta · El Tingladu/);
for (const route of [...routes].filter(route=>route.startsWith('/artistes/'))) {
  const page = read(route.slice(1)+'/index.html');
  const img = page.match(/<figure[^>]*><img src="(\/assets\/retrats\/[\w.-]+)"/);
  assert(img,'Portrait missing on '+route);
  assert(fs.existsSync(path.join(root,img[1].slice(1))),'Portrait asset missing on '+route);
}
console.log(sitemap.length+' URLs, metadata and local map/catalog/dial interactions verified.');
