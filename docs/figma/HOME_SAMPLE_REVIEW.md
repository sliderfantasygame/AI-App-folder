# Review Home campione locale R1

## Aggiornamento asset prima di R2

Nuova istruzione founder: badge dalla cartella Drive `1pqefOxDTj1RPtDR_1tYVklGVg0u0AKDT`, non cartella precedente. HTML usa ora `assets/badges-drive-selected/{finished,chrono,overtake}.png`; ispezionati i tre file e preservati senza modifica. Native script elimina vecchi hash badge e richiede hash reali del nuovo upload.

Circuiti sostituiti con originaliFirebaseStorage indicati dal founder: `assets/circuits/slider-sepang.png`, `slider-mandalika.png`, da `gs://slider-ce6d7.appspot.com/circuitImages/{malesia,mandalika}.png`. PNG verificati visivamente. I vettorialiCommons restano archivio, non asset del campione. Nessuna scritturaStorage.

R2 acquisita e ispezionata dal coordinatore il5novembre; esportata senza margini come previews/home-sample-only-r3.png. TraR2/R3 cambia solo la cattura. Tutte15 immagini DOM caricate; coloreCSS brand letto dal browser rgb(0,145,247), derivato dai valori originali. Entrambe le righe punti e cinque tab leggibili. Queste modifiche sono locali, non Figma.

5 novembre2026. Esaminato `previews/home-sample-local-r1.png` e confrontato visivamente con `output/design-v3/06-r4.png`. **È HTML locale, non screenshot Figma.** Quota MCP ancora bloccata; nessuna modifica remota.

## Esito visuale

La direzione è molto più fedele del primo file: hero moto in piega su pista con profondità, titolo Pordenone dominante, boxGP compatti, bandiere circolari, lista punti discendente e5 tab complete. La trasparenza dell’asset moto è corretta nel compositing; nessun rettangolo scuro. Sono visibili entrambe le righe senza tagli; le CTA e i nomi restano leggibili alla scala di cattura0,82.

Fix mirato necessario: i circuiti Commons annotati sono troppo dettagliati a72×58. Il founder ha indicato gli asset originali FirebaseStorage; sostituire con quelli corrispondenti aMalaysia/Indonesia quando acquisiti in sola lettura. Non riprodurre la stessa silhouette per paesi diversi.

Deviazioni intenzionali da06-r4: testo scuro su mainBlue/mainPurple e verde CTA scuro per contrasto; logo/badge sono asset originali anziché loro approssimazioni generate. Moto/caschi sono illustrazioni demo, non immagini ufficiali dei piloti. Dati e countdown sono esempi, non stato odierno.

## Script Figma rispetto all’HTML

La prima versione preparatoria era più semplice dell’HTML; non era una traduzione fedele. È stata corretta localmente per includere status icon SVG, wordmarkitalic se font disponibile, header106pt, hero206pt, velo sfumato/scacchi vettoriali/ombra moto, GP174pt con identità74+stato32+CTA48, icona calendario e chevron, bordi/sfumature, score68pt,5 tab con safearea e indicatoreHome.

`home-sample-prepare.py` estrae status/nav/calendario dallo stesso HTML, legge bandiere originali e richiede hash reali degli asset uploadati. Circuiti ora previsti come PNG originali nei singoli slot, nonSVG Commons. Nessun hash inventato. Script non eseguito per quota; geometria/font devono essere confermati dal vero screenshot Figma prima di dichiarare parità. Mancano ancora bindings per alcune quote decorative proposte: non rivendicare design system finito.

Resta necessaria valutazione founder sulla sola Home. Non estendere alle altre viste né avviare Flutter sulla base di questo campione.
