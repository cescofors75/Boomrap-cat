'use strict';
const sides = {
  A: [
    {type:'Falca', title:'Ràdio Boomrap.cat', src:'/assets/falca-boomrap-paisos-catalans.mp3'},
    {type:'Instrumental de prova', title:'Agulla vermella', src:'/cinta/01/agulla.mp3'}
  ],
  B: [
    {type:'Mostra de butlletí', title:'El micro obert', src:'/cinta/01/butlleti.mp3'},
    {type:'Instrumental de prova', title:'Pols de cinta', src:'/cinta/01/pols.mp3'}
  ]
};
const $ = id => document.getElementById(id);
const audio = $('audio'), deck = document.querySelector('.deck'), media = navigator.mediaSession;
const sideKeys = [...document.querySelectorAll('[data-side]')];
const meter = [...document.querySelectorAll('.meter i')];
let side = 'A', index = 0, wantsPlay = false, request = 0;
const time = sec => {
  const n = Math.floor(Number.isFinite(sec) ? sec : 0);
  return [Math.floor(n/60),n%60].map(x=>String(x).padStart(2,'0')).join(':');
};
function status(s){$('status').textContent=s;}
function transport(on){
  deck.classList.toggle('is-playing', on);
  $('play').setAttribute('aria-label',on?'Pausa':'Reprodueix');
  $('play-icon').textContent=on?'Ⅱ':'▶';
  $('play-label').textContent=on?'PAUSA':'PLAY';
  if(media) media.playbackState=on?'playing':'paused';
  if(!on) meter.forEach(x=>x.classList.remove('hot'));
}
function progress(){
  $('counter').textContent=time(audio.currentTime);
  $('progress').value=audio.duration>0 && Number.isFinite(audio.duration) ? audio.currentTime/audio.duration : 0;
  if(!audio.paused && deck.classList.contains('is-playing')){
    const count=7+Math.floor((1+Math.sin(audio.currentTime*13))*2.5);
    meter.forEach((v,i)=>v.classList.toggle('hot',i<count));
  }
}
function select(i){
  ++request;
  index=(i+sides[side].length)%sides[side].length;
  const item=sides[side][index];
  $('category').textContent='CARA '+side+' · '+item.type.toUpperCase();
  $('title').textContent=item.title;
  $('tape-side').textContent=side;
  for(const key of sideKeys) key.setAttribute('aria-pressed',String(key.dataset.side===side));
  audio.src=item.src;
  if(media && typeof MediaMetadata!=='undefined') media.metadata=new MediaMetadata({title:item.title,artist:'Ràdio Boomrap.cat',album:'Cinta 01 · Cara '+side});
  progress();
}
async function start(){
  const id=++request;
  wantsPlay=true;
  status('Carregant l’àudio…');
  try {
    await audio.play();
  } catch(e) {
    if(id!==request) return;
    wantsPlay=false;
    transport(false);
    status(e.name==='NotAllowedError'?'Prem PLAY per engegar la cinta.':'No s’ha pogut obrir el tall. Torna a prémer PLAY o prova FF.');
  }
}
function halt(rewind=false){
  ++request; wantsPlay=false;
  audio.pause();
  if(rewind) audio.currentTime=0;
  transport(false); progress();
  status(rewind?'Cinta aturada. Prem PLAY per tornar-hi.':'En pausa. Prem PLAY per continuar.');
}
function step(n){
  select(index+n);
  if(wantsPlay) void start();
  else status('Tall seleccionat. Prem PLAY.');
}
$('play').addEventListener('click',()=>wantsPlay?halt():void start());
$('stop').addEventListener('click',()=>halt(true));
$('back').addEventListener('click',()=>step(-1));
$('next').addEventListener('click',()=>step(1));
for(const key of sideKeys) key.addEventListener('click',()=>{
  if(side===key.dataset.side) return;
  side=key.dataset.side;
  select(0);
  if(wantsPlay) void start(); else status('Cara '+side+' a punt. Prem PLAY.');
});
audio.addEventListener('playing',()=>{if(!wantsPlay){audio.pause();return;}transport(true);status('Ara sona · Cara '+side);});
audio.addEventListener('pause',()=>{if(audio.paused)transport(false);});
audio.addEventListener('waiting',()=>{if(wantsPlay)status('Carregant l’àudio…');});
audio.addEventListener('timeupdate',progress);
audio.addEventListener('loadedmetadata',progress);
audio.addEventListener('ended',()=>{if(wantsPlay)step(1);});
audio.addEventListener('error',()=>{
  ++request;wantsPlay=false;transport(false);
  status('No s’ha pogut obrir el tall. Prova FF per saltar-lo.');
});
if(media) for(const [action,handler] of Object.entries({
  play:()=>void start(),pause:()=>halt(),stop:()=>halt(true),previoustrack:()=>step(-1),nexttrack:()=>step(1)
})) {try{media.setActionHandler(action,handler);}catch{}}
select(0);
