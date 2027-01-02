'use strict';

const fitxes = {
  "llengua-morta": {"name": "Llengua Morta", "role": "Grup · Rap i fusió en català", "place": "L’Espluga de Francolí (Conca de Barberà)", "map": "espluga-de-francoli", "work": "Plorant roselles, cantant desastres (2026)", "song": "L’últim romàntic", "listenUrl": "https://open.spotify.com/track/6qEN9eyKOGs9fGbYiO8tFb", "why": "Llengua Morta és un trio de rap i fusió de l’Espluga de Francolí. El grup reivindica les arrels locals, el teixit social i el compromís amb el territori. El 2026 va debutar amb «Plorant roselles, cantant desastres», un disc de deu cançons en català que combina versos punyents i tornades melòdiques. Ens han escollit «L’últim romàntic», el tema que obre el disc i que els identifica.", "links": [["Web oficial", "https://www.llenguamorta.cat/"], ["Entrevista · Enderrock", "https://www.enderrock.cat/edr/numero606/noticia/3902"], ["Camon Fest · 2 i 3 d’abril", "https://boomrap.cat/agenda#llengua-morta-camon"], ["El Tingladu · 23 de juliol", "https://boomrap.cat/agenda#llengua-morta-tingladu"]]},
  "fuerads": {"name": "FueraD$", "role": "MC · Rap en català", "place": "Olot (Garrotxa) · resident a Barcelona", "map": "olot", "work": "Passeig Marítim (2025) · amb Vinnie Kairos", "song": "Ni una engruna", "listenUrl": "https://open.spotify.com/track/0VaaeLaFzynmaIB51jtzXV", "why": "FueraD$ és un MC d’Olot que actualment viu a Barcelona i forma part del col·lectiu La Zipera Records. La seva proposta combina rap, bases drumless i influències del jazz. Ens recomana «Ni una engruna», el tema que comparteix amb Vinnie Kairos dins de «Passeig Marítim» (Radio Rahim Records, 2025).", "credits": ["vinnie-kairos"], "links": [["Ni una engruna · Apple Music", "https://music.apple.com/es/album/ni-una-engruna/1790449261?i=1790449262"], ["FueraD$ a TikTok · @fuerads", "https://www.tiktok.com/@fuerads"], ["Trajectòria · Paral·lel 62", "https://paral-lel62.cat/programacio/fuerad-parallel62-2026-cat/"]]},
  "neesound": {"name": "neesound", "role": "Rap en català · altres estils", "place": "Bellcaire d’Empordà (Baix Empordà)", "map": "bellcaire-d-emporda", "work": "POBLE · Soja (2026)", "song": "POBLE", "listenUrl": "https://www.youtube.com/watch?v=hwnlFCDMjKI", "why": "neesound és un artista de Bellcaire d’Empordà. El 2026 ha publicat «Soja» i «POBLE», dos temes en català. La seva proposta explora altres formes de rap, més enllà del boom bap clàssic. A Boomrap.cat ens agrada descobrir la diversitat del rap en català i dels Països Catalans.", "extraTracks": [{"key": "neesound-soja", "song": "Soja", "listenUrl": "https://www.youtube.com/watch?v=71_huqHVApc"}], "links": [["Canal de neesound · YouTube", "https://www.youtube.com/@neesound"], ["Discografia · Apple Music", "https://music.apple.com/us/artist/neesound/1807142263"]]},
  "bader": {
    "name": "Bader", "role": "Rap en català", "place": null, "map": null,
    "work": "Moisès · FIRECRACKER (2026)", "song": "Moisès",
    "listenUrl": "https://music.amazon.es/albums/B0HW8SD4BK",
    "why": "Vam descobrir en Bader a TikTok i hem triat «Moisès» per presentar-lo a Boomrap.cat. El va publicar el 21 de desembre de 2026, disset dies després de «FIRECRACKER». Tots dos senzills porten el segell CabrenysRecords.",
    "extraTracks": [{"key": "bader-firecracker", "song": "FIRECRACKER", "listenUrl": "https://music.amazon.es/albums/B0HSM7NFX7"}],
    "links": [["Bader a TikTok · @bader_vm", "https://www.tiktok.com/@bader_vm"]]
  },
  "dj-tillo": {"name": "DJ Tillo", "role": "DJ · Scratch i turntablism", "work": "Incredible DJ’s · arxiu de Skratch Comando", "song": "Intro DJ Tillo en Directo", "listenUrl": "https://music.apple.com/es/album/incredible-djs/272159979?i=272160134", "why": "Pioner del turntablism de Lloret de Mar i fundador de Skratch Comando. Va competir al DMC, on va ser campió de Catalunya i subcampió estatal, i ha treballat amb artistes com Arianna Puello, Macaco i Orishas. El 2009, va fer els scratches de les veus de la sintonia original de «La competència» (RAC1) i els separadors del programa per a la publicitat. Recuperem la seva intro en directe al disc Incredible DJ’s com a peça d’arxiu; la tria de material actual queda oberta.", "credits": ["skratch-comando", "dj-marc", "none", "tito-juanpe"], "links": [["DJ Tillo · Trasnosound", "https://www.trasnosound.com/artists/dj-tillo-2/"], ["Entrevista · Lloret Gaceta", "https://lloretgaceta.com/mojiganga-vol-3-dj-tillo-desde-sus-inicios-pioneros-con-skratch-comando-hasta-llenar-estadios-con-macaco-y-su-actual-gira-con-orishas/"], ["Entrevista a Skratch Comando (2001)", "https://www.lafactoriadelritmo.com/skratch-comando/habilidad-en-los-platos/"], ["«La competència» · aniversari de RAC1 (2025)", "https://www.rac1.cat/univers-rac1/25-aniversari/20250508/256366/25-anys-oscar-andreu-dalmau-oscars-competencia.amp.html"], ["DJ Tillo i TiTo JuanPe · Vestax al Sónar 2010", "https://www.youtube.com/watch?v=r7msBp4k8mg"]], "section": "djs", "place": "Lloret de Mar (la Selva)", "map": "lloret-de-mar", "locationSource": "https://lloretgaceta.com/mojiganga-vol-3-dj-tillo-desde-sus-inicios-pioneros-con-skratch-comando-hasta-llenar-estadios-con-macaco-y-su-actual-gira-con-orishas/", "styleSource": "https://www.lafactoriadelritmo.com/skratch-comando/habilidad-en-los-platos/"},
  "none": {"name": "NoNe", "role": "DJ · Scratch i producció", "work": "Incredible DJ’s · arxiu de Skratch Comando", "song": "Intro DJ None 2049", "listenUrl": "https://music.apple.com/es/album/incredible-djs/272159979?i=272160036", "why": "DJ i productor vinculat a Lloret de Mar. Forma part de la formació de Skratch Comando documentada el 2001 amb DJ Tillo i DJ Swing. A Incredible DJ’s se li acrediten scratches, producció i bateria. La seva trajectòria també explora l’electrònica experimental amb Andropunk Records. Aquesta és una fitxa editorial amb una referència d’arxiu.", "credits": ["skratch-comando", "dj-tillo", "dj-marc", "tito-juanpe"], "links": [["Entrevista a Skratch Comando (2001)", "https://www.lafactoriadelritmo.com/skratch-comando/habilidad-en-los-platos/"], ["Crèdits d’Incredible DJ’s", "https://www.allmusic.com/album/incredible-djs-mw0000216841"], ["Music & Friends · None", "https://www.cesco.dev/music-friends?lang=ca"], ["TiTo JuanPe amb DJ NoNe · Simbolizing the elements (2013)", "https://calacarmenestudio.bandcamp.com/track/simbolizing-the-elements-feat-dj-none"]], "section": "djs", "place": "Lloret de Mar (la Selva)", "map": "lloret-de-mar", "locationSource": "https://lloretgaceta.com/mojiganga-vol-3-dj-tillo-desde-sus-inicios-pioneros-con-skratch-comando-hasta-llenar-estadios-con-macaco-y-su-actual-gira-con-orishas/", "styleSource": "https://www.lafactoriadelritmo.com/skratch-comando/habilidad-en-los-platos/"},
  "dj-marc": {"name": "DJ Swing", "role": "DJ · Scratch i turntablism", "work": "Incredible DJ’s · arxiu de Skratch Comando", "song": "Intro DJ Marc Live", "listenUrl": "https://music.apple.com/es/album/incredible-djs/272159979?i=272160030", "why": "DJ Swing, vinculat a l’escola de plats de Lloret de Mar, és membre de Skratch Comando a la formació documentada el 2001. En aquella entrevista explica la seva trajectòria amb 7 Notas 7 Colores i el treball del grup als plats. Al disc Incredible DJ’s se li acrediten scratches i producció. Recuperem una de les seves intros en directe com a referència d’arxiu.", "credits": ["skratch-comando", "dj-tillo", "none", "tito-juanpe"], "links": [["Entrevista a Skratch Comando (2001)", "https://www.lafactoriadelritmo.com/skratch-comando/habilidad-en-los-platos/"], ["Crèdits d’Incredible DJ’s", "https://www.allmusic.com/album/incredible-djs-mw0000216841"], ["Perfil de DJ Swing · Mixcloud", "https://www.mixcloud.com/djswing/"]], "section": "djs", "place": "Lloret de Mar (la Selva)", "map": "lloret-de-mar", "locationSource": "https://lloretgaceta.com/mojiganga-vol-3-dj-tillo-desde-sus-inicios-pioneros-con-skratch-comando-hasta-llenar-estadios-con-macaco-y-su-actual-gira-con-orishas/", "styleSource": "https://www.lafactoriadelritmo.com/skratch-comando/habilidad-en-los-platos/"},
  "skratch-comando": {"name": "Skratch Comando", "role": "Col·lectiu · Arxiu de turntablism", "work": "Turntablist Invasion (1999) · Incredible DJ’s (2001)", "song": "Lloret Connection", "listenUrl": "https://music.apple.com/es/album/incredible-djs/272159979?i=272160035", "why": "Col·lectiu de turntablism nascut a l’escena de Lloret de Mar. Turntablist Invasion (1999) i Incredible DJ’s documenten una etapa en què els plats prenen el paper d’instrument. El 2001 una entrevista documenta la formació DJ Swing, DJ Tillo i DJ None; l’edició nord-americana d’Incredible DJ’s arribà el 2002. En una etapa posterior, TiTo JuanPe va formar part del col·lectiu entre 2005 i 2017, segons la seva biografia. Aquesta fitxa recupera la memòria del col·lectiu, sense anunciar una formació actual.", "credits": ["dj-marc", "dj-tillo", "none", "tito-juanpe"], "links": [["Entrevista a Skratch Comando (2001)", "https://www.lafactoriadelritmo.com/skratch-comando/habilidad-en-los-platos/"], ["Incredible DJ’s · catàleg Boa / Altafonte", "https://audiomack.com/skratch-comando/album/incredible-djs-4419149"], ["Crèdits i edicions del disc", "https://www.allmusic.com/album/incredible-djs-mw0000216841"], ["Història del grup · Lloret Gaceta", "https://lloretgaceta.com/mojiganga-vol-3-dj-tillo-desde-sus-inicios-pioneros-con-skratch-comando-hasta-llenar-estadios-con-macaco-y-su-actual-gira-con-orishas/"], ["Skratch Comando · vídeo de 2010", "https://www.youtube.com/watch?v=pJW-u5MyVJA"]], "section": "djs", "place": "Lloret de Mar (la Selva)", "map": "lloret-de-mar", "locationSource": "https://lloretgaceta.com/mojiganga-vol-3-dj-tillo-desde-sus-inicios-pioneros-con-skratch-comando-hasta-llenar-estadios-con-macaco-y-su-actual-gira-con-orishas/", "styleSource": "https://www.lafactoriadelritmo.com/skratch-comando/habilidad-en-los-platos/"},
  "tito-juanpe": {"name": "TiTo JuanPe", "role": "DJ · Turntablism i producció", "work": "Release Me · discografia", "song": "Release Me (àlbum)", "listenUrl": "https://music.apple.com/es/album/release-me/1454808092", "why": "TiTo JuanPe és DJ, turntablista i productor musical de Lloret de Mar. Va començar a finals dels noranta, vinculat als sound systems de reggae de la zona. La seva manera d’entendre el DJing combina el hip-hop, el funk, el reggae i el dancehall amb el scratch i la improvisació. El 2008 va guanyar les finals estatal (Càceres) i internacional (Moscou) del TOP30, i va ser subcampió estatal de la DMC Supremacy. Va formar part de Skratch Comando entre 2005 i 2017 i de Y-MEN, projecte de rap de Lloret amb Chester. També ha col·laborat en directe amb Arianna Puello, Rapsusklei i Lenacay. Com a productor ha publicat treballs com The Bastard’e, Scratch Vision, Release Me i Rage. Actualment també comparteix els seus coneixements de scratch i producció musical. Biografia facilitada per l’artista.", "credits": ["skratch-comando", "dj-tillo", "dj-marc", "none"], "links": [["Cala Carmen Studio · catàleg i biografia", "https://calacarmenestudio.bandcamp.com/"], ["Release Me · Apple Music", "https://music.apple.com/us/album/release-me/1454808092"], ["Canal de YouTube de TiTo JuanPe", "https://www.youtube.com/@TitoJuanPe"], ["Skratch Comando · vídeo de 2010", "https://www.youtube.com/watch?v=pJW-u5MyVJA"], ["TiTo JuanPe i DJ Tillo · Vestax al Sónar 2010", "https://www.youtube.com/watch?v=r7msBp4k8mg"], ["Simbolizing the elements (feat. DJ NoNe) · Scratch Vision (2013)", "https://calacarmenestudio.bandcamp.com/track/simbolizing-the-elements-feat-dj-none"]], "section": "djs", "place": "Lloret de Mar (la Selva)", "map": "lloret-de-mar", "locationSource": "https://calacarmenestudio.bandcamp.com/", "styleSource": "https://calacarmenestudio.bandcamp.com/"},
  "dj-can": {"name": "DJ Can", "role": "DJ · Scratch i turntablism", "section": "djs", "place": "Mataró (Maresme)", "map": "mataro-maresme", "work": "Molts Motius (2021) · scratches", "song": "Molts Motius · Acros i Lágrimas de Sangre (scratches)", "listenUrl": "https://www.youtube.com/watch?v=9ySO7rWLxhQ", "styleSource": "https://guspira.net/ca/acros-i-lagrimas-de-sangre-molts-motius/", "why": "DJ Can és DJ i especialista en scratch vinculat a l’escena de Mataró. El 2018 va ser anunciat amb Ronin Gryn al concert d’homenatge a MC Prome a la Sala Clap; també figura a la programació de la 0830X Block Party de Mataró (2022, 2024 i 2025). A «Molts Motius» (Acros i Lágrimas de Sangre, 2021) els scratches són de DJ Can i la producció de Class Beats. El 2025 signa els scratches de quatre temes del disc «Pintando Emociones», de RBO i Deofi Al Vesre.", "credits": ["acros"], "links": [["Crèdits · Molts Motius · Guspira", "https://guspira.net/ca/acros-i-lagrimas-de-sangre-molts-motius/"], ["0830X Block Party (2022) · Ajuntament de Mataró", "https://www.mataro.cat/ca/actualitat/noticies/2022/mataro-organitza-la-0830x-block-party-amb-actuacions-i-demostracions-artistiques-de-joves"], ["0830X Block Party (2024) · Ajuntament de Mataró", "https://www.mataro.cat/ca/actualitat/agenda/0830x-block-party-2"], ["0830X Block Party (2025) · Ajuntament de Mataró", "https://www.mataro.cat/ca/actualitat/agenda/0830x-block-party-3"], ["Homenatge a MC Prome (2018) · Ajuntament de Mataró", "https://www.mataro.cat/ca/actualitat/agenda/2018/concert-homenatge-a-mc-prome-01-06-2018"], ["Pintando Emociones (2025) · Bandcamp", "https://taller513.bandcamp.com/album/pintando-emociones"], ["DJ Can · Instagram", "https://www.instagram.com/djcanhiphop/"], ["DJ Can · TikTok", "https://www.tiktok.com/@canoneng"]]},
  "white-t": {"name": "White T", "role": "MC · Rap en català", "place": "Sant Celoni", "map": "sant-celoni", "work": "Softrockers II: Violència Lírica (2026)", "song": "Flow 1900", "listenUrl": "https://matalamusicarecords.bandcamp.com/track/flow-1900", "bandcamp": 3991313071, "styleSource": "https://matalamusicarecords.bandcamp.com/album/softrockers-ii-viol-ncia-l-rica", "why": "White T és el projecte de Marc Tàpies, MC i fundador del segell Mata la Música Records. Per a Boomrap.cat ha triat «Flow 1900», de Softrockers II: Violència Lírica (6 de juliol de 2026), una peça que va escriure pensant en Quico Sabaté. Sant Celoni és el municipi amb què s’identifica per la seva història familiar. Lletra, gravació, mescla i màster: White T; beat: Scarface Beatz.", "links": [["Àlbum i crèdits · Bandcamp", "https://matalamusicarecords.bandcamp.com/album/softrockers-ii-viol-ncia-l-rica"], ["White T · Everything I Do (vols. 1 & 2)", "https://empty6pack.bandcamp.com/album/everything-i-do-vols-1-2"]]},
  "vanks": {"name": "Vanks", "role": "MC · Rap i freestyle", "place": "Mataró", "map": "mataro-maresme", "work": "8 Mesos Sense Carnet (2026) · UVUIAVUI (2026)", "song": "UVUIAVUI", "listenUrl": "https://www.youtube.com/watch?v=mQXGaPzKIt0", "locationSource": "https://www.tvmataro.cat/cultura/que-fer-aquest-cap-de-setmana-nemfest-i-els-30-anys-dels-capgrossos-de-mataro", "styleSource": "https://rattio.es/vanks/cd-8-mesos-sense-carnet/", "why": "Vanks és un MC de Mataró que va començar a pujar als escenaris a través del freestyle. Campió de Catalunya Freestyle 2026, el mateix any publica el seu primer disc, «8 Mesos Sense Carnet», produït per Acid Lemon. L’artista ens ha facilitat els enllaços al disc i al seu últim vídeo, «UVUIAVUI», i el retrat de la fitxa. «UVUIAVUI» és un senzill de Vanks i bby bdass (Guspira Records, 4 de desembre de 2026). Ha confirmat Mataró com la localitat amb què s’identifica.", "extraTracks": [{"key": "vanks-disc", "song": "8 Mesos Sense Carnet (disc complet · enllaç de Vanks)", "listenUrl": "https://www.youtube.com/watch?v=FRPHJsHwnyY&t=518s"}], "links": [["Àlbum complet des de l’inici · YouTube", "https://www.youtube.com/watch?v=FRPHJsHwnyY"], ["Vanks · canal oficial", "https://www.youtube.com/@Vanksss_"], ["Crèdits de «UVUIAVUI» · Amazon Music", "https://music.amazon.es/tracks/B0HSFZ3L4T"], ["Edició en CD i crèdit de producció · Rattio", "https://rattio.es/vanks/cd-8-mesos-sense-carnet/"]]},
  "ladela": {"name": "LADELA", "role": "MC i productora", "place": "Sants (Barcelona)", "map": "sants", "work": "Goita quin goig (2025)", "song": "Goita quin goig", "listenUrl": "https://ladela.bandcamp.com/track/goita-quin-goig", "bandcamp": 2017845759, "styleSource": "https://ladela.bandcamp.com/album/goita-quin-goig", "why": "LADELA és una MC i productora de Sants. El seu recorregut en el rap comença el 2019; el 2022 publica amb Jon Haise «Adob pel Fruit Bord», l’EP del duet de Sants Faggot Hunters (Fggt Hntrs), actualment dissolt. Per a Boomrap.cat ha triat «Goita quin goig», un homenatge a les seves amigues, en versió original i remix. Crèdits del senzill: lletra i veu de LADELA, producció de P Jaguar, segones veus, gravació i mescla de Lisa Paul a Jabalina Studios, màster de La Cupula Music.", "extraTracks": [{"key": "ladela-remix", "song": "Goita quin goig (remix)", "listenUrl": "https://ladela.bandcamp.com/track/goita-quin-goig-remix", "bandcamp": 3493012346}], "links": [["Senzill complet · YouTube (enllaç facilitat per LADELA)", "https://youtube.com/playlist?list=OLAK5uy_k56u5r041dJs1mjoKSu6vvBd9wvBIJuMk&si=qmNTmN6rhsapoVRX"], ["LADELA · Enllaços oficials", "https://tr.ee/x8VXD8HoLH"], ["Senzill i crèdits · Bandcamp", "https://ladela.bandcamp.com/album/goita-quin-goig"], ["Fggt Hntrs · EP complet a YouTube", "https://youtu.be/ZmJxvPrPsdE?si=QMT0TAYr-OsI0t4B"]], "credits": ["faggot-hunters"]},
  "faggot-hunters": {"name": "Faggot Hunters", "role": "Arxiu històric · duet de rap", "place": "Sants (Barcelona) · vincle històric", "map": "sants", "work": "Adob pel Fruit Bord (EP, 2022)", "song": "Adob pel Fruit Bord (EP complet)", "listenUrl": "https://www.youtube.com/watch?v=ZmJxvPrPsdE", "styleSource": "https://www.enderrock.cat/noticia/24621/ludwig-band-miki-nunez-mariona-escoda-pawn-gang-entre-novetats-setmana", "credits": ["ladela"], "why": "Faggot Hunters (Fggt Hntrs) va ser un duet de rap de Sants format per LADELA i Jon Haise. El 25 de juny de 2022 van publicar «Adob pel Fruit Bord», un EP de cinc temes. LADELA ens confirma que el duet ja no està en actiu i ens ha facilitat l’enllaç a l’EP complet. Fitxa històrica, no formació en actiu.", "links": [["EP · vídeo facilitat per LADELA", "https://youtu.be/ZmJxvPrPsdE?si=QMT0TAYr-OsI0t4B"], ["EP · Apple Music", "https://music.apple.com/mx/album/adob-pel-fruit-bord-ep/1630132774"], ["Fggt Hntrs · enllaços oficials", "https://linktr.ee/faggothunters"]]},
  "poggioli": {"name": "Poggioli", "role": "Rap · pop i indie", "place": "Sant Esteve de Palautordera", "map": "sant-esteve-de-palautordera", "work": "COM HO FÈIEM ABANS (2026)", "song": "NO EM PODEN", "listenUrl": "https://music.apple.com/es/album/no-em-poden/6812376686?i=6812376939", "locationSource": "https://www.enderrock.cat/noticia/31929/poggioli-no-nom-lluitem-fer-nos-lloc-industria-tamb-lluitem-cantar-catala", "styleSource": "https://www.delirics.cat/post/poggioli-presenta-com-ho-feiem-abans-el-disc-que-celebra-la-creativitat-la-m%C3%BAsica-i-la-joventut", "why": "Poggioli és el projecte de Miquel Lloret, de Sant Esteve de Palautordera. El disc «COM HO FÈIEM ABANS» (Delirics, 2026), produït per Galgo Lento i Marc Gelabert, connecta el rap amb el pop i l’indie. L’artista ens recomana «NO EM PODEN» i «DEIXARÉ DE PENSAR EN TU», amb Rodi Li!, i ens ha confirmat la localitat amb què s’identifica.", "credits": ["marti"], "extraTracks": [{"key": "poggioli-deixare", "song": "DEIXARÉ DE PENSAR EN TU (amb Rodi Li!)", "listenUrl": "https://music.apple.com/es/album/deixar%C3%A9-de-pensar-en-tu/6812376686?i=6812376694"}], "links": [["«DEIXARÉ DE PENSAR EN TU» · videoclip oficial", "https://music.apple.com/us/music-video/deixar%C3%A9-de-pensar-en-tu/6813040493"], ["Àlbum · Apple Music", "https://music.apple.com/us/album/com-ho-f%C3%A8iem-abans/6812376686"], ["Fitxa del projecte · The Indian Runners", "https://theindianrunners.com/grups/poggioli/"], ["Presentació del disc · 28 de gener", "https://www.baila.fm/es/evento/poggioli-com-ho-feiem-abans-barcelona-2027"]]},
  "ghetto-studio": {"name": "Ghetto Studio", "role": "Arxiu històric · reggae i hip-hop", "place": "Banyuls de la Marenda · vincle històric", "map": "banyuls-de-la-marenda", "song": "Caurà (demo)", "work": "Caurà · Sona9 (2017); Ghetto Studio (EP, 2018)", "listenUrl": "https://www.enderrock.cat/sona9/grup2017/67/ghetto/studio", "locationSource": "https://www.lagrosseradio.com/webzine-reggae/p75664-ghetto-studio-ep/", "styleSource": "https://tvghettostudio.wixsite.com/ghettostudio/bio", "why": "Ghetto Studio va sorgir l’estiu del 2011 d’una trobada musical a la platja de Banyuls de la Marenda. La formació va barrejar reggae amb influències de hip-hop, pop i rock, cantant en català i francès, i va actuar al circuit de Perpinyà. «Caurà» obre el seu EP autoeditat de 2018; aquí n'enllacem la maqueta de Sona9 de 2017. Lletra i composició de «Caurà»: Julien Leone. Ens confirma que el grup ja no existeix, tot i que encara toca amb els mateixos músics i ara fan un altre tipus de música, amb interès pel reggae. Fitxa històrica, no formació en actiu.", "links": [["«Caurà» en directe · Elmediator", "https://www.lagrosseradio.com/webzine-reggae/p75664-ghetto-studio-ep/"], ["Ghetto Studio · Sona9", "https://www.enderrock.cat/sona9/grup2017/67/ghetto/studio"], ["Julien Leone · Projecte actual", "https://beacons.ai/julienleone"]]},
  "amitapis": {"name": "AMITAPIS", "role": "Rap", "place": "Sant Andreu (Barcelona)", "map": "sant-andreu", "work": "PUM PUM", "song": "PUM PUM", "listenUrl": "https://open.spotify.com/track/7GijGAwF73vjk3tFUftHpL", "why": "AMITAPIS és del barri de Sant Andreu, a Barcelona. «PUM PUM» és el tema que ens ha passat per donar-se a conèixer a Boomrap.cat.", "links": [["«PUM PUM» a YouTube", "https://www.youtube.com/watch?v=aQbU0CoDejc"]]},
  "bibi085": {"name": "bibi085", "role": "Rap en català", "place": "Plana de Vic", "map": "vic", "work": "ANTIPERICO (2026)", "song": "ANTIPERICO", "listenUrl": "https://music.apple.com/es/album/antiperico/6800171993?i=6800171994", "locationSource": "https://www.bibi085.cat/", "styleSource": "https://music.apple.com/us/album/antiperico-single/6800171993", "why": "bibi085 fa rap en català des de la Plana de Vic, amb un so que s’acosta al trap. El 2026 publica el senzill «ANTIPERICO» amb Cuina Catalana Records. És el tema que ell mateix ens recomana per descobrir-lo.", "links": [["bibi085 · Web oficial", "https://www.bibi085.cat/"], ["bibi085 a la Jazz Cava de Vic", "https://agenda.el9nou.cat/e/concert-de-bibi085?dates=2026-12-04%2Ba%2B2026-12-11"]]},
  "jaime-reas": {"name": "Jaime Reas", "role": "MC i productor", "place": "Bocairent", "map": "bocairent", "work": "Lliure Albir (2026)", "song": "Senya", "bandcamp": 1161382527, "listenUrl": "https://remedymusicvlc.bandcamp.com/track/07-senya", "locationSource": "https://beatvalencia.com/les-noves-veus-de-la-musica-valenciana-jaime-reas/", "styleSource": "https://remedymusicvlc.bandcamp.com/album/jaime-reas-lliure-albir", "why": "Jaime Reas, també conegut com a Reas Produce, és un MC i productor de Bocairent. Va enregistrar «Lliure Albir», el seu primer disc en solitari de rap en valencià, entre Bocairent i València. Ell mateix ens proposa començar per «Senya» i seguir amb «No s’assaja», amb Atari Hanzo.", "extraTracks": [{"key": "jaime-reas-no-sassaja", "song": "No s’assaja (amb Atari Hanzo)", "listenUrl": "https://remedymusicvlc.bandcamp.com/track/09-no-s-assaja-feat-atari-hanzo", "bandcamp": 3465919923}]},
  "es-pera": {"name": "ES-PERA", "role": "DJ i artista de rap", "place": "El Raval (Barcelona)", "map": "el-raval", "work": "RAVAL · HOOD (2020)", "song": "RAVAL · HOOD", "listenUrl": "https://www.youtube.com/watch?v=cNx15SAVUVE", "locationSource": "https://totraval.org/ca/projectes/festival-de-cultura-ravals-fet-la-gent-del-barri/edicions-anteriors/edicio-2022", "styleSource": "https://www.youtube.com/watch?v=ASFOjFZoP6I", "why": "ES-PERA és DJ i forma part de KNP amb La Kurda i Nyest. El 2022 van actuar plegats al Festival Raval(s), a la Rambla del Raval. A «RAVAL · HOOD», la producció és de VIN2000 / MMLD Studios, el beat és de VHS.ONE, els cors són de Nyest i el videoclip és d’Eric Meneses.", "links": [["«Raval Hood» · Amazon Music", "https://music.amazon.co.uk/albums/B08CRWZYHC"], ["KNP al Festival Raval(s) · Tot Raval", "https://totraval.org/ca/projectes/festival-de-cultura-ravals-fet-la-gent-del-barri/edicions-anteriors/edicio-2022"]]},
  "manyacaes": {"name": "manyacaes", "role": "Raper i productor", "place": "Alacant", "map": "alacant", "work": "manyaco360 (2025)", "song": "manyaco360", "bandcamp": 864788036, "listenUrl": "https://manyacaes.bandcamp.com/track/manyaco360", "locationSource": "https://manyacaes.bandcamp.com/music", "styleSource": "https://manyacaes.bandcamp.com/album/mots-perduts-dels-meus-avantpassats", "why": "manyacaes és el projecte del raper i productor alacantí Xavier Lago. A «mots perduts dels meus avantpassats» treballa amb mostres sonores i amb la parla del sud valencià. Per a Boomrap ha triat «manyaco360», amb mescla i màster de Carles Pascual.", "links": [["«mots perduts dels meus avantpassats» · Bandcamp", "https://manyacaes.bandcamp.com/album/mots-perduts-dels-meus-avantpassats"], ["manyacaes · Sona9", "https://www.enderrock.cat/sona9/grup2024/227/manyacaes"]]},
  "teks-meks": {"name": "Teks Meks", "role": "MC", "place": "Sant Cugat del Vallès · trajectòria", "map": "sant-cugat", "locationSource": "https://centresculturals.santcugat.cat/arxius/document/4952/arxiu/wip_directori_la_pua_v6_compressed_compressed.pdf#page=36", "work": "JOVE GAGARIN (2026)", "song": "JOVE GAGARIN", "listenUrl": "https://www.youtube.com/watch?v=h6DZqT9nApU", "styleSource": "https://www.youtube.com/watch?v=h6DZqT9nApU", "why": "Teks Meks publica «JOVE GAGARIN» després de «La vida és ara». Lletra: Teks Meks. Producció, gravació, mescla i màster: Mabreezee. Videoclip: Hazed Light (crèdit facilitat per a la fitxa).", "links": [["«JOVE GAGARIN» a Spotify", "https://open.spotify.com/track/5zYP86SN2iN4XEkicADrSc"]]},
  "lins-efx": {"name": "Lins EFX", "role": "MC i productor", "place": "El Pont de Suert", "map": "el-pont-de-suert", "work": "963 Hipertàlem", "song": "Hiroshima", "listenUrl": "https://open.spotify.com/track/00jU4HELgoGeTk0BsGyWI0", "why": "Lins EFX i Breitwieser van publicar l’LP «963 Hipertàlem» el 5 de novembre de 2026. A «Hiroshima», la lletra és de Lins EFX i la instrumental, de Breitwieser. Gravació, mescla i producció: La Zipera Records. Màster: Ivan Vizcaya.", "links": [["«Hiroshima» a Spotify", "https://open.spotify.com/track/00jU4HELgoGeTk0BsGyWI0"], ["«963 Hipertàlem» · La Zipera Records", "https://laziperarecords.com/hipertalem-963-12-vinyl-pre-order/"], ["Fitxa del disc", "https://music.amazon.es/albums/B0HPHVFGH7"]], "credits": ["vinnie-kairos"]},
  "acros": {"name": "Acros", "role": "MC i beatmaker", "place": "Barcelona · trajectòria", "map": "barcelona", "work": "Rosa de Foc (feat. DJ X-Yeah)", "song": "Rosa de foc", "listenUrl": "https://www.youtube.com/watch?v=ZHxJ19jQhFA", "locationSource": "https://www.radiorahim.cat/artista/acros/", "styleSource": "https://www.radiorahim.cat/artista/acros/", "credits": ["ciniko"], "why": "Acros fa rap hardcore en català i signa bases com a VSC. El 2015 va fundar Bad Candy, un col·lectiu que va organitzar concerts de rap a l’escena underground de Barcelona. A «Rosa de foc» firma la producció com a VSC i hi participa DJ X-Yeah.", "links": [["Videoclip oficial · ACROS VSC", "https://www.youtube.com/watch?v=ZHxJ19jQhFA"], ["Acros · Radio Rahim Records", "https://www.radiorahim.cat/artista/acros/"], ["Crèdit de DJ X-Yeah · Apple Music", "https://music.apple.com/us/artist/acros/1436429647"]]},
  "97onzas": {"name": "97onzas", "role": "Col·lectiu de rap", "place": "Vic i altres municipis", "map": "vic", "work": "Catalan Woodstock", "song": "OMMA", "locationSource": "https://www.enderrock.cat/edr/numero606/noticia/3905/p20", "styleSource": "https://www.ddgi.cat/municipis/Porqueres/CARTIPAS_WEB%20ABRIL%202026.pdf#page=14", "why": "97onzas és un col·lectiu amb membres de Vic, Sant Hipòlit de Voltregà, Ripoll i Banyoles. El 2026 publica Catalan Woodstock amb Propaganda pel Fet!, un EP que parteix del rap clàssic i s’obre a altres ritmes. «OMMA» n’és el segon tall.", "links": [["97onzas · Propaganda pel Fet!", "https://ppf.cat/index.php/cat/artistes/97onzas"], ["Entrevista al col·lectiu · Enderrock", "https://www.enderrock.cat/edr/numero606/noticia/3905/p20"]], "listenUrl": "https://music.apple.com/es/album/omma/1883695962?i=1883695968"},
  "vinnie-kairos": {"name": "Vinnie Kairos", "role": "MC i beatmaker", "place": "Arenys de Mar", "map": "arenys-de-mar", "work": "El Següent Apòstol", "song": "El Següent Apòstol", "locationSource": "https://www.blanes.cat/docweb/2021-04-03-rap", "styleSource": "https://www.radiorahim.cat/artista/vinnie-kairos/", "credits": ["hereus"], "why": "MC i beatmaker nascut a Arenys de Mar, amb una trajectòria molt lligada a Girona. El sampleig és central en la seva feina. El 2026 publica «El Següent Apòstol» amb Lins EFX i Hereus del Beat, a través de Radio Rahim Distribution.", "links": [["Vinnie Kairos · Radio Rahim Records", "https://www.radiorahim.cat/artista/vinnie-kairos/"]], "listenUrl": "https://music.apple.com/us/album/el-seg%C3%BCent-ap%C3%B2stol-single/6810307907"},
  "pode": {"name": "Pode", "role": "MC i productor", "place": "Mallorca", "map": "mallorca", "work": "Sortides i Arribades (BLACKTRACK Remix)", "song": "Sortides i Arribades (BLACKTRACK Remix)", "locationSource": "https://uepmallorca.app/pode-publica-temps-de-flors-rap-en-catala-amb-vocacio-universal/", "styleSource": "https://uepmallorca.app/pode-publica-temps-de-flors-rap-en-catala-amb-vocacio-universal/", "credits": ["blacktrack"], "why": "MC i productor mallorquí. A Temps de Flors (2025) combina el rap en català amb bases que miren al boom bap dels noranta. El 2026 publica la relectura de «Sortides i Arribades» remesclada per BLACKTRACK.", "links": [["Temps de Flors · context i crèdits", "https://uepmallorca.app/pode-publica-temps-de-flors-rap-en-catala-amb-vocacio-universal/"], ["Pode · entrevista a Rap és 1 Peix", "https://www.ivoox.com/en/un-rap-es-1-peix-15-12-25-amb-pode-audios-mp3_rf_165691931_1.html"]], "listenUrl": "https://music.apple.com/us/album/sortides-i-arribades-blacktrack-remix-single/1884207955"},
  "rata-eap": {"name": "Rata EAP", "role": "MC", "place": "Sant Pere de Ribes", "map": "sant-pere-de-ribes", "work": "Sense embuts", "song": "Rasmunda", "listenUrl": "https://www.youtube.com/watch?v=MQIqiEqGUrQ", "locationSource": "https://eltingladu.cat/portfolio/rataeap/", "styleSource": "https://www.youtube.com/watch?v=MQIqiEqGUrQ", "why": "Rata EAP és un MC de Sant Pere de Ribes i membre fundador d’EAP Crew. «Rasmunda» és el primer avançament de Sense embuts, el seu projecte en solitari en català. Lletra i veu de Rata EAP, producció de DJ Ches i scratches de DJ Skut. Mescla i màster de Mos Producciones, videoclip de Daniel Vallés i disseny d’Estudi Senzill.", "links": [["Videoclip oficial · canal d’EAP Crew", "https://www.youtube.com/watch?v=MQIqiEqGUrQ"], ["Rata EAP · El Tingladu", "https://eltingladu.cat/portfolio/rataeap/"]]},
  "lliris-de-nerium": {"name": "Llíris de Nèrium", "role": "Grup de rap", "place": "Montseny Osonenc", "map": "montseny", "work": "Bou beri bou", "song": "Bou beri bou", "listenUrl": "https://www.youtube.com/watch?v=Egec5_YQFag", "locationSource": "https://boirabaixa.cat/2026/06/07/tret-de-sortida-de-la-campanya-ens-costa-la-vida/", "styleSource": "https://www.youtube.com/watch?v=Egec5_YQFag", "credits": ["sr-a"], "why": "Llíris de Nèrium és un grup de hip-hop combatiu del Montseny Osonenc format per l’Egho, dentdelleó, RUS-74U i en Xertis. A «Bou beri bou», la base és de Xertis.", "links": [["Videoclip oficial de «Bou beri bou»", "https://www.youtube.com/watch?v=Egec5_YQFag"], ["«Lava Sessions n. 2» · Això’s Lava", "https://music.apple.com/us/album/lava-sessions-n-2-feat-gefs-xertis-hask-lliris-de-nerium-sr-%C3%A0/6779759017?i=6779759019"]], "lyric": {"kind": "Rima del grup", "excerpt": "Sou dins l'olla que us cou a la foguera hi ha enrenou!"}},
  "sociologia-animal": {"name": "Sociología Animal", "role": "Grup de rap", "place": "València", "map": "valencia", "work": "Retrotopia (2026)", "song": "La bandera del poble", "listenUrl": "https://www.youtube.com/watch?v=t1lvan5FRGk", "locationSource": "https://www.valencianmusicoffice.com/en/artist/d312a85e-982b-4c99-9e81-576c42181522", "styleSource": "https://www.malditodigital.com/post/sociolog%C3%ADa-animal-lanza-la-bandera-del-poble-con-la-colaboraci%C3%B3n-especial-de-josep-nadal", "credits": ["aina-koda"], "why": "Renacencista i El Pianista van fundar Sociología Animal el 2018. A «La bandera del poble», un tema en valencià inclòs a Retrotopia, hi participa Pep de la Tona (Josep Nadal). Pere Ródenas firma la producció i la gravació. El videoclip d’ElHombreViento mostra la llibreria Somnis de Paper de Benetússer després de la DANA.", "links": [["Videoclip oficial · Maldito Records", "https://www.youtube.com/watch?v=t1lvan5FRGk"], ["Retrotopia · disc complet", "https://www.youtube.com/watch?v=I6VcU3X_yXg"], ["Crèdits de «La bandera del poble»", "https://www.qobuz.com/us-en/album/la-bandera-del-poble-sociologia-animal-pep-de-la-tona/kvl19l7wffcbc"], ["«Històries Valencianes» amb Aina Koda · Guspira Records", "https://cultura.gencat.cat/web/.content/dgcc/09_Projectes/micropobles/fitxes/pdf/5276554_Ndp-Aina-Koda_Percal-catal__1703072426619.pdf#page=2"]]},
  "fetitxe-13": {"name": "Fetitxe 13", "role": "MC", "place": "Reus", "map": "reus", "work": "No tireu bombes a les flors", "song": "No tireu bombes a les flors", "listenUrl": "https://www.youtube.com/watch?v=v0J-eBsOwzg", "locationSource": "https://www.coopula.cat/fetitxe13/", "styleSource": "https://fetitxe13.com/", "credits": ["at-versaris"], "why": "Joel Prieto, de Reus, va començar a rapejar en català amb At Versaris a «Passat, present, futur». El 2026 publica «No tireu bombes a les flors» amb COOPULA. És un disc còmic que parteix del rap i explora altres sons. Els codis QR del llibre donen accés a les cançons. Guió de Fetitxe 13, Payer Five i Máximo Pacheco Bascur. Dibuix i color de Máximo Pacheco Bascur.", "links": [["Web del disc còmic", "https://fetitxe13.com/"], ["Cartell del concert a Reus · 19/12/2026", "assets/retrats/fetitxe-13.webp"]]},
  "statu-quoniam": {"name": "Statu Quoniam", "place": "Cardedeu", "role": "Grup de rap", "map": "cardedeu", "work": "ELS DE SEMPRE", "song": "Els de Sempre", "listenUrl": "https://www.youtube.com/watch?v=uoApZEI6law", "why": "Statu Quoniam són de Cardedeu, al Vallès Oriental. Per descobrir el grup, ens recomanen «Els de Sempre», la cançó que més s’estimen, i «Pobre perquè vols».", "styleSource": "https://radioteca.cat/p/independents_millors-moments/2025/03/19/laparador-els-de-sempre-de-statu-quoniam-sr8j0_UPPzUR8-BTLc5JUg", "locationSource": "https://radioteca.cat/p/independents_millors-moments/2025/03/19/laparador-els-de-sempre-de-statu-quoniam-sr8j0_UPPzUR8-BTLc5JUg", "extraTracks": [{"key": "pobre-perque-vols", "song": "Pobre perquè vols", "listenUrl": "https://www.youtube.com/watch?v=aRJBpeby1BE"}]},
  "aina-koda": {"name": "Aina Koda", "role": "Rap en valencià", "place": "Polinyà de Xúquer", "map": "polinya", "locationSource": "https://www.enderrock.cat/noticia/26610/aina-koda-hem-cuidar-poble-amb-paraula", "work": "Percal", "why": "Aina Nogueroles, de Polinyà de Xúquer (la Ribera Baixa), posa la veu i escriu les lletres de «Percal» (2023), amb producció d’Agon. El 2026 presenta «La gata».", "styleSource": "https://www.enderrock.cat/noticia/26610/aina-koda-hem-cuidar-poble-amb-paraula", "song": "POLINYÀ DE XÚQUER", "listenUrl": "https://www.youtube.com/watch?v=JOywFWynBOc", "links": [["La gata · entrevista a Ràdio València", "https://cadenaser.com/comunitat-valenciana/2026/10/08/aina-koda-regresa-tras-tres-anos-con-la-gata-es-un-recopilatorio-de-vivencias-radio-valencia/"]]},
  "ainhara": {
    "name": "Ainhara",
    "role": "MC",
    "place": "Lleida",
    "map": "lleida",
    "locationSource": "https://www.enderrock.cat/sona9/grup/226/ainhara",
    "work": "Rap en la Calle #015",
    "why": "Miky.prod, autor de la base, presenta aquesta sessió de la rapera de Lleida amb l’etiqueta «boombap».",
    "styleSource": "https://www.youtube.com/watch?v=VJVFxKLzR6Y",
    "song": "Rap en la Calle #015",
    "listenUrl": "https://www.youtube.com/watch?v=1d-XVhf3IlM",
    "lyric": {
      "song": "Buscabrega",
      "excerpt": "Paraules buides són com brides deslligades",
      "kind": "Vers",
      "sourceUrl": "https://radioteca.cat/p/casa-babylon_hora-a-hora/2026/05/08/en-primicia-el-talent-amb-menys-de-1-000-oients-mensuals-Fjs8bsDtKHi3P9DFnDlUnw",
      "listenUrl": "https://music.apple.com/us/album/buscabrega/1833723941?i=1833723945",
      "note": "Fragment de la transcripció radiofònica de Casa Babylon."
    }
  },
  "baya": {
    "name": "Baya Baye",
    "role": "MC",
    "place": "Montgat",
    "map": "montgat",
    "locationSource": "https://www.elnacional.cat/ca/cultura/baya-baye-entrevista-victor-ballesteros-trap-catala-montgat_562161_102.html",
    "work": "Faves tendres",
    "why": "Baya Baye explica que buscava el so del boom bap clàssic per al disc amb Viktor Pizza. «Flames» n’és el segon tall.",
    "styleSource": "https://www.enderrock.cat/noticia/30025/baya-baye-no-es-pot-arribar-barris-amb-musica-feta-pijos-artistes-hem-anar-contra-sistema",
    "song": "Flames",
    "listenUrl": "https://www.youtube.com/watch?v=X3dD4KzULaI",
    "lyric": {
      "song": "La mare kem va parí",
      "excerpt": "Visc a l’hort plantant tomàquets",
      "kind": "Vers",
      "sourceUrl": "https://picapedrer.video.blog/2021/05/24/el-catala-i-el-rap-als-paisos-catalans/",
      "listenUrl": "https://www.youtube.com/watch?v=CTawSXie0EQ"
    },
    "links": [
      [
        "Disc i crèdits · Viktor Pizza",
        "https://viktorpizza.bandcamp.com/album/faves-tendres"
      ]
    ],
    "extraTracks": [
      {
        "key": "baya-pataners",
        "song": "Pataners",
        "listenUrl": "https://viktorpizza.bandcamp.com/track/pataners",
        "bandcamp": 2645081078
      }
    ]
  },
  "ciniko": {
    "name": "Ciniko",
    "role": "MC",
    "place": "Alpicat",
    "map": "alpicat",
    "locationSource": "https://cinikoeloctavoarte.blogspot.com/p/biografia.html",
    "work": "AUTOBIOGRAFIA DE UN ARTISTA FRACASADO",
    "why": "El programa de hip-hop Kabina 34 identifica aquest senzill com a boom bap. La base és de Xinkoa i la veu és de Ciniko.",
    "styleSource": "https://kabina34radio.com/ciniko-autobiografia-de-un-artista-fracasado/",
    "song": "AUTOBIOGRAFIA DE UN ARTISTA FRACASADO",
    "listenUrl": "https://www.youtube.com/watch?v=8aHFFPxGFkc",
    "lyric": {
      "excerpt": "esas rimas para mi son cantos de sirena",
      "song": "AUTOBIOGRAFIA DE UN ARTISTA FRACASADO",
      "sourceUrl": "https://www.hhgroups.com/letras/ciniko/sin-album/autobiografia-de-un-artista-fracasado-16063/",
      "ca": "Per mi, aquelles rimes són cants de sirena"
    },
    "links": [
      [
        "Edició · Guspira Records",
        "https://guspirarecords.bandcamp.com/track/autobiograf-a-de-un-artista-fracasado"
      ]
    ]
  },
  "sr-a": {
    "name": "Sr. À",
    "role": "MC",
    "place": "Eivissa",
    "map": "eivissa",
    "locationSource": "https://www.arabalears.cat/cultura/eivissa-l-unic-territori-dels-paisos-catalans-qual-encara-li-nega-nom-catala_128_5853403.html",
    "work": "Mecagondéu",
    "why": "A la presentació del disc, La Deskomunal documenta la barreja de boom bap, hardcore, jazz i funk. Les lletres neixen entre Eivissa i Camarasa.",
    "styleSource": "https://ladeskomunal.coop/agenda/sr-a/",
    "song": "Barbaritats",
    "listenUrl": "https://music.apple.com/es/album/barbaritats/6809454011?i=6809454018&l=ca",
    "lyric": {
      "song": "Barbaritats",
      "excerpt": "Juancar / BlaBlaCar",
      "kind": "Parella rimada",
      "note": "Les dues paraules que Sr. À fa rimar al tall que obre Mecagondéu.",
      "sourceUrl": "https://www.arabalears.cat/cultura/eivissa-l-unic-territori-dels-paisos-catalans-qual-encara-li-nega-nom-catala_128_5853403.html",
      "listenUrl": "https://music.apple.com/es/album/barbaritats/6809454011?i=6809454018&l=ca"
    }
  },
  "poor": {
    "name": "Poor Tràmit",
    "role": "MC",
    "place": "Premià de Mar",
    "map": "premia",
    "locationSource": "https://www.radiorahim.cat/es/album/poor-tramit-pur/",
    "work": "Poda",
    "why": "A «Poda», el MC de Premià de Mar reivindica el retorn del boom bap. El segell també identifica amb aquest so l’edició de «La Fleca».",
    "styleSource": "https://www.culturacatalana.cat/poda/",
    "song": "Poda",
    "listenUrl": "https://www.youtube.com/watch?v=P6mpUMr0yMI",
    "lyric": {
      "song": "Poda",
      "excerpt": "Rapers de veritat no busquem dreceres",
      "kind": "Vers",
      "sourceUrl": "https://www.culturacatalana.cat/poda/",
      "listenUrl": "https://www.youtube.com/watch?v=P6mpUMr0yMI"
    },
    "links": [
      [
        "Edició · Empty 6 Pack",
        "https://empty6pack.bandcamp.com/album/la-fleca"
      ]
    ]
  },
  "hereus": {
    "name": "Hereus del Beat",
    "role": "Grup",
    "place": "Terrassa",
    "map": "terrassa",
    "locationSource": "https://www.enderrock.cat/noticia/28374/hip-hop-dels-anys-90-hereus-beat-al-sona9-2024",
    "work": "La caleta",
    "why": "iCat va seleccionar «La caleta» per al programa «El boom bap del segle XXI». Hi participen els tres MC d’Hereus del Beat i Galgo Lento.",
    "styleSource": "https://radioteca.cat/p/beats-per-minut/2022/09/17/boom-bap-del-segle-xxi-JbuDpfajWAI43ToZQZM9Fg-JbuDpfajWAI43ToZQZM9Fg",
    "song": "La caleta",
    "listenUrl": "https://www.youtube.com/watch?v=CIvK3fGh3MQ",
    "lyric": {
      "excerpt": "Anant a la caleta dins d’un cotxe de cinc",
      "song": "La caleta",
      "kind": "Vers del grup",
      "sourceUrl": "https://radioteca.cat/p/sona9/2021/07/11/suzanna-la-veu-reggae-de-lhospi-o0AoksWxll3znZ5W4GdqOg"
    },
    "credits": [
      "vaxx",
      "fresko",
      "eluss",
      "marti"
    ],
    "links": [
      [
        "El grup i la peça · Diari de Terrassa",
        "https://www.diarideterrassa.com/cultura-i-espectacles/2021/07/14/hereus-del-beat-la-caleta/"
      ]
    ]
  },
  "fresko": {
    "name": "Fresko",
    "role": "MC · Hereus del Beat",
    "place": "Terrassa",
    "map": "terrassa",
    "locationSource": "https://www.enderrock.cat/noticia/28374/hip-hop-dels-anys-90-hereus-beat-al-sona9-2024",
    "work": "Contaminat (2020)",
    "why": "Fresko posa la lletra i la veu a «Contaminat» (2020), publicat al canal d’Hereus del Beat. Amb el grup també participa a «La caleta», inclosa a la selecció de boom bap d’iCat.",
    "styleSource": "https://radioteca.cat/p/beats-per-minut/2022/09/17/boom-bap-del-segle-xxi-JbuDpfajWAI43ToZQZM9Fg-JbuDpfajWAI43ToZQZM9Fg",
    "song": "Contaminat",
    "listenUrl": "https://www.youtube.com/watch?v=P8VuBH1P9Zg",
    "lyric": {
      "song": "Contaminat",
      "excerpt": "revolucionat cada cop més contaminat",
      "kind": "Vers",
      "note": "Lletra i veu de Fresko; el grup publica la transcripció al videoclip.",
      "sourceUrl": "https://www.youtube.com/watch?v=P8VuBH1P9Zg",
      "listenUrl": "https://www.youtube.com/watch?v=P8VuBH1P9Zg"
    },
    "credits": [
      "hereus"
    ],
    "links": [
      [
        "«La caleta» · Hereus del Beat",
        "https://www.youtube.com/watch?v=CIvK3fGh3MQ"
      ],
      [
        "Components i senzill · Diari de Terrassa",
        "https://www.diarideterrassa.com/cultura-i-espectacles/2021/07/14/hereus-del-beat-la-caleta/"
      ]
    ]
  },
  "eluss": {
    "name": "Eluss MC",
    "role": "MC · Hereus del Beat",
    "place": "Terrassa",
    "map": "terrassa",
    "locationSource": "https://www.enderrock.cat/noticia/28374/hip-hop-dels-anys-90-hereus-beat-al-sona9-2024",
    "work": "Pinso (2026)",
    "why": "Eluss MC posa la lletra i la veu a «Pinso» (2026), publicat al canal d’Hereus del Beat. Galgo Lento en firma la producció i la gravació; càmera de Delirium Visuals.",
    "styleSource": "https://www.youtube.com/watch?v=xF7mLrilNo8",
    "song": "Pinso",
    "listenUrl": "https://www.youtube.com/watch?v=xF7mLrilNo8",
    "credits": [
      "hereus"
    ],
    "links": [
      [
        "«La caleta» · Hereus del Beat",
        "https://www.youtube.com/watch?v=CIvK3fGh3MQ"
      ],
      [
        "Components i senzill · Diari de Terrassa",
        "https://www.diarideterrassa.com/cultura-i-espectacles/2021/07/14/hereus-del-beat-la-caleta/"
      ]
    ]
  },
  "vaxx": {
    "name": "Vaxx",
    "role": "MC · Hereus del Beat",
    "place": "Terrassa",
    "map": "terrassa",
    "locationSource": "https://www.enderrock.cat/noticia/28374/hip-hop-dels-anys-90-hereus-beat-al-sona9-2024",
    "work": "Aerolínies",
    "why": "Vaxx explica que pren el boom bap dels noranta com a referència d’«Aerolínies» i que també hi explora bases sense bateria. Galgo Lento produeix el disc.",
    "styleSource": "https://www.enderrock.cat/edr/numero581/noticia/3592",
    "song": "Kyoto 0204",
    "listenUrl": "https://www.youtube.com/watch?v=IXncYMmzpu4&t=114s",
    "lyric": {
      "song": "Kyoto 0204",
      "excerpt": "Tothom passa pàgina i jo ni sé llegir",
      "kind": "Vers",
      "sourceUrl": "https://radioteca.cat/p/casa-babylon_hora-a-hora/2025/10/31/nach-el-retorn-de-la-lirica-mes-sofisticada-d4prgrAJlAEfbdCkLUDnsw",
      "listenUrl": "https://music.amazon.com/tracks/B0FSSGY3DQ",
      "note": "Fragment de la transcripció radiofònica de Casa Babylon."
    },
    "credits": [
      "hereus",
      "marti"
    ],
    "end": 208,
    "extraTracks": [
      {
        "key": "vaxx-bruges",
        "song": "Bruges 1409",
        "listenUrl": "https://www.youtube.com/watch?v=IXncYMmzpu4",
        "end": 114
      }
    ]
  },
  "marti": {
    "name": "Galgo Lento",
    "role": "Productor i veu · Hereus del Beat",
    "place": "Terrassa",
    "map": "terrassa",
    "locationSource": "https://www.enderrock.cat/noticia/28374/hip-hop-dels-anys-90-hereus-beat-al-sona9-2024",
    "work": "COPILOT (2024)",
    "why": "Galgo Lento signa la producció de «KENDALL ROY FREESTYLE», del seu disc «COPILOT» (2024). Mescla i màster: Aleix Iglesias. Amb Hereus del Beat produeix «La caleta» i hi participa com a convidat. També produeix «Aerolínies» de Vaxx.",
    "styleSource": "https://www.youtube.com/watch?v=qxAmIwT_Drw",
    "song": "KENDALL ROY FREESTYLE",
    "listenUrl": "https://www.youtube.com/watch?v=qxAmIwT_Drw",
    "credits": [
      "hereus",
      "vaxx"
    ],
    "links": [
      [
        "«La caleta» · Hereus del Beat",
        "https://www.youtube.com/watch?v=CIvK3fGh3MQ"
      ],
      [
        "Crèdits del senzill · Enderrock",
        "https://www.enderrock.cat/noticia/23047/vent-cara-hereus-beat"
      ],
      [
        "Producció d’Aerolínies · Enderrock",
        "https://www.enderrock.cat/edr/numero581/noticia/3592"
      ]
    ]
  },
  "daltre": {
    "name": "D’Altre Poble",
    "role": "GRUP",
    "place": "Bocairent i Banyeres de Mariola",
    "map": "bocairent",
    "locationSource": "https://valencianmusicoffice.com/en/artist/601a6555-3cb5-4cfa-8960-1eeb09c185c4",
    "work": "Trencadís",
    "why": "Reason (Bocairent) i Mistilo (Banyeres de Mariola) combinen boom bap, funk, lo-fi i electrònica al disc «Trencadís».",
    "styleSource": "https://www.enderrock.cat/edrvalencia/numero54/discos",
    "song": "El meu paper",
    "listenUrl": "https://www.youtube.com/watch?v=HwPFQA-SuFA",
    "lyric": {
      "excerpt": "Posar la Petaca al mapa",
      "song": "El meu paper",
      "sourceUrl": "https://www.youtube.com/watch?v=HwPFQA-SuFA"
    }
  },
  "blacktrack": {
    "name": "Blacktrack",
    "role": "DJ I PRODUCTOR",
    "place": "Palma",
    "map": "palma",
    "locationSource": "https://music.amazon.com/podcasts/ff3f367a-e87d-4763-b109-dae7ce20bdb2/manifiesto",
    "work": "SO SWEET",
    "why": "El productor mallorquí pren com a referència el boom bap novaiorquès dels noranta a «ETERN4L». A «SO SWEET», Blacktrack produeix i Hermano L posa la veu.",
    "styleSource": "https://mallorcamusicmagazine.com/blacktrack-alejandro-illan-4nother-rhyme-so-sweet-2025-09/",
    "song": "SO SWEET",
    "listenUrl": "https://www.youtube.com/watch?v=6xbAc1WRdH8"
  },
  "extrano-weys": {
    "name": "Extraño Weys",
    "role": "GRUP",
    "place": "Barcelona",
    "map": "barcelona",
    "locationSource": "https://extranoweys.bandcamp.com/track/tornem-a-les-andades",
    "work": "Tornem a les andades",
    "why": "Rodrigo Laviña reivindica el boom bap a «Tornem a les andades». Enderrock també destaca aquest so en la seva trajectòria, d’At Versaris a Extraño Weys.",
    "styleSource": "https://www.culturacatalana.cat/tornem-a-les-andades/",
    "song": "Tornem a les andades",
    "listenUrl": "https://extranoweys.bandcamp.com/track/tornem-a-les-andades",
    "lyric": {
      "excerpt": "Extraño Ro, ya llegó, es viejuneo y boom-bap",
      "song": "Tornem a les andades",
      "sourceUrl": "https://www.culturacatalana.cat/tornem-a-les-andades/",
      "ca": "Extraño Ro ja és aquí, és de la vella escola i fa boom bap"
    },
    "links": [
      [
        "Entrevista · Enderrock",
        "https://www.enderrock.cat/noticia/32096/rodrigo-lavina-sort-no-dic-mateix-amb-quaranta-pals-amb-vint"
      ]
    ],
    "bandcamp": 3375736622
  },
  "at-versaris": {
    "name": "At Versaris",
    "role": "GRUP",
    "place": "Sants, Sabadell i Olesa",
    "map": "sabadell",
    "locationSource": "https://ppf.cat/index.php/cat/artistes/at-versaris",
    "work": "Dos és un",
    "why": "El Guaitador musical descriu el rap del grup com a boom bap amb bases de sàmplers i destaca «Dos és un» entre els temes representatius.",
    "styleSource": "https://www.elguaitadormusical.cat/grups/at-versaris",
    "song": "Dos és un",
    "listenUrl": "https://www.youtube.com/watch?v=lLCcW2Lrupo",
    "lyric": {
      "excerpt": "Sols, sota el dit amenaçant del control",
      "song": "Dos és un",
      "sourceUrl": "https://lyricstranslate.com/es/versaris-dos-%C3%A9s-un-lyrics.html"
    }
  }
};

const portada = [
 ['lleida','Lleida',['ainhara','ciniko','sr-a'],'6bn6GD-duug'],
 ['eivissa','E.I.V.I.S.S.A',['sr-a']],
 ['galets','Pilota i Galets',['hereus','sr-a'],'NLRnSSMFyq8'],
 ['macarrisme','Macarrisme català',['baya'],'HnQUztdHRMs']
].map(([key,song,artists,video])=>({key,song,artists,name:artists.map(id=>fitxes[id].name).join(' · '),
 photo:'assets/'+(video||'retrats/sr-a')+'.webp',
 listenUrl:video?'https://www.youtube.com/watch?v='+video:'https://www.youtube.com/watch?v=eK45lXztSMI'}));


// Editorial rotation: these are existing artist-selected recordings.
// Keep the original portada recordings available in profiles, guide and dial.
const destacats = [
  ['amitapis','50% 40%'],
  ['bibi085','50% 32%'],
  ['jaime-reas','58% 36%'],
  ['poggioli','58% 50%']
].map(([key,focus])=>({
  key, artists:[key], name:fitxes[key].name, song:fitxes[key].song,
  listenUrl:fitxes[key].listenUrl, bandcamp:fitxes[key].bandcamp,
  photo:'assets/retrats/'+key+'.webp', focus
}));
