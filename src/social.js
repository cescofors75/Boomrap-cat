'use strict';

const votesUrl='https://boomrap-vots.cescofors75.chatgpt.site/api/vots';
const counts=new Map(), pendingVotes=new Set();
let savedVotes={};
try { savedVotes=JSON.parse(localStorage.getItem('boomrap.vots')||'{}') || {}; } catch {}
let changeVersion=0;

function paintVote(button) {
  const id=button.dataset.vote, active=savedVotes[id]===true;
  const total=counts.get(id);
  button.setAttribute('aria-pressed',String(active));
  button.disabled=pendingVotes.has(id);
  const title=active?'Retira el vot a ':'Vota per ';
  button.setAttribute('aria-label',title+fitxes[id].name+(total===undefined?'':' · '+total+(total===1?' vot':' vots')));
  button.textContent=(active?'Votat':'Vota')+(total===undefined?'':' · '+total);
}
function refreshVotes() {
  document.querySelectorAll('button[data-vote]').forEach(paintVote);
}
function actionFeedback(message, button) {
  const status=document.getElementById('action-feedback');
  status.textContent=message;
  let note=button?.closest('.artist-card')?.querySelector('.action-note');
  if (note) note.remove();
  if (button && message) {
    note=document.createElement('span'); note.className='action-note'; note.textContent=message;
    button.closest('.artist-card').append(note);
  }
}
async function loadTotals() {
  const version=changeVersion;
  try {
    const response=await fetch(votesUrl,{cache:'no-store'});
    if (!response.ok) return;
    const {vots}=await response.json();
    if (version!==changeVersion || !vots) return;
    for (const [id,n] of Object.entries(vots)) {
      if (Number.isSafeInteger(n) && n>=0) counts.set(id,n);
    }
    refreshVotes();
  } catch { /* The visitor can still retry a vote. */ }
}
async function vote(button) {
  const id=button.dataset.vote;
  if (pendingVotes.has(id)) return;
  let token;
  try {
    token=localStorage.getItem('boomrap.clau');
    if (!token) { token=crypto.randomUUID(); localStorage.setItem('boomrap.clau',token); }
  } catch { actionFeedback('Activa l’emmagatzematge del navegador per votar.',button); return; }
  const active=!savedVotes[id];
  pendingVotes.add(id); changeVersion++; refreshVotes();
  try {
    const response=await fetch(votesUrl,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({artista:id,actiu:active,clau:token})});
    if (!response.ok) throw Error();
    const result=await response.json();
    if (result.artista!==id || result.actiu!==active || !Number.isSafeInteger(result.total)) throw Error();
    counts.set(id,result.total);
    savedVotes=JSON.parse(localStorage.getItem('boomrap.vots')||'{}') || {};
    if (active) savedVotes[id]=true; else delete savedVotes[id];
    localStorage.setItem('boomrap.vots',JSON.stringify(savedVotes));
    actionFeedback(active?'Vot comptat.':'Vot retirat.',button);
  } catch { actionFeedback('No s’ha pogut confirmar el vot. Torna-ho a provar.',button); }
  finally { pendingVotes.delete(id); changeVersion++; refreshVotes(); }
}
async function share(button) {
  const id=button.dataset.share, artist=fitxes[id];
  const url=new URL('/artistes/'+encodeURIComponent(id),'https://boomrap-cat.vercel.app/');
  try {
    if (navigator.share) {
      await navigator.share({title:artist.name+' · Boomrap.cat',url:url.href});
      return;
    }
  } catch (error) { if (error.name==='AbortError') return; }
  try {
    await navigator.clipboard.writeText(url.href);
    actionFeedback('Enllaç copiat.',button);
  } catch {
    actionFeedback('Copia aquest enllaç per compartir la fitxa.',button);
    const input=document.createElement('input');
    input.type='url'; input.readOnly=true; input.value=url.href;
    input.setAttribute('aria-label','Enllaç a la fitxa de '+artist.name);
    button.closest('.artist-card').querySelector('.action-note').append(input);
    input.focus(); input.select();
  }
}
document.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if (button?.dataset.vote) vote(button);
  if (button?.dataset.share) share(button);
});
window.addEventListener('storage',e=>{
  if (e.key!=='boomrap.vots') return;
  try { savedVotes=JSON.parse(e.newValue||'{}') || {}; } catch { return; }
  changeVersion++; refreshVotes(); loadTotals();
});
loadTotals();
