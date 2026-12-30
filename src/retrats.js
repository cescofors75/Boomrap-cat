'use strict';

const portraits = {
  "llengua-morta": {"code": "052", "file": "llengua-morta", "focus": "50% 45%", "caption": "Llengua Morta · fotografia promocional", "credit": "Fotografia facilitada pel grup", "full": true},
  "fuerads": {"code": "051", "src": "assets/retrats/fuerads-passeig-maritim.jpg", "focus": "50% 50%", "caption": "Portada de «Passeig Marítim» (2025)", "credit": "Vinnie Kairos i FueraD$ · Radio Rahim Records, via Apple Music", "url": "https://music.apple.com/es/album/ni-una-engruna/1790449261?i=1790449262", "full": true},
  "neesound": {"code": "050", "src": "assets/retrats/neesound-poble.jpg", "focus": "50% 50%", "caption": "Miniatura de «POBLE» (2026)", "credit": "neesound · publicació oficial a YouTube (Amuseio AB)", "url": "https://www.youtube.com/watch?v=hwnlFCDMjKI", "full": true},
  "bader": {"code": "049", "src": "assets/retrats/bader-moises.jpg", "focus": "50% 50%", "caption": "Portada de «Moisès» (2026)", "credit": "Bader · CabrenysRecords, via Amazon Music", "url": "https://music.amazon.es/albums/B0HW8SD4BK", "full": true},
  "dj-tillo": {"code": "044", "file": "dj-tillo-retrat", "focus": "50% 50%", "caption": "DJ Tillo amb un tocadiscs", "credit": "Foto promocional · Trasnosound", "url": "https://www.trasnosound.com/artists/dj-tillo-2/", "full": true},
  "none": {"code": "045", "file": "none-retrat", "focus": "36% 35%", "caption": "NoNe actuant en directe", "credit": "Music & Friends · Cesco.dev", "url": "https://www.cesco.dev/music-friends?lang=ca", "full": true},
  "dj-marc": {"code": "046", "file": "dj-marc-retrat", "focus": "64% 38%", "caption": "DJ Swing · retrat del seu perfil", "credit": "Perfil de DJ Swing · Bandcamp", "url": "https://bandcamp.com/djswing", "full": true},
  "skratch-comando": {"code": "047", "file": "skratch-comando-retrat", "focus": "50% 48%", "caption": "Skratch Comando · fotografia promocional d’arxiu (2001)", "credit": "Cortesia de BOA · La Factoría del Ritmo", "url": "https://www.lafactoriadelritmo.com/skratch-comando/habilidad-en-los-platos/", "full": true},
  "tito-juanpe": {"code": "048", "file": "tito-juanpe-retrat", "focus": "56% 37%", "caption": "TiTo JuanPe al sampler", "credit": "Cala Carmen Studio · Bandcamp", "url": "https://calacarmenestudio.bandcamp.com/", "full": true},
  "dj-can": {"code": "043", "file": "dj-can", "focus": "68% 50%", "caption": "DJ Can als plats · fotografia facilitada per DJ Can", "full": true},
  "white-t": {"code": "042", "file": "white-t", "focus": "50% 24%", "caption": "Retrat facilitat per White T", "full": true},
  "vanks": {"code": "041", "file": "vanks", "focus": "50% 34%", "caption": "Retrat facilitat per Vanks", "full": true},
  "faggot-hunters": {"code": "040", "file": "faggot-hunters", "focus": "50% 50%", "caption": "Portada de l’EP Adob pel Fruit Bord (2022)", "credit": "Fggt Hntrs · portada oficial a Apple Music", "url": "https://music.apple.com/mx/album/adob-pel-fruit-bord-ep/1630132774", "full": true},
  "ladela": {"code": "039", "file": "ladela", "focus": "49% 29%", "caption": "Retrat facilitat per LADELA", "credit": "Foto: KONOR_PIKS", "full": true},
  "poggioli": {"code": "038", "file": "poggioli", "focus": "58% 50%", "caption": "Retrat en blanc i negre facilitat per Poggioli", "full": true},
  "ghetto-studio": {"code": "037", "file": "ghetto-studio-arxiu", "focus": "68% 46%", "caption": "Fotografia d’arxiu de Ghetto Studio, facilitada per Julien Leone", "credit": "Foto: Diane Fontaine"},
  "jaime-reas": {"code":"034","file":"jaime-reas","focus":"58% 36%","caption":"Jaime Reas a l’entrevista de Beat València","credit":"Beat València · imatge de l’entrevista","url":"https://beatvalencia.com/les-noves-veus-de-la-musica-valenciana-jaime-reas/"},
  "manyacaes": {"code":"035","file":"manyacaes","focus":"50% 30%","caption":"manyacaes en directe","credit":"Perfil de manyacaes al Sona9 · Enderrock","url":"https://www.enderrock.cat/sona9/grup2024/227/manyacaes"},
  "es-pera": {"code":"036","file":"es-pera","focus":"50% 46%","caption":"Miniatura del videoclip «RAVAL · HOOD»","credit":"Videoclip d’Eric Meneses","url":"https://www.youtube.com/watch?v=cNx15SAVUVE"},
  "amitapis": {"code": "033", "file": "amitapis", "focus": "50% 40%", "caption": "Retrat d’AMITAPIS · Perfil de Spotify", "directory": true},
  "bibi085": {"code": "032", "file": "bibi085", "focus": "50% 32%", "caption": "Retrat de bibi085", "directory": true},
  "teks-meks": {"code": "031", "file": "teks-meks-charlzz", "focus": "50% 40%", "caption": "Fotografia facilitada per Teks Meks", "directory": true},
  "lins-efx": {"code": "030", "file": "lins-efx", "focus": "50% 58%", "caption": "Lins EFX en directe"},
  "acros": {"code": "029", "file": "acros", "focus": "50% 50%", "caption": "Miniatura del videoclip «Rosa de foc»", "credit": "Canal ACROS VSC", "url": "https://www.youtube.com/watch?v=ZHxJ19jQhFA", "preview": true},
  "97onzas": {"code": "026", "file": "97onzas", "focus": "50% 50%", "caption": "Miniatura del videoclip «NoSleep»", "credit": "Canal de 97onzas", "url": "https://www.youtube.com/watch?v=QTGBE22hDnA", "preview": true},
  "vinnie-kairos": {"code": "027", "file": "vinnie-kairos", "focus": "56% 50%", "caption": "Miniatura del videoclip «381 – Sinera»", "credit": "Canal de Vinnie Kairos", "url": "https://www.youtube.com/watch?v=rhgZnpqTmc0", "preview": true},
  "pode": {"code": "028", "file": "pode", "focus": "50% 50%", "caption": "Miniatura del videoclip «Sortides i Arribades»", "credit": "Canal de Pode · videoclip de la versió original", "url": "https://www.youtube.com/watch?v=VlynOXEIAUg", "preview": true},
  "rata-eap": {"code": "025", "file": "rata-eap", "focus": "50% 50%", "caption": "Miniatura del videoclip «Rasmunda»", "credit": "Vídeo de Daniel Vallés · canal d’EAP Crew", "url": "https://www.youtube.com/watch?v=MQIqiEqGUrQ", "preview": true},
  "lliris-de-nerium": {"code": "024", "focus": "49% 50%", "caption": "Fotograma de «Bou beri bou» facilitat pel grup", "credit": "Vídeo de D.Entrelitio · canal de Llíris de Nèrium", "url": "https://www.youtube.com/watch?v=Egec5_YQFag", "file": "lliris-de-nerium", "logo": "lliris-logo"},
  "sociologia-animal": {"code":"023","src":"assets/retrats/sociologia-animal.jpg","focus":"57% 50%","caption":"Miniatura del videoclip «La bandera del poble», amb Pep de la Tona","credit":"Videoclip d’ElHombreViento · Maldito Records","url":"https://www.youtube.com/watch?v=t1lvan5FRGk"},
  "fetitxe-13": {"code": "022", "file": "fetitxe-13", "focus": "50% 30%", "caption": "Detall del cartell dels 15 anys de Fetitxe 13", "credit": "Cartell facilitat per Joel Prieto · veure’l sencer", "url": "assets/retrats/fetitxe-13.webp"},
  "statu-quoniam": {"code": "021", "file": "statu-quoniam", "focus": "50% 50%", "caption": "Miniatura del videoclip «Pobre perquè vols»", "credit": "Statu Quoniam · videoclip oficial a YouTube", "url": "https://www.youtube.com/watch?v=aRJBpeby1BE"},
  "aina-koda": {code:"020",file:"aina-koda-gabriel-manez",focus:"55% 28%",caption:"Retrat d’Aina Koda",credit:"Fotografia de Gabriel Máñez",url:"assets/retrats/aina-koda-gabriel-manez.webp"},
  "ainhara": {
    "code": "002",
    "file": "ainhara",
    "focus": "54% 17%",
    "caption": "Retrat d’Ainhara",
    "credit": "Sona9 · fotografia del perfil d’Ainhara",
    "url": "https://www.enderrock.cat/sona9/grup/226/ainhara",
    "note": "Lleida"
  },
  "baya": {
    "code": "008",
    "file": "baya",
    "focus": "50% 37%",
    "caption": "Baya Baye a La Boite de Lleida",
    "credit": "AlbertRA / Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Baya_Baye_a_la_Boite.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "note": "Montgat"
  },
  "ciniko": {
    "code": "010",
    "file": "ciniko",
    "focus": "50% 42%",
    "caption": "Ciniko El Octavo Arte al micròfon",
    "credit": "Arxiu / Mondo Sonoro",
    "url": "https://www.mondosonoro.com/entrevistas/ciniko/",
    "note": "MC"
  },
  "sr-a": {
    "code": "001",
    "file": "sr-a",
    "focus": "37% 40%",
    "caption": "Retrat de Sr. À",
    "credit": "Roger Torres / ARA Balears",
    "url": "https://www.arabalears.cat/cultura/eivissa-l-unic-territori-dels-paisos-catalans-qual-encara-li-nega-nom-catala_128_5853403.html",
    "note": "MC · Eivissa"
  },
  "poor": {
    "code": "009",
    "file": "poor",
    "focus": "50% 24%",
    "caption": "Retrat de Poor Tràmit",
    "credit": "Radio Rahim Records",
    "url": "https://www.radiorahim.cat/",
    "note": "El Maresme"
  },
  "hereus": {
    "file": "hereus",
    "focus": "50% 45%",
    "caption": "Hereus del Beat · fotografia de grup",
    "credit": "Carles Rodríguez / Enderrock",
    "url": "https://www.enderrock.cat/noticia/28374/hip-hop-dels-anys-90-hereus-beat-al-sona9-2024",
    "code": "003",
    "note": "Grup · Terrassa"
  },
  "fresko": {
    "code": "005",
    "file": "fresko",
    "focus": "55% 33%",
    "caption": "Fresko al videoclip de «Contaminat»",
    "credit": "Fotograma d’Hereus del Beat · càmera Karles_hdb",
    "url": "https://www.youtube.com/watch?v=P8VuBH1P9Zg",
    "note": "MC"
  },
  "eluss": {
    "code": "006",
    "file": "eluss",
    "focus": "50% 20%",
    "caption": "Eluss MC al micro davant de Vanks",
    "credit": "Catalunya Writers / Catalunya Rookies",
    "url": "https://www.youtube.com/watch?v=V-7d4wFNaEQ",
    "note": "MC"
  },
  "vaxx": {
    "code": "004",
    "file": "vaxx",
    "focus": "53% 40%",
    "caption": "Vaxx a «Aerolínies»",
    "credit": "Arxiu / Enderrock",
    "url": "https://www.enderrock.cat/edr/numero581/noticia/3592",
    "note": "MC"
  },
  "marti": {
    "code": "007",
    "file": "marti",
    "focus": "55% 18%",
    "caption": "Martí Galán, Galgo Lento",
    "credit": "Malena de Juan / Qualsevol Nit",
    "url": "https://qualsevolnit.com/galgo-lento-autoperfil/",
    "note": "DJ i productor"
  },
  "daltre": {
    "code": "016",
    "file": "daltre",
    "focus": "50% 32%",
    "caption": "D’Altre Poble, a la fitxa de Territori sonor",
    "credit": "Territori sonor / À Punt",
    "url": "https://www.apuntmedia.es/programes/territori-sonor/clips/16-11-2022-d-poble_135_1562377.html"
  },
  "blacktrack": {
    "code": "017",
    "file": "blacktrack",
    "focus": "40% 40%",
    "caption": "Retrat d’Alejandro Illán, Blacktrack",
    "credit": "Alejandro Amengual / La Naranja Biónica i Kip Studio",
    "url": "https://mallorcamusicmagazine.com/blacktrack-alejandro-illan-4nother-rhyme-so-sweet-2025-09/"
  },
  "extrano-weys": {
    "code": "018",
    "file": "extrano-weys",
    "focus": "50% 38%",
    "caption": "Extraño Weys al Cafè del Teatre de Lleida, setembre de 2026",
    "credit": "AlbertRA",
    "url": "https://commons.wikimedia.org/wiki/File:Extra%C3%B1o_Weys.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "licenseLabel": "CC BY-SA 4.0"
  },
  "at-versaris": {
    "code": "019",
    "file": "at-versaris",
    "focus": "53% 37%",
    "caption": "At Versaris amb Asstrio al festival Cruïlla de Barcelona, juliol de 2010",
    "credit": "Alterna2",
    "url": "https://commons.wikimedia.org/wiki/File:At_Versaris_i_Asstrio_-_Cru%C3%AFlla_BCN_2010_-_Pla_General.jpg",
    "license": "https://creativecommons.org/licenses/by/2.0/",
    "licenseLabel": "CC BY 2.0"
  }
};
const hereusMembers = ['vaxx','fresko','eluss','marti'];

function photoWindow(photo, detailed = false) {
  const shot = el('span', '', {class: 'archive-shot'});
  const img = el('img', '', {
    src: photo.src || ('assets/retrats/' + photo.file + '.webp'),
    alt: detailed ? photo.caption : '', decoding: 'async', loading: detailed ? 'eager' : 'lazy'
  });
  img.style.objectPosition = photo.focus;
  if (detailed && photo.full) {
    shot.style.aspectRatio = '3 / 2';
    img.style.objectFit = 'contain';
    img.style.filter = 'none';
  }
  if (photo.preview) {
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () => {
      img.remove();
      shot.classList.add('type-photo');
      shot.prepend(document.createTextNode(detailed ? photo.caption : 'Videoclip'));
    }, {once: true});
  }
  shot.append(img);
  return shot;
}

function artistCard(id) {
  const f = fitxes[id], photo = portraits[id];
  const card = el('article','',{class:'artist-card'});
  const link = el('a','',{href:'/artistes/'+encodeURIComponent(id),'data-person':id,class:'artist-link'});
  const shot = (photo?.file || photo?.src) ? photoWindow(photo) : el('span',f.name,{class:'archive-shot type-photo','aria-hidden':'true'});
  if (photo?.code) shot.append(el('span','BR / '+photo.code,{class:'card-code'}));
  const slip=el('span','',{class:'card-slip'});
  const title=el('span','',{class:'card-title'});
  title.append(el('strong',f.name),el('small',[f.place,f.role].filter(Boolean).join(' · ')));
  const basis=el('span','',{class:'card-evidence'});
  basis.append(el('small','OBRA'),el('span',f.work));
  slip.append(title,basis);
  if (f.lyric?.excerpt && (f.lyric.song===f.song || !f.lyric.song)) {
    const line=el('span','',{class:'card-evidence card-verse'});
    const pair = f.lyric.kind==='Parella rimada';
    line.append(el('small',pair?'MOTS':'RIMA'),el('span',pair?f.lyric.excerpt:'«'+f.lyric.excerpt+'»'));
    slip.append(line);
  }
  link.append(shot,slip);
  const actions=el('div','',{class:'artist-actions',role:'group','aria-label':'Accions · '+f.name});
  const play=el('button','',{type:'button',class:'card-play','data-track':id,'aria-label':'Escolta '+(f.song)+' · '+f.name});
  play.append(el('span','▶',{'aria-hidden':'true'}),el('span','Escolta'));
  const share=el('button','Comparteix',{type:'button','data-share':id,'aria-label':'Comparteix la fitxa · '+f.name});
  const vote=el('button','',{type:'button','data-vote':id});
  paintVote(vote);
  actions.append(play,share,vote);
  card.append(link,actions);
  return card;
}

function showPortrait(id) {
  const photo = portraits[id];
  const figure = get('profile-photo');
  figure.replaceChildren();
  const hasAsset = Boolean(photo?.file || photo?.src);
  figure.hidden = !hasAsset;
  if (!hasAsset) return;
  const caption = el('figcaption', '');
  caption.append(el('strong', 'BR / ' + photo.code),
    el('span', photo.caption));
  if (photo.credit) caption.append(photo.url ? el('a', photo.credit, {href: photo.url, target: '_blank', rel: 'noopener'}) : el('span', photo.credit));
  if (photo.license) {
    caption.append(el('a', (photo.licenseLabel || 'CC BY-SA 4.0') + ' · enquadrament i blanc i negre', {href: photo.license, target: '_blank', rel: 'noopener'}));
  }
  figure.append(photoWindow(photo, true), caption);
  if (photo.logo) figure.append(el('img', '', {
    class: 'profile-logo', src: 'assets/retrats/' + photo.logo + '.webp',
    alt: 'Logo de ' + fitxes[id].name, loading: 'lazy', decoding: 'async'
  }));
}
