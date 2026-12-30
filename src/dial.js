'use strict';

(() => {
  const songs = new Map(), order = [], artistKey = {};
  // Keep current editorial picks first, then all earlier recordings, without duplicates.
  const primary = Array.from(document.querySelectorAll('.cue [data-track]'), b => b.dataset.track);
  const ids = [...new Set([...primary, ...catalog])];
  const renderPortada=()=>destacats.forEach((t,i)=>{
    const b=el('button','',{type:'button','data-track':t.key,class:'tall'});
    const art=el('span','',{class:'tall-art','aria-hidden':'true'});
    art.append(el('img','',{src:t.photo,alt:'',style:'object-position:'+t.focus+';transform:none'}),el('b','0'+(i+1)));
    const song=songs.get(artistKey[t.key]);
    b.append(art,el('strong',t.song),el('small',t.name),el('small',song.provider,{class:'tall-provider'}));
    get('talls').append(b);
  });
  for (const [id,artist] of [...destacats.map(t=>[t.key,t]), ...portada.map(t=>[t.key,t]), ...ids.map(id=>[id,fitxes[id]])]) {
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
      } else if (url.hostname === 'music.amazon.es') {
        provider = 'Amazon Music';
      } else if (['www.youtube.com','youtube.com','m.youtube.com'].includes(url.hostname) && url.searchParams.get('v')) {
        provider='YouTube';
        const youtube = new URL('https://www.youtube-nocookie.com/embed/'+url.searchParams.get('v'));
        youtube.search = new URLSearchParams({autoplay:'1',playsinline:'1',rel:'0',hl:'ca'});
        const start = parseInt(url.searchParams.get('t'),10);
        if (start) youtube.searchParams.set('start',start);
        if (item.end) youtube.searchParams.set('end',item.end);
        embed=youtube.href;
      } else {
        provider = url.hostname==='www.enderrock.cat' && url.pathname.startsWith('/sona9/') ? 'Sona9' : 'Web';
      }
      const credits = item.song==='La caleta'?'Hereus del Beat · Galgo Lento':id==='fuerads'?'FueraD$ · Vinnie Kairos':artist.name;
      songs.set(key,{name,credits,listen:url.href,embed,provider});
      order.push(key);
    }
  }
  get('talls').replaceChildren();
  renderPortada();
  const player=get('player'), frame=get('frame'), dial=get('dial-play'), pick=get('station-pick'), stationPlay=get('station-play');
  let selected=order[0], trigger=dial;
  for (const key of order) {
    const song=songs.get(key);
    pick.add(new Option(song.credits+' — '+song.name,key));
  }
  function sync() {
    const on=!player.hidden, song=songs.get(selected);
    get('dial-state').textContent=on?'REPRODUCTOR OBERT':'A PUNT';
    get('dial-track').textContent=song.name;
    get('dial-artist').textContent=song.credits;
    dial.firstElementChild.textContent=on?'■':song.embed?'▶':'↗';
    dial.lastElementChild.textContent=on?'Atura':song.provider;
    const label=on?'Atura '+song.name:'Reprodueix '+song.name+' amb '+song.provider;
    dial.setAttribute('aria-label',label);
    stationPlay.textContent=on?'■ Atura':(song.embed?'▶ ':'↗ ')+song.provider;
    stationPlay.setAttribute('aria-label',label);
    pick.value=selected;
    for (const button of document.querySelectorAll('button[data-track]')) {
      const key=artistKey[button.dataset.track], own=songs.get(key);
      if (!own) continue;
      const active=on && key===selected;
      button.setAttribute('aria-pressed',String(active));
      button.setAttribute('aria-label',active?'Atura '+own.name:'Escolta '+own.name+' amb '+own.provider);
      if (button.classList.contains('tall')) {
        button.setAttribute('aria-describedby','talls-external-note');
      } else if (button.classList.contains('card-play')) {
        button.setAttribute('aria-describedby','catalog-external-note');
        button.firstElementChild.textContent=active?'■':own.embed?'▶':'↗';
        button.lastElementChild.textContent=active?'Atura':own.provider;
      } else {
        const profile=button.classList.contains('cream');
        button.setAttribute('aria-describedby',profile?'catalog-external-note':'station-external-note');
        button.textContent=active?'■ Atura':profile?(own.embed?'▶ ':'↗ ')+'«'+own.name+'» · '+own.provider:(own.embed?'▶ ':'↗ ')+own.provider;
      }
    }
  }
  function stop() {
    frame.replaceChildren(); player.hidden=true; document.body.classList.remove('playing');
    delete player.dataset.provider;
    sync();
  }
  function play(key,source) {
    selected=key; trigger=source;
    const song=songs.get(key);
    if (!song.embed) {
      stop();
      window.open(song.listen, '_blank', 'noopener,noreferrer');
      return;
    }
    const iframe=document.createElement('iframe');
    iframe.title='Reproductor de '+song.credits+' · '+song.name+' a '+song.provider;
    iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen=true; iframe.referrerPolicy='strict-origin-when-cross-origin';
    iframe.src=song.embed;
    if(song.provider==='Spotify') iframe.style.height='152px';
    get('track-title').textContent=song.name+' · '+song.credits;
    get('watch').href=song.listen;
    get('watch').textContent='Obre a '+song.provider+' ↗';
    player.dataset.provider=song.provider;
    frame.replaceChildren(iframe);
    get('player-hint').hidden=song.provider==='YouTube';
    player.hidden=false; document.body.classList.add('playing');
    sync();
    player.scrollIntoView({block:'center',behavior:'instant'});
    get('stop').focus({preventScroll:true});
  }
  function select(key) {
    if (key===selected) return;
    selected=key;
    stop(); // Browsing the dial is not a request to load an external service.
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-step')) {
      const position=(order.indexOf(selected)+Number(button.dataset.step)+order.length)%order.length;
      select(order[position]);
    } else if (button.hasAttribute('data-track')) {
      const key=artistKey[button.dataset.track];
      if (!key) return;
      if (key===selected && !player.hidden) stop(); else play(key,button);
    } else if (button===dial || button===stationPlay) {
      if (player.hidden) play(selected,button); else stop();
    } else if (button.id==='stop') {
      stop(); (trigger.isConnected?trigger:dial).focus({preventScroll:true});
    } else if (button.id==='reset-search') sync();
  });
  get('catalog-search').addEventListener('input',sync);
  pick.addEventListener('change',()=>select(pick.value));
  document.addEventListener('boomrap:profile',sync);
  function legacyRoute() {
    if (location.hash==='#arxiu') get('arxiu').open=true;
    if (location.hash==='#mes-agenda') get('agenda').scrollIntoView();
    if (location.hash==='#directori') get('buscats').scrollIntoView();
  }
  window.addEventListener('hashchange',legacyRoute);
  legacyRoute(); sync();
})();
