'use strict';

(() => {
  const songs = new Map(), order = [], artistKey = {};
  // Keep the four editorial picks first and play shared recordings only once.
  const primary = Array.from(document.querySelectorAll('.cue [data-track]'), b => b.dataset.track);
  const ids = [...new Set([...primary, ...catalog])];
  get('talls').replaceChildren();
  portada.forEach((t,i)=>{
    const b=el('button','',{type:'button','data-track':t.key,class:'tall'});
    const art=el('span','',{class:'tall-art','aria-hidden':'true'});
    art.append(el('img','',{src:t.photo,alt:''}),el('b','0'+(i+1)));
    b.append(art,el('strong',t.song),el('small',t.name));
    get('talls').append(b);
  });
  for (const [id,artist] of [...portada.map(t=>[t.key,t]), ...ids.map(id=>[id,fitxes[id]])]) {
    for (const item of [artist, ...(artist.extraTracks || [])]) {
      const key = item.key || id;
      const name = item.song;
      const url = new URL(item.listenUrl);
      const existing = order.find(k => songs.get(k).listen === url.href);
      artistKey[key] = existing || key;
      if (existing) continue;
      let embed, provider;
      if (item.bandcamp) {
        provider = 'Bandcamp';
        embed = 'https://bandcamp.com/EmbeddedPlayer/track='+item.bandcamp+'/size=small/bgcol=282924/linkcol=ffffff/transparent=true/';
      } else if (url.hostname === 'open.spotify.com' && /^\/track\/[0-9A-Za-z]+$/.test(url.pathname)) {
        provider = 'Spotify';
        embed = 'https://open.spotify.com/embed' + url.pathname;
      } else if (url.hostname === 'music.apple.com') {
        provider = 'Apple Music';
        const apple = new URL(url); apple.hostname='embed.music.apple.com';
        embed=apple.href;
      } else {
        provider='YouTube';
        const youtube = new URL('https://www.youtube-nocookie.com/embed/'+url.searchParams.get('v'));
        youtube.search = new URLSearchParams({autoplay:'1',playsinline:'1',rel:'0',hl:'ca'});
        const start = parseInt(url.searchParams.get('t'),10);
        if (start) youtube.searchParams.set('start',start);
        if (item.end) youtube.searchParams.set('end',item.end);
        embed=youtube.href;
      }
      const credits = item.song==='La caleta'?'Hereus del Beat · Galgo Lento':artist.name;
      songs.set(key,{name,credits,listen:url.href,embed,provider});
      order.push(key);
    }
  }
  const player=get('player'), frame=get('frame'), dial=get('dial-play'), pick=get('station-pick');
  let selected=order[0];
  let trigger=dial, awaitingProvider=false;
  const allowedProviders=new Set();
  for (const key of order) {
    const song=songs.get(key);
    pick.add(new Option(song.credits+' — '+song.name,key));
  }
  function sync() {
    const on=!player.hidden && !awaitingProvider, song=songs.get(selected);
    get('dial-state').textContent=awaitingProvider?'TRIA COM ESCOLTAR':on?'ARA AL DIAL':'A PUNT';
    get('dial-track').textContent=song.name;
    get('dial-artist').textContent=song.credits;
    dial.firstElementChild.textContent=on?'■':'▶';
    dial.setAttribute('aria-label',awaitingProvider?'Tanca el reproductor':(on?'Atura ':'Reprodueix ')+song.name);
    pick.value=selected;
    for (const button of document.querySelectorAll('button[data-track]')) {
      const active=on && artistKey[button.dataset.track]===selected;
      button.setAttribute('aria-pressed',String(active));
      if (button.classList.contains('tall')) {
        const t=songs.get(artistKey[button.dataset.track]);
        button.setAttribute('aria-label',(active?'Atura ':'Escolta ')+t.name+' · '+t.credits);
      }
      if (button.classList.contains('card-play')) {
        button.firstElementChild.textContent=active?'■':'▶';
        button.lastElementChild.textContent=active?'Atura':'Escolta';
        const own=songs.get(artistKey[button.dataset.track]);
        button.setAttribute('aria-label',(active?'Atura ':'Escolta ')+own.name+' · '+fitxes[button.dataset.track].name);
      }
    }
  }
  function stop() {
    awaitingProvider=false; allowedProviders.clear();
    frame.replaceChildren(); player.hidden=true; document.body.classList.remove('playing'); sync();
  }
  function loadProvider(song) {
    const iframe=document.createElement('iframe');
    iframe.title='Reproductor de '+song.credits+' · '+song.name;
    iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen=true; iframe.referrerPolicy='strict-origin-when-cross-origin';
    iframe.src=song.embed;
    if(song.provider==='Spotify') iframe.style.height='152px';
    awaitingProvider=false;
    player.dataset.provider=song.provider;
    frame.replaceChildren(iframe);
    get('player-hint').hidden=song.provider==='YouTube';
    sync();
  }
  function askProvider(song,key) {
    awaitingProvider=true;
    delete player.dataset.provider;
    get('player-hint').hidden=true;
    const gate=el('div','',{class:'provider-gate',role:'group','aria-label':'Reproductor extern'});
    const buttons=el('div','',{class:'provider-choices'});
    const allow=el('button','Carrega '+song.provider,{type:'button'});
    const cancel=el('button','Ara no',{type:'button'});
    allow.addEventListener('click',()=>{
      if (selected!==key || !awaitingProvider || player.hidden) return;
      allowedProviders.add(song.provider);
      loadProvider(song);
      get('stop').focus({preventScroll:true});
    });
    cancel.addEventListener('click',()=>{
      stop(); (trigger.isConnected?trigger:dial).focus({preventScroll:true});
    });
    buttons.append(allow,cancel);
    gate.append(el('p',song.provider+' és un servei extern i pot utilitzar cookies o altres tecnologies. Pots carregar-lo aquí o obrir el tema fora de Boomrap.cat.'),buttons);
    frame.replaceChildren(gate);
    allow.focus({preventScroll:true});
    sync();
  }
  function play(key,source) {
    selected=key; trigger=source;
    const song=songs.get(key);
    get('track-title').textContent=song.name+' · '+song.credits;
    get('watch').href=song.listen;
    get('watch').textContent='Obre a '+song.provider;
    player.hidden=false; document.body.classList.add('playing');
    if (allowedProviders.has(song.provider)) loadProvider(song); else askProvider(song,key);
    player.scrollIntoView({block:'center',behavior:'instant'});
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-step')) {
      const position=(order.indexOf(selected)+Number(button.dataset.step)+order.length)%order.length;
      play(order[position],button);
    } else if (button.hasAttribute('data-track')) {
      const key=artistKey[button.dataset.track];
      if (!key) return;
      if (key===selected && !player.hidden) stop(); else play(key,button);
    } else if (button===dial) {
      if (player.hidden) play(selected,dial); else stop();
    } else if (button.id==='stop') {
      stop(); (trigger.isConnected?trigger:dial).focus({preventScroll:true});
    } else if (button.id==='reset-search') sync();
  });
  get('catalog-search').addEventListener('input',sync);
  pick.addEventListener('change',()=>play(pick.value,pick));
  function legacyRoute() {
    if (location.hash==='#arxiu') get('arxiu').open=true;
    if (location.hash==='#mes-agenda') get('agenda').scrollIntoView();
    if (location.hash==='#directori') get('buscats').scrollIntoView();
  }
  window.addEventListener('hashchange',legacyRoute);
  legacyRoute(); sync();
})();
