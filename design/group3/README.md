# Slider — gruppo 3: classifiche, leghe e Winner

Solo design locale HTML/CSS. Riuso puro di `../tokens.css` e `../icons.js`; nessun bootstrap importato da altri gruppi, nessuna modifica alle loro viste. Componenti, asset e testi separati; nessuna schermata raster incollata.

Anteprime sul server locale:

- `/design/group3/index.html?state=classic&width=430`
- `/design/group3/index.html?state=lastGp&width=430`
- `/design/group3/index.html?state=teamPoints&width=390`
- `/design/group3/index.html?state=roster&width=320&text=large`
- `/design/group3/index.html?state=winner&width=430`

Per acquisizione aggiungere `capture=1&scale=.82`: cambia soltanto la scala di presentazione. Il pannello esterno espone 26 scenari e relativa evidenza. Nessun dato viene letto o scritto su backend.

File: `components.js` viste/interazioni locali; `group3.css` stile/adattamenti; `fixtures.json` proprietà di architect A; `screenshots` prove del coordinatore. Stato in [COVERAGE.md](COVERAGE.md), specifiche in [HANDOFF.md](HANDOFF.md), review autore in [REVIEW_UX.md](REVIEW_UX.md). Contratto indipendente: [GROUP3_FUNCTIONAL.md](../../docs/design-local/GROUP3_FUNCTIONAL.md).

Identità: mountain-demo è immagine squadra illustrativa, non casco; team privi di immagine usano un monogramma dichiarato come fallback proposto. Caschi soltanto per piloti. Podio originale copiato senza modifiche da `/Users/stefano/Desktop/Slider-app/Slider/Resources/Assets.xcassets/podium.imageset/podium.png` in `assets/native/podium.png`; sorgente lasciato intatto.

Le cifre dei primi concept non sono dati attuali. Le fixture finali A definiscono i totali; la classifica è editoriale ispirata al concept01 (card lavanda e trofeo, rank medaglie, separatori, punti a destra). La preferenza di stile non approva automaticamente queste tavole. Fermarsi sul gruppo 3.
