(() => {
  'use strict';
  const cities = {
  "espluga-de-francoli": {"name": "L’Espluga de Francolí", "region": "Conca de Barberà · Tarragona", "lon": 1.1034833333333334, "lat": 41.39704166666667, "offset": [-20, -20], "context": "El grup Llengua Morta ha confirmat l’Espluga de Francolí com el municipi que representa. Punt orientatiu del terme municipal.", "source": ["Posició geogràfica · Idescat", "https://www.idescat.cat/pub/?geo=mun%3A430542&id=inddt&n=4699"]},
  "vilanova-i-la-geltru": {"name": "Vilanova i la Geltrú", "region": "Garraf", "lon": 1.72645, "lat": 41.224130555555554, "offset": [-30, 20], "source": ["Posició geogràfica · Idescat", "https://www.idescat.cat/pub/?geo=mun%3A083073&id=inddt&n=4699"]},
  "olot": {"name": "Olot", "region": "Garrotxa · Girona", "lon": 2.4893055555555557, "lat": 42.183188888888886, "offset": [-50, -18], "context": "FueraD$ ha confirmat Olot com a municipi d’origen. Actualment viu a Barcelona. El punt és orientatiu, al nucli municipal.", "source": ["Posició geogràfica · Idescat", "https://www.idescat.cat/pub/?geo=mun:171143&id=inddt&n=4699"]},
  "bellcaire-d-emporda": {"name": "Bellcaire d’Empordà", "region": "Baix Empordà · Girona", "lon": 3.0949, "lat": 42.0801, "offset": [35, -10], "context": "neesound ha confirmat Bellcaire d’Empordà com el seu municipi. El punt és orientatiu, al nucli municipal.", "source": ["Nucli municipal · Getty Thesaurus of Geographic Names", "https://www.getty.edu/vow/TGNFullDisplay?english=Y&find=&nation=Cape+Verde&place=&subjectid=7346679"]},
  "lloret-de-mar": {"name": "Lloret de Mar", "region": "La Selva · Costa Brava", "lon": 2.8333, "lat": 41.7, "offset": [40, 8], "context": "Vincle històric amb l’escena de turntablism de Lloret: Skratch Comando, DJ Tillo, NoNe, DJ Swing i TiTo JuanPe. Punt orientatiu del municipi.", "source": ["Història de DJ Tillo i Skratch Comando · Lloret Gaceta", "https://lloretgaceta.com/mojiganga-vol-3-dj-tillo-desde-sus-inicios-pioneros-con-skratch-comando-hasta-llenar-estadios-con-macaco-y-su-actual-gira-con-orishas/"]},
  "sant-celoni": {"name": "Sant Celoni", "region": "Vallès Oriental", "lon": 2.4914526, "lat": 41.6895041, "offset": [110, 0], "context": "White T ha confirmat Sant Celoni com el municipi amb què s’identifica. El punt és el centre municipal.", "source": ["Centre municipal · Diputació de Barcelona", "https://do.diba.cat/data/ds/municipis/detall/08202"]},
  "mataro-maresme": {"name": "Mataró", "region": "Maresme", "lon": 2.4176895, "lat": 41.5403472, "offset": [105, 60], "context": "Mataró és el municipi amb què s’identifiquen Vanks i DJ Can. El punt és el centre municipal.", "source": ["Centre municipal · Diputació de Barcelona", "https://do.diba.cat/data/ds/municipis/detall/08121"]},
  "sants": {"name": "Sants", "region": "Sants-Montjuïc · Barcelona", "lon": 2.1355, "lat": 41.3758, "offset": [-90, -7], "context": "LADELA ha confirmat Sants com el barri amb què s’identifica i com a vincle històric del duet Faggot Hunters, ja dissolt. El punt és orientatiu, a la plaça de Sants.", "source": ["Plaça de Sants · Ajuntament de Barcelona", "https://www.barcelona.cat/nomenclator/en/sants-placa-de"]},
    "sant-esteve-de-palautordera": {"name": "Sant Esteve de Palautordera", "region": "Vallès Oriental · Baix Montseny", "lon": 2.4343426, "lat": 41.7040768, "offset": [42, 3], "context": "Sant Esteve de Palautordera és el municipi que Poggioli ha confirmat per al mapa. El punt és el centre municipal.", "source": ["Centre municipal · Diputació de Barcelona", "https://do.diba.cat/data/ds/municipis/detall/08207"]},
    "banyuls-de-la-marenda": {"name": "Banyuls de la Marenda", "region": "Rosselló · Catalunya Nord · Arxiu històric", "lon": 3.1283, "lat": 42.4818, "offset": [35, 10], "context": "Vincle històric: Ghetto Studio va néixer arran d’una trobada a la platja de Banyuls el 2011. El grup ja no està en actiu.", "source": ["Ressenya de l’EP · La Grosse Radio", "https://www.lagrosseradio.com/webzine-reggae/p75664-ghetto-studio-ep/"]},
    "sant-cugat": {"name": "Sant Cugat del Vallès", "region": "Vallès Occidental", "lon": 2.0853, "lat": 41.4706, "offset": [-57, -3], "context": "Teks Meks figura al directori musical de La Pua. El punt indica el seu vincle amb l’escena de Sant Cugat, no el lloc de naixement.", "source": ["Directori de La Pua · Ajuntament de Sant Cugat", "https://centresculturals.santcugat.cat/arxius/document/4952/arxiu/wip_directori_la_pua_v6_compressed_compressed.pdf#page=36"]},
    "sant-antoni-de-vilamajor": {name:"Sant Antoni de Vilamajor",region:"Vallès Oriental",lon:2.4012202,lat:41.6735604},
  "el-pont-de-suert": {"name": "El Pont de Suert", "region": "Alta Ribagorça", "lon": 0.7417, "lat": 42.4082, "offset": [0, -8], "context": "El Pont de Suert és el lloc d’origen que Lins EFX ha triat per al mapa."},
  "vic": {"name": "Vic", "region": "Osona", "lon": 2.255, "lat": 41.93, "offset": [-25, -32], "context": "Vic és un dels municipis d’origen dels membres de 97onzas, juntament amb Sant Hipòlit de Voltregà, Ripoll i Banyoles. El punt també situa el vincle de bibi085 amb la Plana de Vic.", "source": ["Entrevista a 97onzas · Enderrock", "https://www.enderrock.cat/edr/numero606/noticia/3905/p20"]},
  "arenys-de-mar": {"name": "Arenys de Mar", "region": "Maresme", "lon": 2.55, "lat": 41.58, "offset": [46, 19], "context": "Vinnie Kairos va néixer a Arenys de Mar. També té una trajectòria vinculada a Girona.", "source": ["Ajuntament de Blanes · perfil de Vinnie Kairos", "https://www.blanes.cat/docweb/2021-04-03-rap"]},
  "mallorca": {"name": "Mallorca", "region": "Illes Balears", "lon": 2.99, "lat": 39.68, "offset": [24, -12], "context": "Pode és un MC i productor mallorquí. El punt és insular i no indica un municipi concret.", "source": ["Pode · UEP! Mallorca", "https://uepmallorca.app/pode-publica-temps-de-flors-rap-en-catala-amb-vocacio-universal/"]},
  "sant-pere-de-ribes": {"name": "Sant Pere de Ribes", "region": "Garraf", "lon": 1.7721, "lat": 41.2622, "offset": [-8, 43], "context": "El Tingladu situa Rata EAP a Sant Pere de Ribes, al Garraf.", "source": ["Fitxa de Rata EAP · El Tingladu", "https://eltingladu.cat/portfolio/rataeap/"]},
  "montseny": {"name": "Montseny Osonenc", "region": "Osona · Massís del Montseny", "lon": 2.44, "lat": 41.78, "offset": [40, -32], "context": "Llíris de Nèrium situa el grup al Montseny Osonenc. El punt és orientatiu i no identifica cap municipi.", "source": ["Crònica del Casal Boira Baixa", "https://boirabaixa.cat/2026/06/07/tret-de-sortida-de-la-campanya-ens-costa-la-vida/"]},
    perpinya: {name: "Perpinyà", region: "Rosselló · Catalunya Nord", lon: 2.8954, lat: 42.6976},
  "valencia": {"name": "València", "region": "L’Horta · País Valencià", "lon": -0.3763, "lat": 39.4699, "offset": [12, -12], "context": "València és la ciutat que figura a la fitxa de Sociología Animal al catàleg de Valencian Music Office.", "source": ["Fitxa de Sociología Animal · Valencian Music Office", "https://www.valencianmusicoffice.com/en/artist/d312a85e-982b-4c99-9e81-576c42181522"]},
  "alacant": {
    "name": "Alacant",
    "region": "L’Alacantí",
    "lon": -0.481,
    "lat": 38.345,
    "offset": [
      0,
      5
    ]
  },
  "alpicat": {
    "name": "Alpicat",
    "region": "Segrià",
    "lon": 0.555,
    "lat": 41.665,
    "offset": [
      -36,
      -26
    ],
    "context": "Ciniko situa a Alpicat els primers anys de la seva trajectòria.",
    "source": [
      "Biografia de Ciniko",
      "https://cinikoeloctavoarte.blogspot.com/p/biografia.html"
    ]
  },
  "sant-andreu": {"name": "Sant Andreu", "region": "Barcelonès · Barcelona", "lon": 2.191, "lat": 41.435, "offset": [0, -30], "context": "Sant Andreu és el barri que AMITAPIS ha triat per al mapa. El punt és orientatiu."},
  "el-raval": {"name": "El Raval", "region": "Ciutat Vella · Barcelona", "lon": 2.1698, "lat": 41.3787, "offset": [39, 60], "context": "ES-PERA va actuar amb La Kurda i Nyest a la Rambla del Raval al Festival Raval(s) del 2022. El punt representa el vincle amb l’escena del barri.", "source": ["Festival Raval(s) 2022 · Tot Raval", "https://totraval.org/ca/projectes/festival-de-cultura-ravals-fet-la-gent-del-barri/edicions-anteriors/edicio-2022"]},
  "barcelona": {
    "name": "Barcelona",
    "offset": [-38,33],
    "region": "Barcelonès",
    "lon": 2.17,
    "lat": 41.387,
    "context": "Extraño Weys situa el projecte a Barcelona i Rodrigo Laviña està vinculat a l’escena de Sants. El punt d’Acros indica la seva trajectòria a l’escena underground de Barcelona amb Bad Candy, no el lloc de naixement.",
    "source": [
      "Vincle amb el territori",
      "https://extranoweys.bandcamp.com/track/tornem-a-les-andades"
    ]
  },
  "eivissa": {
    "name": "Eivissa",
    "region": "Illa d’Eivissa",
    "lon": 1.425,
    "lat": 38.98,
    "context": "L’illa és l’escenari d’«Eivissa», de Sr. À. El punt representa el conjunt de l’illa.",
    "source": [
      "Entrevista · ARA Balears",
      "https://www.arabalears.cat/cultura/eivissa-l-unic-territori-dels-paisos-catalans-qual-encara-li-nega-nom-catala_128_5853403.html"
    ]
  },
  "lleida": {
    "name": "Lleida",
    "region": "Segrià",
    "lon": 0.621,
    "lat": 41.617,
    "offset": [
      20,
      18
    ],
    "context": "Ainhara porta el rap i el freestyle lleidatans al micro.",
    "source": [
      "Fitxa del Sona9",
      "https://www.enderrock.cat/sona9/grup/226/ainhara"
    ]
  },
  "montgat": {
    "name": "Montgat",
    "region": "Maresme",
    "lon": 2.28,
    "lat": 41.468,
    "offset": [
      10,
      36
    ],
    "context": "Baya Baye situa a Montgat el seu macarrisme català.",
    "source": [
      "Entrevista · El Nacional",
      "https://www.elnacional.cat/ca/cultura/baya-baye-entrevista-victor-ballesteros-trap-catala-montgat_562161_102.html"
    ]
  },
  "reus": {"name": "Reus", "region": "Baix Camp · Camp de Tarragona", "lon": 1.106, "lat": 41.156, "offset": [-14, 12], "context": "Joel Prieto, de Fetitxe 13, és de Reus.", "source": ["Fetitxe 13 · COOPULA", "https://www.coopula.cat/fetitxe13/"]},
  "cardedeu": {"name": "Cardedeu", "region": "Vallès Oriental", "lon": 2.357, "lat": 41.639, "offset": [0, -55], "context": "Statu Quoniam són de Cardedeu.", "source": ["iCat · Independents", "https://radioteca.cat/p/independents_millors-moments/2025/03/19/laparador-els-de-sempre-de-statu-quoniam-sr8j0_UPPzUR8-BTLc5JUg"]},
  "premia": {
    "name": "Premià de Mar",
    "region": "Maresme",
    "lon": 2.357,
    "lat": 41.491,
    "offset": [
      38,
      -14
    ],
    "context": "Radio Rahim presenta Poor Tràmit com a raper de Premià de Mar.",
    "source": [
      "Radio Rahim · Pur",
      "https://www.radiorahim.cat/es/album/poor-tramit-pur/"
    ]
  },
  "terrassa": {
    "name": "Terrassa",
    "region": "Vallès Occidental",
    "lon": 2.01,
    "lat": 41.563,
    "offset": [
      -18,
      -18
    ],
    "context": "Aquí es va formar Hereus del Beat. Els tres MC i el DJ i productor tenen fitxa pròpia.",
    "source": [
      "Formació · Sona9",
      "https://www.enderrock.cat/noticia/28374/hip-hop-dels-anys-90-hereus-beat-al-sona9-2024"
    ]
  },
  "polinya": {"name": "Polinyà de Xúquer", "lon": -0.369, "lat": 39.196, "region": "Ribera Baixa", "context": "Polinyà de Xúquer és el poble d’Aina Nogueroles i dona nom a una cançó d’Aina Koda.", "source": ["Entrevista a Enderrock", "https://www.enderrock.cat/noticia/26610/aina-koda-hem-cuidar-poble-amb-paraula"], "offset": [15, -10]},
  "bocairent": {
    "name": "Bocairent",
    "lon": -0.61,
    "lat": 38.767,
    "region": "Vall d’Albaida",
    "context": "Reason és de Bocairent i Mistilo, de Banyeres de Mariola. Bocairent figura com a municipi de contacte del grup a Valencian Music Office.",
    "source": [
      "Vincle amb el territori",
      "https://valencianmusicoffice.com/en/artist/601a6555-3cb5-4cfa-8960-1eeb09c185c4"
    ],
    "offset": [
      -8,
      20
    ]
  },
  "palma": {
    "name": "Palma",
    "lon": 2.651,
    "lat": 39.57,
    "region": "Mallorca",
    "context": "Des de Palma, Blacktrack ha conduït el programa de música MANIFIESTO. El marcador indica la seva activitat musical.",
    "source": [
      "Vincle amb el territori",
      "https://music.amazon.com/podcasts/ff3f367a-e87d-4763-b109-dae7ce20bdb2/manifiesto"
    ]
  },
  "sabadell": {
    "name": "Sabadell",
    "offset": [15,-45],
    "lon": 2.108,
    "lat": 41.546,
    "region": "Vallès Occidental",
    "context": "El segell Propaganda pel fet! situa el grup a Sants, Sabadell i Olesa. El punt del mapa correspon a Sabadell.",
    "source": [
      "Vincle amb el territori",
      "https://ppf.cat/index.php/cat/artistes/at-versaris"
    ]
  }
};
  const events = [
    {"id": "llengua-morta-camon", "title": "Llengua Morta · Camon Fest", "date": "2027-04-02", "dateEnd": "2027-04-03", "venue": "Camon Fest · recinte pendent de confirmar", "city": "espluga-de-francoli", "note": "Festival del 2 al 3 d’abril, en homenatge a Àlex Camón. Participació confirmada pel grup; dia i hora exactes de l’actuació pendents.", "sources": [["Cartell i informació · EFMR", "https://www.efmr.cat/blog/2026/12/04/neix-a-lespluga-un-festival-per-commemorar-la-figura-de-lalex-camon/"], ["Fitxa de Llengua Morta", "https://boomrap.cat/artistes/llengua-morta"]]},
    {"id": "llengua-morta-tingladu", "title": "Llengua Morta · El Tingladu", "date": "2027-07-23", "venue": "Parc de la Torre d’Enveja", "city": "vilanova-i-la-geltru", "note": "El festival se celebra del 22 al 24 de juliol. Llengua Morta figura al cartell del divendres 23; hora pendent de confirmar.", "sources": [["Festival · El Tingladu", "https://eltingladu.cat/"], ["Cartell per dies · Fem Escena", "https://www.femescena.cat/noticies/el-tingladu-presenta-cartell-i-deixa-un-cap-de-cartell-per-a/"], ["Fitxa de Llengua Morta", "https://boomrap.cat/artistes/llengua-morta"]]},
    {"id": "white-t-poppcc", "title": "White T · POPPCC", "date": "2027-03-19", "venue": "Sala Upload", "city": "barcelona", "note": "Concert confirmat per l’artista dins del festival POPPCC. Hora, cartell complet i entrades pendents de publicació.", "sources": [["Programació de la sala (pendent d’anunci)", "https://sala-upload.com/ca/agenda/"], ["Fitxa de White T", "https://boomrap.cat/artistes/white-t"]]},
    {"id": "poggioli-laut", "title": "Poggioli · COM HO FÈIEM ABANS", "date": "2027-01-28", "time": "21:00", "venue": "LAUT", "city": "barcelona", "note": "Concert de presentació del disc confirmat per l’artista. Carrer de Vila i Vilà, 63. Consulta les entrades i les condicions d’accés.", "sources": [["Entrades i informació · Baila.fm", "https://www.baila.fm/es/evento/poggioli-com-ho-feiem-abans-barcelona-2027"], ["Programació · LAUT", "https://laut.es/concert"], ["Fitxa de Poggioli", "https://boomrap.cat/artistes/poggioli"]]},
    {
      id:'astral-radio',title:'Astral Radio + Thisorder',date:'2026-12-05',time:'01:00',
      venue:'Razzmatazz · Sala 4',city:'barcelona',
      note:'Portes la nit de divendres 4 a dissabte 5. Astral Radio, projecte nascut a Barcelona, hi punxa boom bap en vinil. Thisorder completa la nit amb jazz i funk.',
      sources:[['Cartell i projecte · Razzmatazz','https://www.salarazzmatazz.com/en/agenda/04-12-2026-astral-radio-thisorder/']]
    },
    {
      id:'urban-tactics',title:'Urban Tactics · Sofía Gabanna i convidats',date:'2026-12-05',time:'17:00',
      venue:'Underclub',city:'alacant',
      note:'De 17 a 23 h. Sofía Gabanna, formada musicalment a Barcelona, combina boom bap dels noranta amb produccions actuals. També hi actua l’MC alacantí Cres One.',
      sources:[['Cartell · Què Fas?','https://quefas.es/events/urban-tactics/'],
        ['Trajectòria i so · FiM','https://www.fim.cat/es/artistas/sofia-gabanna/']]
    }
  ,{
      id:'xinxirinxina-perpinya',title:'Xinxirinxina · Rodrigo Laviña i Poor Tràmit',date:'2026-12-11',time:'19:30',
      venue:'El Casal de Perpinyà',city:'perpinya',
      note:'Rodrigo Laviña (Extraño Weys) i Poor Tràmit, amb una actuació d’improvisació de Cheb del Grande. Entrada lliure i gratuïta.',
      sources:[['Programa · El Casal','https://www.elcasaldeperpinya.cat/xinxirinxina-cicle-de-musica-de-proximitat-al-casal-2/'],
        ['Concerts · Bankrobber','https://bankrobber.net/artist/extrano-weys/']]
    }
  ,{"id": "can-tonal", "title": "Festa de Hip Hop antirepre", "date": "2026-12-19", "time": "19:00", "venue": "Can Tonal de Vallbona", "city": "sant-antoni-de-vilamajor", "note": "El cartell anuncia el concert de comiat de Statu Quoniam, un directe d’Ainhara Marginalkrew i El Sr. A, Corroloko i una actuació de Vega Loudness. També hi haurà micro obert i grafit en directe.", "sources": [["Programa i cartell · Convoca-la", "https://bcn.convoca.la/event/festa-de-hip-hop-antirepre"]]}
  ,{"id": "fetitxe-reus", "title": "Fetitxe 13 · 15 anys · No tireu bombes a les flors", "date": "2026-12-19", "time": "21:30", "venue": "Lo Submarino", "city": "reus", "note": "Portes a les 21 h. Concert a les 21.30 h amb banda, DJ i convidats. Festa a les 23.30 h. Carrer de Granollers, 11. Anticipada 13 € · taquilla 16 €.", "poster": "assets/fetitxe-13-reus.jpg", "sources": [["Cartell complet", "assets/fetitxe-13-reus.jpg"], ["Disc còmic", "https://fetitxe13.com/"]]}
  ,{"id": "chypers-reus", "title": "Chypers: Rap One Shot &amp; Showcase", "date": "2027-02-12", "venue": "Absenta Club", "city": "reus", "note": "Mostra de rap i gravació d’un cypher en directe amb Ainhara (Marginal Krew), PKAS, Diana Chamaqueen, Ninetta i Ari Guada. Carrer d’Aleus, 2.", "sources": [["Programa i cartell · ReusRap", "https://reusrap.com/eventos1/chypers/"]]}
  ,{"id": "jaime-reas-valencia", "title": "Jaime Reas", "date": "2027-01-16", "venue": "Big Johnson’s Burger Joint", "city": "valencia", "note": "Data comunicada per l’artista. Entrada gratuïta. Carrer de Gorgos, 20. Hora pendent de confirmar.", "sources": [["Informació del local", "https://bigjohnsonsburgerjoint.com/"], ["Fitxa de Jaime Reas", "https://boomrap.cat/artistes/jaime-reas"]]}
  ,{"id": "jaime-reas-xoco-rock", "title": "Jaime Reas · Xoco Rock (no oficial)", "date": "2027-03-27", "venue": "Recinte per confirmar", "city": "bocairent", "note": "Data provisional comunicada per l’artista, encara no anunciada oficialment pel festival. Hora pendent. L’artista indica que l’entrada serà gratuïta.", "sources": [["Fitxa de Jaime Reas", "https://boomrap.cat/artistes/jaime-reas"]]}
  ];
  // The static directory uses the same documented places and events as the interactive map.
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { cities, events };
    return;
  }
  const agenda = document.getElementById('radar-content');
  const sceneMap = document.getElementById('scene-map');
  for (const [id, artist] of Object.entries(fitxes)) {
    if (artist.map === null) continue;
    const city = cities[artist.map];
    (city.people ??= []).push([id, artist.name]);
  }
  const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const upcoming = events.filter(event=>(event.dateEnd||event.date) >= today).sort((a,b)=>a.date.localeCompare(b.date));
  const months = ['GEN','FEB','MAR','ABR','MAI','JUN','JUL','AGO','SET','OCT','NOV','DES'];
  const monthFormat = new Intl.DateTimeFormat('ca-ES',{month:'long',year:'numeric',timeZone:'UTC'});
  const dayFormat = new Intl.DateTimeFormat('ca-ES',{dateStyle:'long',timeZone:'UTC'});
  const now = new Date(today + 'T12:00:00Z');
  let displayedMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  let selectedDay = '', view = 'list', layer = 'scene', selectedCity = '', enlarged = false;
  // A continuous month range covers both the archive and all announced shows.
  const monthNumber = date => Number(date.slice(0,4))*12 + Number(date.slice(5,7))-1;
  const monthDate = number => new Date(Date.UTC(Math.floor(number/12), number%12,1));
  const monthBounds = events.map(event=>monthNumber(event.date)).concat(monthNumber(today));
  const firstBoloMonth = Math.min(...monthBounds), lastBoloMonth = Math.max(...monthBounds);
  let boloMonth = monthNumber(upcoming[0]?.date || today), boloCity = '';
  const boloLabel = number => monthFormat.format(monthDate(number));
  const boloEvents = () => events.filter(event=>monthNumber(event.date)===boloMonth)
    .sort((a,b)=>a.date.localeCompare(b.date)||(a.time||'').localeCompare(b.time||''));
  const external = (url,label) => '<a href="'+url.replaceAll('&','&amp;')+'" target="_blank" rel="noopener">'+label+'</a>';

  function eventList(entries, empty, withId=true) {
    if (!entries.length) return '<p class="empty">'+empty+'</p>';
    return '<ul class="agenda-list">'+entries.map(event=>{
      const date = new Date(event.date+'T12:00:00Z');
      const end = event.dateEnd ? new Date(event.dateEnd+'T12:00:00Z') : null;
      const label = end ? dayFormat.formatRange(date,end) : dayFormat.format(date);
      const dayNumber = end ? date.getUTCDate()+'–'+end.getUTCDate() : date.getUTCDate();
      const place = cities[event.city].name+' · '+event.venue;
      const id = withId ? ' id="e-'+event.id+'"' : '';
      const poster = event.poster ? external(event.poster, '<img class="event-poster" src="'+event.poster+'" width="1080" height="1350" loading="lazy" alt="Amplia el cartell de Fetitxe 13 a Reus, 19 de desembre de 2026">') : '';
      return '<li class="event"'+id+' tabindex="-1"><time datetime="'+event.date+(event.time?'T'+event.time:'')+'" aria-label="'+label+'"><strong>'+dayNumber+'</strong>'+months[date.getUTCMonth()]+' <small>'+date.getUTCFullYear()+'</small></time><div><h3>'+event.title+'</h3><p>'+place+(event.time?' · '+event.time+' h':'')+'</p>'+(event.note?'<p class="event-note">'+event.note+'</p>':'')+poster+'</div><div class="agenda-links">'+event.sources.map(([label,url])=>external(url,label)).join('')+(withId?'<a href="#concerts-'+event.city+'">Mapa</a>':'')+'</div></li>';
    }).join('')+'</ul>';
  }
  function calendar() {
    const year = displayedMonth.getUTCFullYear(), month = displayedMonth.getUTCMonth();
    const prefix = displayedMonth.toISOString().slice(0,7);
    const monthEvents = events.filter(event=>event.date.startsWith(prefix));
    const padding = (displayedMonth.getUTCDay()+6)%7, length = new Date(Date.UTC(year,month+1,0)).getUTCDate();
    let cells = ['Dl','Dt','Dc','Dj','Dv','Ds','Dg'].map(label=>'<span>'+label+'</span>').join('')+'<span aria-hidden="true"></span>'.repeat(padding);
    for(let d=1;d<=length;d++){
      const date = new Date(Date.UTC(year,month,d)), key = date.toISOString().slice(0,10);
      const count = monthEvents.filter(event=>event.date<=key && (event.dateEnd||event.date)>=key).length;
      cells+='<button type="button" class="datebtn'+(count?' has-event':'')+'" data-day="'+key+'" aria-pressed="'+(selectedDay===key)+'" aria-label="'+dayFormat.format(date)+' · '+count+(count===1?' cita':' cites')+'"'+(count?'':' disabled')+'>'+d+(count?'<i aria-hidden="true"></i>':'')+'</button>';
    }
    const rows = selectedDay ? monthEvents.filter(event=>event.date<=selectedDay && (event.dateEnd||event.date)>=selectedDay) : monthEvents;
    return '<div class="cal"><div class="cal-head"><button class="radbtn" type="button" data-month="-1">Anterior</button><strong>'+monthFormat.format(displayedMonth)+'</strong><button class="radbtn" type="button" data-month="1">Següent</button></div><div class="cal-grid">'+cells+'</div></div><div aria-live="polite">'+eventList(rows,'No hi ha cites publicades aquest mes.')+'</div>';
  }
  function boloMapContents() {
    const rows = boloEvents();
    const keys = [...new Set(rows.map(event=>event.city))].sort((a,b)=>cities[a].name.localeCompare(cities[b].name,'ca'));
    if(!keys.includes(boloCity)) boloCity='';
    const cityCount = key=>rows.filter(event=>event.city===key).length;
    const pins = keys.map(key=>{
      const city=cities[key], point=position(city,false), count=cityCount(key);
      return '<button type="button" class="scene-pin bolo-pin" data-bolo-city="'+key+'" aria-pressed="'+(key===boloCity)+'" aria-label="'+city.name+' · '+count+(count===1?' bolo':' bolos')+'" title="'+city.name+'" style="left:'+(point.x/8)+'%;top:'+(point.y/7.2)+'%">'+count+'</button>';
    }).join('');
    const choices = keys.map(key=>'<button type="button" class="place-option" data-bolo-city="'+key+'" aria-pressed="'+(key===boloCity)+'"><span>'+cityCount(key)+'</span>'+cities[key].name+'</button>').join('');
    const heading = boloCity ? cities[boloCity].name : 'Tots els bolos del mes';
    return '<div class="scene-map-ui bolo-map-ui"><div class="map-plate"><div class="scene-mapbox" role="group" aria-label="Mapa de concerts de '+boloLabel(boloMonth)+'">'+pins+'</div><div class="map-footer"><span>Cartografia · '+external('https://www.naturalearthdata.com/','Natural Earth')+'</span><span>Nombre de bolos</span></div></div><div class="map-directory"><h3>'+rows.length+(rows.length===1?' bolo':' bolos')+' · '+keys.length+(keys.length===1?' ciutat':' ciutats')+'</h3><div class="place-list">'+choices+'</div>'+(boloCity?'<button type="button" class="radbtn bolo-all" data-bolo-city="all">Mostra tots els bolos</button>':'')+'<h3 class="bolo-list-label">'+heading+'</h3>'+eventList(boloCity?rows.filter(event=>event.city===boloCity):rows,'No hi ha bolos publicats aquest mes.',false)+'</div></div>';
  }
  function boloMap() {
    const value=boloMonth-firstBoloMonth, max=lastBoloMonth-firstBoloMonth;
    return '<div class="bolo-timeline"><div class="cal-head"><button type="button" class="radbtn" data-bolo-month="-1"'+(value===0?' disabled':'')+'>Anterior</button><strong id="bolo-month-label">'+boloLabel(boloMonth)+'</strong><button type="button" class="radbtn" data-bolo-month="1"'+(value===max?' disabled':'')+'>Següent</button></div><label class="sr-only" for="bolo-month">Mes dels bolos</label><input id="bolo-month" type="range" min="0" max="'+max+'" step="1" value="'+value+'" aria-valuetext="'+boloLabel(boloMonth)+'"'+(max===0?' disabled':'')+'><div class="bolo-range-ends"><span>'+boloLabel(firstBoloMonth)+'</span><span>'+boloLabel(lastBoloMonth)+'</span></div><p>Desplaça la barra per consultar bolos passats i futurs; toca una ciutat per filtrar-los.</p></div><div id="bolo-map-content" aria-live="polite">'+boloMapContents()+'</div>';
  }
  function updateBoloMonth(number) {
    boloMonth=Math.max(firstBoloMonth,Math.min(lastBoloMonth,number));
    boloCity='';
    const slider=document.getElementById('bolo-month');
    slider.value=String(boloMonth-firstBoloMonth);
    slider.setAttribute('aria-valuetext',boloLabel(boloMonth));
    document.getElementById('bolo-month-label').textContent=boloLabel(boloMonth);
    const prev=agenda.querySelector('[data-bolo-month="-1"]'), next=agenda.querySelector('[data-bolo-month="1"]');
    prev.disabled=boloMonth===firstBoloMonth;next.disabled=boloMonth===lastBoloMonth;
    document.getElementById('bolo-map-content').innerHTML=boloMapContents();
  }
  function renderAgenda() {
    document.querySelectorAll('[data-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.view===view)));
    agenda.innerHTML = view==='map' ? boloMap() : view==='calendar' ? calendar() : eventList(upcoming,'No hi ha concerts o sessions de rap local confirmats per als pròxims dies. Pots consultar les cites passades al calendari.');
    agenda.insertAdjacentHTML('beforeend','<p class="checked">Hores locals · Consulta les fonts de cada concert</p>');
  }

  function options() {
    return Object.keys(cities).filter(key=>layer==='scene'?cities[key].people:upcoming.some(event=>event.city===key))
      .sort((a,b)=>cities[a].name.localeCompare(cities[b].name,'ca'));
  }
  function position(city, useOffset=layer==='scene') {
    // Same equirectangular extent and 800 × 720 canvas as the Natural Earth basemap.
    const x = (city.lon+2.1)*800/8.1, y = (43.18-city.lat)*720/5.53;
    const [dx,dy] = useOffset && city.offset ? city.offset : [0,0];
    return {x,y,endX:x+dx,endY:y+dy};
  }
  function pins(keys) {
    const lines=[], buttons=[];
    keys.forEach((key,i)=>{
      const city=cities[key], point=position(city), n=String(i+1).padStart(2,'0');
      if(point.x!==point.endX || point.y!==point.endY) {
        lines.push('<line x1="'+point.x+'" y1="'+point.y+'" x2="'+point.endX+'" y2="'+point.endY+'"/><circle cx="'+point.x+'" cy="'+point.y+'" r="3"/>');
      }
      buttons.push('<button type="button" class="scene-pin" data-city="'+key+'" aria-pressed="'+(key===selectedCity)+'" aria-label="'+city.name+'" title="'+city.name+'" style="left:'+(point.endX/8)+'%;top:'+(point.endY/7.2)+'%">'+n+'</button>');
    });
    return '<svg class="pin-lines" aria-hidden="true" viewBox="0 0 800 720">'+lines.join('')+'</svg>'+buttons.join('');
  }
  function details() {
    if(!selectedCity) return '';
    const city=cities[selectedCity];
    const head='<p class="map-region">'+city.region+'</p><h3>'+city.name+'</h3>';
    if(layer==='shows') return head+eventList(upcoming.filter(event=>event.city===selectedCity),'Sense pròximes cites.',false);
    const people=city.people.map(([id,name])=>'<a href="#'+id+'" data-person="'+id+'">'+name+'</a>').join('');
    return head+'<div class="credits">'+people+'</div><p>'+city.context+'</p>'+(city.source ? external(city.source[1],city.source[0]) : '');
  }
  function renderMap() {
    if(!sceneMap) return;
    const keys=options();
    if(!keys.includes(selectedCity)) selectedCity='';
    const choices=keys.map((key,i)=>'<button type="button" class="place-option" data-city="'+key+'" aria-pressed="'+(key===selectedCity)+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+cities[key].name+'</button>').join('');
    const emptyMessage = layer==='shows' && !keys.length ? '<p class="empty">Sense concerts o sessions de rap local confirmats. Consulta les dates passades al calendari.</p>' : '';
    const layerBtn=(id,label)=>'<button class="radbtn" type="button" data-map-layer="'+id+'" aria-pressed="'+(id===layer)+'">'+label+'</button>';
    sceneMap.innerHTML='<div class="layers">'+layerBtn('scene','Artistes')+layerBtn('shows','Concerts')+'</div><div class="scene-map-ui"><div class="map-plate"><div class="map-scroll" tabindex="0" aria-label="Mapa desplaçable"><div class="scene-mapbox'+(enlarged?' is-large':'')+'" role="group" aria-label="Mapa dels Països Catalans">'+pins(keys)+'</div></div><div class="map-footer"><span>Cartografia · '+external('https://www.naturalearthdata.com/','Natural Earth')+'</span><button type="button" data-map-zoom aria-pressed="'+enlarged+'">'+(enlarged?'Redueix':'Amplia')+' el mapa</button></div></div><div class="map-directory"><h3>'+ (layer==='scene'?'Localitzacions artístiques':'Ciutats amb concert')+'</h3><div class="place-list">'+emptyMessage+choices+'</div><div class="map-desc" aria-live="polite">'+details()+'</div></div></div>';
  }

  function reveal(element) {
    if(!element) return;
    let ancestor=element.parentElement;
    while(ancestor) {
      if(ancestor.tagName==='DETAILS') ancestor.open=true;
      ancestor=ancestor.parentElement;
    }
  }
  function route(scroll=true) {
    const originalHash=location.hash.slice(1);
    const hash=originalHash==='mapa-mataro'?'mapa-el-pont-de-suert':originalHash;
    if(hash.startsWith('e-')){
      const event=events.find(item=>item.id===hash.slice(2));
      if(!event) return;
      view=(event.dateEnd||event.date)<today?'calendar':'list';
      if(view==='calendar'){
        selectedDay=event.date;
        displayedMonth=new Date(event.date.slice(0,7)+'-01T00:00:00Z');
      }
      reveal(agenda);
      renderAgenda();
      if(scroll) document.getElementById(hash)?.scrollIntoView({block:'center'});
    } else if(hash==='mapa' || hash.startsWith('mapa-') || hash.startsWith('concerts-')){
      if(!sceneMap) return;
      const key=hash.includes('-') ? hash.slice(hash.indexOf('-')+1) : '';
      if(key && !Object.hasOwn(cities,key)) return;
      layer=hash.startsWith('concerts-')?'shows':'scene';
      selectedCity=key || '';
      reveal(sceneMap);
      renderMap();
      if(scroll) document.getElementById('mapa')?.scrollIntoView({block:'start'});
    } else if(hash==='agenda' || hash==='agenda-mapa'){
      if(hash==='agenda-mapa'){view='map';renderAgenda();}
      reveal(agenda);
      if(scroll) document.getElementById('agenda')?.scrollIntoView({block:'start'});
    }
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-view],[data-month],[data-day],[data-map-layer],[data-city],[data-map-zoom],[data-open-event],[data-bolo-month],[data-bolo-city]');
    if(!button) return;
    const data=button.dataset;
    if(data.openEvent){
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey) return;
      event.preventDefault();
      location.hash='e-'+data.openEvent;
    } else if(data.boloMonth){
      updateBoloMonth(boloMonth+Number(data.boloMonth));
    } else if(data.boloCity){
      boloCity=(data.boloCity==='all'||data.boloCity===boloCity)?'':data.boloCity;
      const isPin=button.classList.contains('bolo-pin');
      const container=document.getElementById('bolo-map-content');
      container.innerHTML=boloMapContents();
      container.querySelector((isPin?'.bolo-pin':'.place-option')+'[data-bolo-city="'+data.boloCity+'"]')?.focus({preventScroll:true});
    } else if(data.view){
      view=data.view;renderAgenda();
    } else if(data.month || data.day){
      if(data.month){
        displayedMonth=new Date(Date.UTC(displayedMonth.getUTCFullYear(),displayedMonth.getUTCMonth()+Number(data.month),1));
        selectedDay='';
      } else {
        selectedDay=selectedDay===data.day?'':data.day;
      }
      renderAgenda();
      agenda.querySelector(data.month?'[data-month="'+data.month+'"]':'[data-day="'+data.day+'"]')?.focus({preventScroll:true});
    } else {
      const wasPin=button.classList.contains('scene-pin');
      const scroller=sceneMap.querySelector('.map-scroll');
      const left=scroller.scrollLeft, top=scroller.scrollTop;
      let focus;
      if(data.mapLayer){
        layer=data.mapLayer;selectedCity='';
        focus='[data-map-layer="'+layer+'"]';
      } else if(data.city){
        selectedCity=data.city;
        focus=(wasPin?'.scene-pin':'.place-option')+'[data-city="'+selectedCity+'"]';
      } else {
        enlarged=!enlarged;focus='[data-map-zoom]';
      }
      renderMap();
      sceneMap.querySelector('.map-scroll').scrollTo(left,top);
      sceneMap.querySelector(focus)?.focus({preventScroll:true});
    }
  });
  document.addEventListener('input',event=>{
    if(event.target.id==='bolo-month' && view==='map'){
      updateBoloMonth(firstBoloMonth+Number(event.target.value));
    }
  });
  window.addEventListener('hashchange',()=>route());
  renderAgenda();
  renderMap();
  route();
})();
