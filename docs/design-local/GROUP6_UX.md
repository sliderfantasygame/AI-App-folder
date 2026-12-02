# Gruppo 6 — consolidamento UX locale

28 novembre 2026. Autore UX; revisione indipendente e browser QA del coordinatore ancora necessari per la versione corrente. Nessun avvio Flutter.

## Galleria e responsabilità

`design/gallery.html` è l'indice unificato: 167 stati provenienti dalle cinque fixture approvate, associati ai 37 ID dell'inventario. `design/review/gallery-index.json` conserva gruppo, ID, stato, evidenza e percorso; non sostituisce la matrice funzionale di architectA. Filtri per gruppo, ID e testo; scelta larghezza 320/390/430, testo normale/ingrandito, lingua e nomi lunghi. L'iframe mostra la sola tavola con capture=1&scale=1; il link esterno conserva la galleria del gruppo e il pannello di evidenza. Nessun backend viene invocato.

La galleria e l'adapter sono nuovi file; nei cinque index è aggiunto soltanto un modulo di review. Gli stili/componenti e gli snapshot approvati non vengono riscritti da questo lavoro. Le patch di navigazione integrata sono responsabilità del coordinatore.

## Stress IT/EN e nomi

`design/review/stress-adapter.js` non esegue fetch né modifica DOM quando mancano query opt-in. `locale=en` usa le corrispondenze testuali esatte da `Slider/Resources/{it,en}.lproj/Localizable.strings`, registrate in `stress-data.json`: 160 traduzioni non formattate dal sorgente. Le nuove stringhe del redesign hanno proposte P separate in `proposed-en.json`; non si dichiarano localizzazione ufficiale o copy approvato.

Il pannello esterno e `window.sliderReviewStress` espongono conteggi stringhe fonte, proposte, fallback e nomi espansi. I fallback sono elencati integralmente nel pannello della tavola singola. Il conteggio include stringhe composte e nomi geografici non riconosciuti, quindi è un indice diagnostico, non una percentuale di localizzazione. La galleria riceve soltanto il report same-origin dell'iframe selezionato. EN rimane parziale finché i fallback visibili rilevanti non vengono valutati; non dichiarare test EN completo dal semplice caricamento della modalità.

`names=long` espande nomi demo esatti di squadre, leghe e piloti in stringhe sintetiche lunghe. Testo visuale e attributi accessibili corrispondenti vengono trasformati, non ID, data-action, fixture o valori degli input. Serve a verificare wrapping e densità, non a simulare validazione di un nome accettato dal backend. Nei form il valore originale resta intatto. Non applica translitterazione o traduzione ai nomi propri.

Legali, sorgenti legali, autori dei crediti, titoli/metadati delle notizie e URL sono esclusi. Le stringhe formattate con `%` non sono interpolabili automaticamente da questa preview. L'adapter non implementa plurali, calendario, numeri o valute inglesi; tale lavoro appartiene alla futura localizzazione nativa. Le mutazioni successive del renderer sono osservate e rielaborate senza accumulare suffissi sui nomi.

## Coerenza da preservare

Brand originale e tipografia/fallback esistente; scala token di Slider, distinta da prescrizioni Apple. Caschi solo per piloti, immagine o fallback per squadre, profilo con simbolo persona. Badge Drive selezionati per risultati; crediti conservano i loro asset originali, senza attestare licenze di nuovi asset. Shell a cinque tab soltanto nei flussi principali. Liste punti discendenti, rosa 2×3 distinta dalla lista quotazioni di altra squadra.

Target preview 48 CSS px; non equivale a certificazione dei target nativi iOS 44pt/Android 48dp. Testo grande è stress CSS, non prova Dynamic Type, TalkBack, VoiceOver o 200%. Browser desktop non certifica tastiera/safe area/gesti di dispositivo. Font realmente renderizzato resta distinto dalla sola dichiarazione CSS.

## Evidenze e stato

G1–G5 hanno approvazione precedente e report propri. G6 introduce adapter e indice: richiede confronto default contro le tavole approvate, QA di galleria/filtri/iframe, campioni EN e nomi lunghi, fondo scroll, controlli e superfici modali. Non ereditare automaticamente i risultati QA dei gruppi per le nuove modalità. Reviewer indipendenti A/B e coordinatore custodiscono i report finali; questo documento non certifica verifiche non effettuate.

### Primo confronto visuale, 28 novembre

Ispezionati realmente `design/screenshots/upcoming-430.png`, `design/group5/screenshots/editTeam-430.jpg` e `design/group5/screenshots/info-430.jpg`: stesso header brand, gerarchia scura marcata, superfici chiare e bordi sottili. La Home conserva hero illustrata e circuiti compatti; Modifica squadra usa immagine della squadra e moto di selezione originale, senza casco; Informazioni mantiene righe semplici e separazione dell'azione account. Si tratta di screenshot precedenti del default approvato, non prove del nuovo adapter o di tutte le viste. Nessuna modifica estetica richiesta da questo campione.

### Correzione G2 dopo QA integrata

Il coordinatore ha rilevato overflow di 138px nei quattro scenari formazione a 320px, testo grande, EN e nomi lunghi. Ispezionato realmente `design/group6/screenshots/id10-320-large-en-long.jpg`: il chip lega manteneva `white-space:nowrap`, tagliando il nome lungo. CSS G2 ora permette wrapping e spezzatura di parole, con decorazione del chip mantenuta sulle righe; titolo e sottotitolo possono andare a capo. Nessuna modifica alla griglia 2×3 o alle fixture. Versione CSS `g6-20261128-r1`; attesa ricattura del coordinatore, senza affermare risoluzione runtime prima della misura.

### B6-09 — titolo Home e clipping verticale

La review visuale B ha identificato il titolo lungo Home coperto dal GP seguente, pur con overflow orizzontale nullo. Lo screenshot ID15 stress è stato ispezionato anche dall'autore: hero fissa e titolo assoluto non contribuivano all'altezza. Correzione limitata a `gallery.css`: titolo nel flusso, hero automatica, area inferiore riservata all'illustrazione, pista ancorata al fondo. Default 430 corto mantiene le coordinate del titolo e minimo 206px; testo grande mantiene minimo230px ma può crescere. Versione CSS `g6-20261128-fluid-hero`. Il coordinatore e B devono confermare tre ricatture ID15/16/17 e confronto default430 prima di chiudere il rilievo. Nessuna modifica allo snapshot approvato.
