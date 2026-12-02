# Slider — file Figma editabile

4 novembre 2026. Costruzione autorizzata, revisione finale ancora pendente.

- File: https://www.figma.com/design/ZeuUMAm7sIvJNwkdqjbOQy
- fileKey: `ZeuUMAm7sIvJNwkdqjbOQy`
- sessionId: `b46ad542-23eb-4e7f-a374-40413b396377`
- Piano unico: Slider's team, Starter. File creato correttamente.
- Scope: fondazioni e componenti riusabili, tutte le famiglie ID01–37 con stati principali, note di handoff e prova struttura modificabile. Nessuna implementazione applicativa.
- Accettazione: testi/vettori/istanze editabili; nessun raster di schermata; logo/colori originali; SF Pro verificato; auto-layout; review visiva e funzionale indipendente.

## Discovery

File iniziale vuoto (Page1 `0:1`). Nessun Code Connect trovato nei due workspace. Librerie disponibili M3, SDS, Apple UI kits; le Apple richiedono EULA separata, non accettata dall'agente. Ricerca nelle librerie M3/SDS: nessun composite fantasy racing. Button/input standard e token M3 non sono compatibili con estetica approvata, SF Pro e token esatti Slider; si costruiscono componenti locali con proprietà e varianti. Icone SDS compatibili da importare dove pertinenti. Non dichiarato che manchino librerie.

SF Pro disponibile: Regular, Medium, Semibold, Bold. Tema chiaro concordato; niente tema scuro aggiunto. Scala 4/8/12/16/24/32 è scelta Slider, target44pt iOS e48dp Android distinti.

Ledger: `/tmp/design-system-state-slider20261104.json`, copia persistente documentata in questa cartella durante la costruzione.

## Stato concreto e blocco Figma Starter

File parziale, non approvabile: 29 frame creati (13accesso/onboarding +16gioco), variabili35, stili7, Button5varianti/Field4/StateCard5/SettingsRow. 15asset importati, nessuna schermata raster incollata. Ledger access-state.json e game-state.json contengono ID e note.

La successiva lettura Figma ha restituito «You've reached the Figma MCP tool call limit on the Starter plan». Whoami conferma Starter/seatView. Non aggirato il limite. Restano da creare le famiglie settings/news/info/Winner e stati nel file screens-settings-states.js, già preparato ma NON eseguito.

Rilievi aperti prima di continuare:

- Screenshot signup e creazione squadra leggibili; fontSF Pro non renderizza tramite MCP, fallback Inter provvisorio (E014), non match definitivo.
- Screenshot lineup modifica mostra card alte60px che tagliano nomi e sostituzione. Correzione auto-layout bottom-up obbligatoria prima di approvare; è un problema design, non app.
- Home29frame contiene placeholder bandiere da sostituire con SVG assets/flags e icone tab ancora provvisorie da sostituire con SDS/vector.
- Header back/dismiss e collegamenti prototipo ancora incompleti.
- Card pilota/ranking/GP/nav devono essere componentizzate ulteriormente; button/input/states sono già istanze.
- Layout full-content va adattato a viewport/scroll, safearea dinamiche e variante accessibilità; non certificato responsive.
- NoteR/C descrivono provenienza, non certificazione del dato dimostrativo. Dati e badge delle liste demo non attestano produzione.
- Le sezioni legali preparate sono soli contenitori web, non testi legali originali riprodotti.

Nessun codice applicativo né DB modificato. Non dichiarare completamento del file finché tutti i rilievi e la revisione indipendente sono chiusi.
