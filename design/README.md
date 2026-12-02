# Slider · design locale · gruppo 1

Unicamente fondazioni e Home. Non è l’app web, un prototipo collegato al backend o una implementazione Flutter. Nessun nuovo acquisto o dipendenza Figma.

La preview è il riferimento progettuale per il futuro sviluppatore Flutter, con materiali persistenti nel workspace: componenti, token, asset, stati, fixture, misure e screenshot. Vedere [HANDOFF.md](HANDOFF.md), sezione «Ruolo dell'anteprima per lo sviluppatore Flutter». Non dipende dalla scheda browser aperta e non sarà incorporata nell'app come WebView.

Aprire attraverso il server locale del workspace:

- `/design/index.html?state=upcoming&width=430`
- `/design/index.html?state=waiting&width=390`
- `/design/index.html?state=live&width=320&text=large`
- Per screenshot senza pannello: aggiungere `&capture=1&scale=.82`. La scala cambia solo la presentazione della cattura, non il layout di progetto.

| File | Responsabilità |
|---|---|
| tokens.json / tokens.css | Valori di marca e scelte semantiche ricavate dalla Home approvata. |
| home.css | Stili della baseline preservata, estratti senza riscriverne l’estetica. |
| gallery.css | Galleria, contenuto scorrevole, adattamenti e stati. |
| components.js | Componenti DOM condivisi, rappresentazione degli stati e routing dimostrativo. |
| fixtures.json | Scenario/dati a cura architect A; nessun payload API utilizzabile. |
| icons.js | SVG status/tab dalla Home approvata. |

Baseline immutata: `docs/figma/home-approved-v1.html` e `docs/figma/previews/home-approved-v1.png`. Questa revisione corregge la semantica dei badge dei due risultati dimostrativi senza cambiare logo, colori, hero o struttura estetica.

## Stato del gruppo

Implementati localmente: upcoming, live, waiting, previousAbsent, empty, loading, error, noCircuit, afterLastGP, liveCreated. Revisioni browser, funzionale e responsive indipendenti concluse il6novembre; prove e limiti in docs/design-local/GROUP1_DELIVERY.md. L'approvazione estetica e il successivo avvio Flutter restano decisioni distinte. Gruppo1 chiuso, nessun avvio automatico del gruppo2.

## Componenti e contratto

BrandHeader, TeamHero, GrandPrixCard, ActionButton, RiderScoreRow, StateMessage, ResultSection, BottomNavigation, HomeScreen. Header e tabbar occupano righe fisse del contenitore; `.scroll-area` è l’unica regione che scorre. Non si nascondono gli ultimi risultati sotto una tabbar assoluta.

Azioni reali della preview: selezione scenario/dimensioni/testo, scrolling, focus, messaggio di destinazione nel pannello esterno. Nessuna navigazione verso nuove schermate o scrittura dati. I controlli disabilitati sono `button disabled`, non solo grigi. Live mantiene Visualizza attivo ma indica il percorso read-only.

Badge scelti dai record, non decorazione fissa. Izan36 =25+10+1, finished+chrono; Marco32 è fixture sintetica25+1+6, finished+overtake. Il rank indica l’ordine dei punti totali, non l’arrivo in gara.

## Font

Stack esattamente preservato: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. B ha rilevato famiglie SF installate e nessuna Inter nelle directory esaminate. Non è prova della famiglia effettiva usata dal renderer. Il computed CSS mostrato in galleria riporta lo stack, non “Rendered Fonts”. La corrispondenza tipografica nativa va verificata nel futuro ambiente Flutter; il fallback Inter del vecchio Figma non diventa requisito.

## Adattamento

430×956 è il riferimento approvato;390×844 e320×740 verificano layout adattivo con scrolling. A400px si riducono gli elementi illustrativi dei GP; a350px sparisce il chevron decorativo e i testi secondari possono andare a capo. CTA almeno48px; tab almeno48px. Il chip mantiene forma visiva originale all’interno di un bottone48px.

Testo ingrandito è uno stress test CSS per titoli, contenuti e azioni, non una simulazione completa di Dynamic Type o200% uniforme. Non certificare accessibilità nativa tramite questa sola preview. Quote safearea44/24px sono esempi visivi; in Flutter dovranno essere dinamiche.

## Fonti

`docs/PROMPT_DESIGN_LOCALE.md`, `docs/HOME_APPROVATA_E_WORKFLOW.md`, `docs/design-local/GROUP1_FUNCTIONAL.md`, `docs/context/SCREEN_COVERAGE_REVIEW.md`, analisi Swift/backend e tour citati nel contratto. Asset: logo originale, PNG circuiti originaliStorage, badge cartellaDrive selezionata, illustrazioni demo dichiarate. Non usare la precedente cartella badge o le mappeCommons nel campione.
