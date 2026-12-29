'use strict';

const get = id=>document.getElementById(id);
const panel = get('fitxa');
let lastCredit;
function el(tag, label, props={}) {
  const node=document.createElement(tag);
  node.textContent=label;
  for (const [k,v] of Object.entries(props)) node.setAttribute(k,v);
  return node;
}
function external(label, href) {
  return el('a',label,{href,target:'_blank',rel:'noopener'});
}
const catalog = Object.keys(fitxes).sort((a,b)=>fitxes[a].name.localeCompare(fitxes[b].name,'ca'));
const searchInput = get('catalog-search');
function searchText(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('ca').trim();
}
function renderCatalog() {
  const words = searchText(searchInput.value).split(/\s+/).filter(Boolean);
  const hits = catalog.filter(id=>{
    const f=fitxes[id];
    const fields=[...portada.filter(t=>t.artists.includes(id)).flatMap(t=>[t.key,t.song]),f.name,f.role,f.place,f.work,f.song,f.lyric?.excerpt,f.lyric?.ca,f.lyric?.song];
    const searchable=searchText(fields.filter(Boolean).join(' '));
    return words.every(word=>searchable.includes(word));
  });
  get('hero-cards').replaceChildren(...hits.map(artistCard));
  get('catalog-count').textContent=hits.length+(hits.length===1?' fitxa':' fitxes')+' · A–Z';
  get('catalog-empty').hidden=hits.length>0;
}
function showRhyme(f) {
  const box=get('rima-fitxa'), lyric=f.lyric;
  box.replaceChildren();
  box.hidden=!lyric?.excerpt;
  if (box.hidden) return;
  const pair=lyric.kind==='Parella rimada';
  const prefix=pair?'Parella rimada':(f.song===lyric.song?'Delicte líric':'Rima d’arxiu');
  box.append(el('h4',lyric.song ? prefix+' · '+lyric.song : 'Rima facilitada pel grup'),
    el('blockquote',pair?lyric.excerpt:'«'+lyric.excerpt+'»'));
  if (lyric.ca) {
    const original=el('details','');
    original.append(el('summary','Traducció al català de Boomrap.cat'),el('p',lyric.ca,{lang:'ca'}));
    box.append(original);
  }
  if (lyric.sourceUrl) box.append(external('Font de la rima',lyric.sourceUrl));
}
searchInput.addEventListener('input',renderCatalog);
get('reset-search').addEventListener('click',()=>{
  searchInput.value='';renderCatalog();searchInput.focus();
});
renderCatalog();
get('member-cards').replaceChildren(...hereusMembers.map(artistCard));

function profile(id, focus=true) {
  if (!Object.hasOwn(fitxes,id)) return false;
  const f=fitxes[id];
  showPortrait(id);
  showRhyme(f);
  get('band-members').hidden=id!=='hereus';
  get('nom-fitxa').textContent=f.name;
  get('rol-fitxa').textContent=[f.role,f.place].filter(Boolean).join(' · ');
  get('obra-fitxa').textContent=f.work;
  get('bio-fitxa').textContent=f.why;
  const place=get('lloc-fitxa');
  place.hidden=!f.map;
  place.replaceChildren(
    ...(f.map ? [el('a','Al mapa · '+f.place,{href:'#mapa-'+f.map})] : []),
    ...(f.locationSource ? [external('Font del vincle territorial',f.locationSource)] : [])
  );
  const relatives=id==='hereus'?[]:(f.credits||[]);
  get('relacions').replaceChildren(...relatives.map(k=>el('a',fitxes[k].name,{href:'#'+k,'data-person':k})));
  const listen=el('button','Escolta «'+(f.song)+'»',{type:'button',class:'button cream','data-track':id});
  const otherSongs=[...portada.filter(t=>t.artists.includes(id)),...(f.extraTracks || [])].map(tema=>el('button','Escolta «'+tema.song+'»',{type:'button',class:'button cream','data-track':tema.key}));
  get('links-fitxa').replaceChildren(listen,...otherSongs,...(f.styleSource ? [external('Font del criteri musical',f.styleSource)] : []),
    ...(f.links||[]).map(([label,href])=>external(label,href)));
  for (const link of document.querySelectorAll('.artist-link')) {
    if (link.dataset.person===id) link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  }
  panel.hidden=false;
  document.dispatchEvent(new Event('boomrap:profile'));
  if (focus) get('nom-fitxa').focus({preventScroll:true});
  panel.scrollIntoView({block:'start'});
  return true;
}
function route() {
  if (!profile(location.hash.slice(1))) {
    panel.hidden=true;
    document.querySelectorAll('[data-person][aria-current]').forEach(x=>x.removeAttribute('aria-current'));
  }
}
document.addEventListener('click', event=>{
  const credit=event.target.closest('a[data-person]');
  if(credit&&event.button===0&&!event.altKey&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey){
    event.preventDefault();
    if(!panel.contains(credit)) lastCredit=credit;
    const person=credit.dataset.person;
    if(location.hash!=='#'+person) history.pushState(null,'','#'+person);
    profile(person);
  }
});
get('tanca-fitxa').addEventListener('click',()=>{
  history.replaceState(null,'','#buscats');
  route();
  (lastCredit?.isConnected ? lastCredit : document.querySelector('#hero-cards a') || searchInput).focus();
});
window.addEventListener('hashchange',route);
if (location.hash) route();

get('invsearch').addEventListener('input',e=>{
  let count=0;
  const clean=s=>searchText(s).replace(/[^a-z0-9]/g,'');
  for(const row of get('invlist').children){
    row.hidden=!clean(row.textContent).includes(clean(e.target.value));
    if(!row.hidden)count++;
  }
  get('invcount').textContent=count+(count===1?' nom':' noms');
});
