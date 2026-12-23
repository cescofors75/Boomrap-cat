'use strict';
const friends='https://www.cesco.dev/music-friends';
const dirs={
 teams:{title:'Amb qui puc parlar?',kicker:'AGÈNCIES I SEGELLS',items:[
 {id:'guspira-management',name:'Guspira Management', role:'Management i booking', place:'Barcelona', tags:['Representació','Bolos'], bio:'Guspira Management és una oficina de management i booking amb seu a Barcelona que opera sota Rhythm and Flow S.L., empresa fundada fa més de 20 anys i especialitzada en desenvolupament artístic, gires internacionals i exportació musical.', roster:'Actualment treballa amb artistes com El Pony Pisador, Compota de Manana, Hip Horns Brass Collective, Senyor Oca, Rudymentari, Meli Perea i Emé.', note:'Si t’interessa explorar representació o directe, prepara un tema, un vídeo en viu i una idea clara del que busques. No hem confirmat que ara acceptin propostes noves.', label:'Web de Guspira',url:'https://guspira.net/'},
 {name:'Halley Records', role:'Segell discogràfic', place:'Barcelona', tags:['Edició'], bio:'Segell discogràfic amb catàleg en català i un equip sorgit del management i la comunicació musical.', note:'Si tens un disc o un senzill a punt, pensa quin suport busques per fer-lo sortir. No hem confirmat que ara acceptin maquetes.', label:'Web de Halley Records',url:'https://halleyrecords.com/'},
 {id:'remedy-music-vlc',name:'Remedy Music VLC',logo:'remedy-music-vlc.jpg',role:'Segell discogràfic',place:'València',tags:['Edició'],bio:'Segell de València amb un catàleg de hip-hop i turntablisme. Entre les seves edicions hi ha «Lliure Albir», de Jaime Reas, publicat en digital i en una tirada de 25 cassets.',note:'Si tens un disc a punt, pots preguntar pel seu enfocament editorial. No hem confirmat que ara acceptin maquetes.',label:'Bandcamp de Remedy Music VLC',url:'https://remedymusicvlc.bandcamp.com/',sources:[['«Lliure Albir» · Jaime Reas','https://remedymusicvlc.bandcamp.com/album/jaime-reas-lliure-albir']]}]},
 pros:{title:'Amb qui puc fer sonar el pròxim tema?',kicker:'DE LA CABINA A L’ESTUDI',items:[
 {id:'dj-tillo',name:'DJ Tillo',role:'DJ · Turntablism',place:'Girona',tags:['Scratch i directe'],bio:'Fundador de Skratch Comando. Una trajectòria lligada al vinil, el scratch i el hip-hop.',note:'Exemples per plantejar-li: scratches per a un tall, una sessió o un directe amb DJ.',label:'Perfil a Music & Friends',url:friends},
 {id:'none',name:'Noné',role:'DJ · Producció',place:'Lloret de Mar',tags:['Scratch i directe','Producció'],bio:'Del scratch a Skratch Comando a l’electrònica experimental. Fa anys que en Noné s’allunya del 4×4 i busca ritmes que muten: glitch, patrons aleatoris i seqüències en evolució.',note:'Exemples per plantejar-li: scratch, producció o tractament sonor per a un tema.',label:'Treball a Bandcamp',url:'https://andropunkrecords.bandcamp.com/album/ivtgltch-closed-cicles'},
 {name:'Replicante Norman',role:'Producció · Electro',place:'Lloret de Mar / Barcelona',tags:['Producció'],bio:'Vinculat a l’electrònica de Lloret des dels noranta i a l’escena electro de Barcelona. Signa treballs com «the transformer».',note:'Exemples per plantejar-li: producció electrònica o disseny sonor per a un projecte de rap.',label:'Escolta «the transformer»',url:'https://replicantenorman.bandcamp.com/album/the-transformer'},
 {id:'limabeatz',name:'Lima (Limabeatz)',role:'Producció · Hip-hop',place:'Lloret de Mar',tags:['Producció','Bases'],bio:'Javi Lara, productor de Lloret de Mar. Amb Cecilio G., està acreditat com a productor d’«Intro», «Cecilio G Kush» i «Gracias Gucci Mane», de Million Dollar Baby (Ceegeeotcp) (2019), i com a coproductor de «THE ANIMALS» (2021). Amb Samuel SLZR va publicar «Rosas de Lunares» (Helsinkipro, 2024) i signa la producció de «MPC».',note:'Exemples per plantejar-li: una base, un beat a mida o producció per a un tema.',label:'Catàleg de Limabeatz',url:'https://open.spotify.com/intl-es/artist/4YfPlncfssK9STwd3lroil',sources:[['Crèdits de Million Dollar Baby','https://www.qobuz.com/es-es/album/million-dollar-baby-ceegeeotcp-cecilio-g-limabeatz/ke3meu5iwedya'],['Crèdits de «THE ANIMALS»','https://www.qobuz.com/es-es/album/the-animals-cecilio-g/vzp74qah5qepc'],['«Rosas de Lunares» amb Samuel SLZR','https://music.apple.com/us/album/rosas-de-lunares/1782871521'],['Crèdit de producció de «MPC»','https://www.qobuz.com/es-es/album/mpc-samuel-slzr-limabeatz/g2p0yhpvgtkmb'],['«MPC» · visualitzador oficial','https://www.youtube.com/watch?v=cZQOXKWRryI']]},
 {id:'dj-panda',name:'DJ Panda',role:'DJ · Reggae i hip-hop',place:'Lloret de Mar',tags:['Sessions de DJ','Reggae'],bio:'També conegut com Daddy Panda. DJ i selector de Lloret, amb arrels en el hip-hop dels noranta i una trajectòria centrada en el reggae i el dub. Amb Salmonetes Ahumados Hi Fi Team, és cofundador del Costa Brava Reggae Fest, nascut a Lloret el 2008.',note:'Exemples per plantejar-li: una sessió de reggae o una selecció que connecti el hip-hop dels noranta amb la cultura de club.',label:'Perfil a Music & Friends',url:friends,sources:[['Daddy Panda i els orígens del festival','https://www.cannabismagazine.net/spannabis-barcelona-suena-muy-bien/']]}]},
 visual:{title:'Del paper al mur',kicker:'ART VISUAL',items:[
  {
    "id": "daniel-bruzos",
    "photo": {"file": "daniel-bruzos-sant-roma.webp", "title": "Sant Romà de Lloret", "alt": "Cúpules de Sant Romà de Lloret en un dibuix a tinta i color de Dani Bruzos", "credit": "Dibuix: Dani Bruzos · publicat a l’Ara", "url": "https://www.ara.cat/comarquesgironines/sant-roma-lloret_1_2682842.html"},
    "work": {"title": "Sant Romà de Lloret", "url": "https://www.ara.cat/comarquesgironines/sant-roma-lloret_1_2682842.html", "credit": "Dibuix i text: Dani Bruzos · Ara"},
    "name": "Daniel Bruzos",
    "role": "Dibuixant · Dibuix urbà",
    "place": "Lloret de Mar",
    "tags": [
      "Dibuix i il·lustració"
    ],
    "bio": "També signa com a Dani Bruzos. Dibuixa la vila a peu de carrer: de l’església de Sant Romà als racons que recull amb els Urban Sketchers. Va impartir un taller de dibuix urbà a Can Saragossa per Sant Romà (2021) i ha aportat obra a una felicitació de l’Arxiu Municipal.",
    "note": "Un dibuix d’un escenari, un retrat o una il·lustració per a la caràtula d’una cinta.",
    "label": "Dibuixos de Daniel Bruzos",
    "url": "https://www.instagram.com/danielbruzos_artwork/",
    "sources": [
      [
        "Els Urban Sketchers a l’Arxiu Municipal",
        "https://lloretpre.ecityclic.com/ca/seccions/arxiu-municipal/noticies/els-urban-sketchers-al-samlm"
      ],
      [
        "Taller i columnes de Dani Bruzos",
        "https://lloretgaceta.com/category/columnes/dani-bruzos/"
      ]
    ]
  },
  {
    "id": "odiarte",
    "photo": {"file": "odiarte-can-sabata.webp", "title": "Pintant a Can Sabata", "alt": "Odiarte pinta la caseta de les pistes de petanca de Can Sabata a Lloret de Mar", "credit": "Fotografia: Dani Reyes", "url": "https://www.lloret.cat/ca/ajuntament/comunicacio-i-publicacions/notes-de-premsa/l2019artista-lloretenc-odie-renova-la-imatge-de-la-caseta-de-les-pistes-de-petanca-de-can-sabata"},
    "mural": true,
    "work": {"title": "Som Totes de Lloret", "url": "https://www.lloret.cat/ca/ajuntament/comunicacio-i-publicacions/notes-de-premsa/l2019ajuntament-de-lloret-impulsa-una-campanya-municipal-antirumors-sota-el-lema-201csom-totes-de-lloret", "credit": "Mural: Odiarte · Ajuntament de Lloret"},
    "name": "Odiarte",
    "role": "Grafit · Muralisme",
    "place": "Lloret de Mar",
    "tags": [
      "Grafit i muralisme"
    ],
    "bio": "Àlex Gómez va començar a pintar amb esprai a la riera de Lloret. Ha dissenyat la portada de la programació del Teatre de la Costa Brava Sud i ha pintat el mural «Som Totes de Lloret», a tocar del Puntet.",
    "note": "Un mural per a un espai cultural, l’art d’un cartell o una peça pintada en un esdeveniment.",
    "label": "Odiarte a Instagram",
    "url": "https://www.instagram.com/odiarte/",
    "sources": [
      [
        "Portada i entrevista · Teatre de la Costa Brava Sud",
        "https://www.teatredelacostabravasud.cat/pujades/files/temporadagen24_digital.pdf#page=2"
      ],
      [
        "Mural «Som Totes de Lloret» · Ajuntament",
        "https://www.lloret.cat/ca/ajuntament/comunicacio-i-publicacions/notes-de-premsa/l2019ajuntament-de-lloret-impulsa-una-campanya-municipal-antirumors-sota-el-lema-201csom-totes-de-lloret201d"
      ],
      [
        "Concurs de grafits de Blanes · @odiarte",
        "https://www.blanes.cat/imob/2024-01-25-biblio"
      ]
    ]
  },
  {
    "id": "saturno",
    "photo": {"file": "saturno-blanes-1996.webp", "title": "Blanes, 1996", "alt": "Dues fotos d’arxiu amb Saturno i membres de la seva crew pintant al mur del Mercat Municipal de Blanes", "credit": "Font: arxiu de Saturno Art", "url": "https://www.saturnoart.com/nuevo-blog/2025/3/22/el-graffiti-no-se-explica-se-vive"},
    "mural": true,
    "work": {"title": "Mural de la Biblioteca de Blanes", "url": "https://www.saturnoart.com/librarywall", "credit": "Galeria de fotos · Saturno Art"},
    "name": "Saturno",
    "role": "Grafit · Il·lustració i pintura",
    "place": "Malgrat de Mar · Blanes",
    "tags": [
      "Grafit i muralisme",
      "Dibuix i il·lustració"
    ],
    "bio": "Miguel Ángel Sánchez Martos va néixer a Malgrat de Mar i es va criar a Blanes. De l’esprai al llenç, la seva obra barreja criatures fantàstiques i ciència-ficció. Al Blanes Urban Fest va pintar un mural a la Biblioteca Comarcal.",
    "note": "Il·lustrar una caràtula, crear personatges per a un projecte o plantejar un mural de gran format.",
    "label": "Obra de Saturno",
    "url": "https://www.saturnoart.com/",
    "sources": [
      ["Vídeo del mural · canal oficial SATURNOART", "https://www.youtube.com/watch?v=Y6b1cVbUZ8Y"],
      [
        "Trajectòria de Saturno · Ajuntament de Blanes",
        "https://www.blanes.cat/docweb/2023-07-14-festa"
      ],
      [
        "Murals del Blanes Urban Fest · Ajuntament de Blanes",
        "https://www.blanes.cat/docweb/2023-10-20-premis"
      ]
    ]
  }
]},
 media:{title:'On sona i s’explica el rap?',kicker:'MITJANS I PÒDCASTS',items:[
 {id:'beats-per-minut',name:'Beats per minut',role:'Ràdio · Música urbana i electrònica',place:'iCat / 3Cat',tags:['Ràdio','Pòdcast'],bio:'Espai conduït per Òscar Broc que explora l’electrònica, el hip-hop i els sons urbans amb una mirada a l’escena local i internacional. A «Barres quilòmetre zero» dedica una sessió sencera al rap en català, amb Sr. À, Lins EFX, Teks Meks, Hereus del Beat, Aina Koda i molts altres.',note:'Descobreix el programa i les seleccions de rap. Si tens una novetat, pots fer-la arribar a l’equip per les seves vies oficials.',label:'Escolta Beats per minut a 3Cat',url:'https://www.3cat.cat/3cat/beats-per-minut/',sources:[['Especial «Barres quilòmetre zero»','https://www.3cat.cat/3cat/barres-quilometre-zero/audio/1299587/']]},
 {id:'bombo-i-caixa',name:'Bombo i Caixa',role:'Ràdio · Pòdcast de rap',place:'Ona de Sants-Montjuïc · Barcelona',tags:['Ràdio','Pòdcast','Entrevistes'],bio:'Programa centrat en el rap en català, amb entrevistes a MCs i DJs, comentaris sobre discos i novetats de l’escena. S’emet els dijous de 20 a 21 h a Ona de Sants-Montjuïc, segons la graella de l’emissora.',note:'Recupera entrevistes i sessions. Si tens música nova o una proposta per al programa, consulta les seves xarxes.',label:'Escolta el pòdcast a iVoox',url:'https://www.ivoox.com/podcast-bombo-i-caixa_sq_f12480565_1.html',sources:[['Fitxa a Ona de Sants-Montjuïc','https://onadesants.cat/shows/bombo-i-caixa/'],['Entrevista a Poor Tràmit i Rodrigo Laviña','https://www.ivoox.com/bombo-i-caixa-programa-5x6-entrevista-audios-mp3_rf_183384548_1.html']]}
 ]},
 artists:{title:'Descobreix els artistes del fanzín',kicker:'PER A MÀNAGERS I PROGRAMADORS',items:[]}
};
const buttons=[...document.querySelectorAll('[data-mode]')],filter=document.querySelector('#filter'),cards=document.querySelector('#cards'),title=document.querySelector('#board-title'),kicker=document.querySelector('#board-kicker'),count=document.querySelector('#count'),discovery=document.querySelector('#discovery');
let mode='teams';
function node(tag,copy,cls){const n=document.createElement(tag);n.textContent=copy;if(cls)n.className=cls;return n}
function render(){
 const shown=dirs[mode].items.filter(i=>!filter.value||i.tags.includes(filter.value));
 count.textContent=mode==='artists'?'':shown.length===1?'1 fitxa':shown.length+' fitxes';
 cards.replaceChildren(...shown.map(i=>{
   const card=node('article','','card'),details=node('details',''),link=node('a',i.label,'source');
   link.href=i.url;
   if(i.id)card.id=i.id;
   if(i.photo){
     const f=node('figure','','mural-photo'),img=node('img',''),cap=node('figcaption','','work-caption'),work=node('a',i.photo.title,'work-link');
     img.src='/connexions/art/'+i.photo.file;
     img.alt=i.photo.alt;
     img.decoding='async';
     work.href=i.photo.url;
     cap.append(work,node('span',i.photo.credit,'work-credit'));
     f.append(img,cap);card.append(f);
   } else if(i.work && !i.mural){
     card.classList.add('card-visual');
     const figure=node('figure','','work-preview'),media=node('a','','work-cover'),img=node('img',''),caption=node('figcaption','','work-caption'),workLink=node('a','Veure: '+i.work.title,'work-link');
     img.src='/connexions/art/'+i.id+'.svg';img.alt='';img.width=800;img.height=360;img.decoding='async';
     media.href=i.work.url;media.tabIndex=-1;media.setAttribute('aria-hidden','true');media.append(img);
     workLink.href=i.work.url;
     caption.append(node('span','Gràfic editorial de Boomrap','work-credit'),workLink,node('span',i.work.credit,'work-credit'));
     figure.append(media,caption);card.append(figure);
   }

   details.append(node('summary',mode==='media'?'Com seguir-los?':'Què hi podria proposar?'),node('p',i.note));
   if(mode==='pros'||mode==='visual')details.append(node('p','Serveis i disponibilitat per confirmar.','flag'));
   const role=node('p',i.role,'eyebrow'),name=node('h3',i.name),place=node('p',i.place,'meta');
   if(i.logo){
     const head=node('div','','card-logo-head'),img=node('img','','card-logo'),heading=node('div','');
     img.src='/connexions/art/'+i.logo;img.alt='';img.width=84;img.height=84;img.decoding='async';
     heading.append(role,name,place);head.append(img,heading);card.append(head);
   } else card.append(role,name,place);
   card.append(node('p',i.bio));
   if(i.mural){
     const work=node('div','','mural-work'),action=node('a',i.id==='saturno'?'Veure les fotos del mural':'Veure el mural «'+i.work.title+'»','work-link');
     action.href=i.work.url;
     work.append(node('span',i.id==='saturno'?i.work.title:i.work.credit,'work-credit'),action);card.append(work);
   }
   if(i.roster)card.append(node('p',i.roster));
   card.append(details,link);
   if(i.sources?.length){
     const credits=node('details','','credits');
     credits.append(node('summary','Fonts i crèdits'));
     for(const [label,href] of i.sources){const source=node('a',label,'source');source.href=href;credits.append(source)}
     card.append(credits);
   }
   return card
 }));
}
function selectMode(next){
 mode=next;title.textContent=dirs[mode].title;kicker.textContent=dirs[mode].kicker;
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
 filter.replaceChildren(new Option('Tot',''),...[...new Set(dirs[mode].items.flatMap(i=>i.tags))].map(x=>new Option(x,x)));
 filter.closest('label').hidden=mode==='artists';count.hidden=mode==='artists';discovery.hidden=mode!=='artists';cards.hidden=mode==='artists';render();
}
buttons.forEach(b=>b.addEventListener('click',()=>selectMode(b.dataset.mode)));
filter.addEventListener('change',render);
function openHash(){
 const person=location.hash.slice(1);
 const category=person==='art-visual'?'visual':person==='professionals'?'pros':person==='mitjans'?'media':Object.keys(dirs).find(k=>dirs[k].items.some(i=>i.id===person));
 if(category){
   selectMode(category);
   requestAnimationFrame(()=>document.getElementById(person==='art-visual'||person==='mitjans'?'professionals':person)?.scrollIntoView({block:'start'}));
 } else selectMode('teams');
}
window.addEventListener('hashchange',openHash);
openHash();
