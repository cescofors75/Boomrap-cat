# Boomrap.cat

Fanzín digital en català per descobrir el rap dels Països Catalans: emissora, fitxes d’artistes, mapa, agenda i Connexions.

**Web:** https://boomrap-cat.vercel.app/

## Prova local

```sh
python3 -m http.server 8000 --directory src
```

Obre http://localhost:8000. La web és estàtica, sense dependències ni pas de compilació. El recompte de vots és un servei separat i no forma part d’aquest repositori. No facis vots de prova a producció.

- `src/index.html`: portada i seccions.
- `src/app.js` i `src/dial.js`: fitxes i emissora.
- `src/radar.js`: agenda i mapa.
- `src/connexions/`: directori.
- `src/artistes/`: directori i fitxes d’artistes accessibles sense JavaScript. Quan canviï `src/rimes.js` o les dades de `src/radar.js`, regenera les fitxes, el mapa, l’agenda, el contingut inicial i el sitemap amb `node scripts/genera-directori.cjs`. Fes servir `--check` per comprovar que coincideixen i `node scripts/valida-seo.cjs` per validar indexació, enllaços i la lògica del mapa i el dial.

## Desplegament

Vercel: projecte `boomrap-cat`, framework **Other**, directori de sortida `src`. La branca de producció és `main`.

Els crèdits dels artistes i dels materials es mantenen a la web. El repositori públic no concedeix permisos de reutilització sobre fotos, il·lustracions o àudio de tercers.

El domini canònic és `https://boomrap.cat`. El subdomini històric de Vercel continua accessible; els vots locals viuen al navegador i es mantenen separats per domini.
