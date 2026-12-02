# Gruppo 2 — specifica per implementazione futura

17 novembre 2026. Solo riferimento di design: richiede giudizio founder e non autorizza Flutter. Il contratto funzionale è [GROUP2_FUNCTIONAL.md](../../docs/design-local/GROUP2_FUNCTIONAL.md); le fixture non sono DTO dell’API. La direzione visiva deriva da 05-r2/07-r2 e dalla Home approvata, con logo, colori e asset originali mantenuti.

## Struttura e componenti

| Componente | Responsabilità | Misure e adattamento |
|---|---|---|
| BrandHeader | Marchio e ritorno al contesto d’ingresso | 106 px di campione; target ritorno 48×48. Status bar illustrativa, da sostituire con superficie nativa. |
| Lineup / RiderTile | Sei posti, due per MotoGP/Moto2/Moto3 | Due colonne anche a 320 con testo grande. Gap 10 px, 8 sullo stretto. Nome multilinea, altezza cresce. Arte separata 112 px; nessuna foto volto. |
| GPCard / summary-strip | Circuito, saldo, diff dalla baseline | Outline originale Storage, bandiera tonda. Nessun countdown derivato arbitrariamente. Valore null dei cambi è un trattino, non zero. |
| LineupFooter | Conferma, avanzamento o verifica esito | Riga fuori dallo scroll, target minimo 48 px. Non sovrapposta alla regione centrale. Sola lettura non contiene Salva. |
| Picker / PickerRow | Categoria, corrente separato, disponibilità e info | Selezione e info sono bottoni fratelli, non annidati. Info larga 48 px; selezione minima 88 px. Testi crescono e vanno a capo. |
| RiderHero / RiderScreen | Identità pilota e contesto dettaglio/statistiche | Illustrazione e testo separati. Al piccolo con testo grande può impilare arte e nome. Nessun casco usato come squadra. |
| ResultDetail | GP, totale 36 e contributi 25+10+1 | Badge originali selezionati Drive e descrizioni testuali; non decorazioni indipendenti dal dato. |
| RiderStats / StatsChart | Stagione, cinque metriche, tre serie | Null è assenza di serie. Nel dataset sintetico: punti a barre, crediti e posizioni a linea; tabella espandibile con stessi valori e intestazioni. |
| Notice / stateMessage | Validazioni, attesa, errore, esito | Messaggio inline nel flusso; cresce con il testo. Loading, vuoto e errore hanno contenuto distinto. |

Contenitore a tre righe: header, `minmax(0,1fr)` scorrevole e footer. Riferimento 430×956; prove 390×844 e 320×740. Gli ultimi slot e le statistiche possono richiedere scroll: non comprimerli per fare entrare tutto nel viewport. Nessuna tab principale nei flussi focalizzati.

## Navigazione locale e contratto della bozza

Il tap su un posto apre il picker della categoria effettiva. Il corrente, quando presente, sta nella sezione Attuale. Disponibilità nel picker = saldo bozza + prezzo uscente; non è un incremento persistente del budget. La selezione ritorna alla bozza d’origine e ricalcola spesa, saldo e numero di ID nuovi rispetto alla baseline. Il numero di tap non rappresenta il numero di cambi. Senza baseline popolata il limite due non viene applicato dal client esaminato; il renderer non mostra 0/2 fittizio.

I piloti già presenti e quelli oltre il credito disponibile non sono selezionabili nel picker; le fixture di validazione rappresentano comunque duplicate/budget/incomplete/max2. Avanti su creazione vuota mostra la validazione prima di qualsiasi invio. Le fixture complete consentono una nota di invio dimostrativo; la galleria seleziona gli esiti, senza fingere una risposta server.

L’info apre statistiche del pilota selezionato in modalità stats-only. Quando i dati di quel pilota non esistono nella fixture restano assenti: non si riutilizzano le statistiche di Izan. Il cambio anno preserva questo ingresso e non introduce Ultimo GP. Back torna al picker/editor locale; i confini con Home/onboarding restano destinazioni dichiarate fuori gruppo.

Readonly non ha Salva e non consente scelta. La proposta di presentazione winter usa un avviso inline e Procedi: va distinta dall’alert di sorgente attivato dalla scelta slot; la nota di azione spiega il ramo vuoto, senza creare squadre. La proposta non introduce un editor winter attivo.

Unknown non significa mancato salvataggio. Mostra verifica formazione prima di un nuovo tentativo; nessuna dichiarazione di successo o rollback. Saved è riservato alla fixture di conferma. Rejected è un rifiuto distinto dall’esito incerto.

## Dati, asset e limiti

Il budget 120 è parametro della fixture, non invariante globale. Roster/costi e numeri verificati dal reviewer A nel tour; alternative del picker sono chiamate esplicitamente Pilota demo. Caschi illustrativi generici, non equipaggiamento ufficiale corrispondente al nome. Fixture stats2026 conserva metriche osservate e serie null; statsDemo usa metriche e serie interamente sintetiche coerenti, evidenza dichiarata nel pannello review. I dati non vanno convertiti in statistiche reali.

Asset comuni: `assets/brand`, `assets/design-proposals/helmet-*-demo.png`, `assets/circuits/slider-*.png`, `assets/flags`, `assets/badges-drive-selected`. Nessun asset remoto è richiesto dalla preview. Brand RGBA e font stack sono importati dai token di gruppo 1; non sono stati campionati dai raster. Font effettivamente scelto dal renderer ancora da identificare, come nel gruppo 1.

## Accessibilità e verifica

Target 48 px nella preview, distinto da 44 pt iOS / 48 dp Android nel futuro nativo. Il controllo testo ingrandito è uno stress test personalizzato, non Dynamic Type né 200% uniforme. Tutti i nomi rimangono testo; le illustrazioni decorative hanno alt vuoto. Metriche, badge e chart hanno equivalenti testuali, colori non unici portatori di significato. Stati disabilitati usano il vero attributo disabled.

Le safe area di esempio vanno sostituite con insets runtime; niente status bar duplicata o altezze fisse che troncano testo. Le misure browser e gli screenshot documentano soltanto questa preview. TalkBack/VoiceOver, font nativo, gesture, tastiera e integrazione backend non sono certificati.

Consegna tecnica subordinata a matrice screenshot r3, prove di routing e review indipendenti A/B. Approvazione estetica e sviluppo restano passi separati.


## Revisione R4 — 18 novembre 2026

Founder approva le altre tavole del gruppo2 e richiede risultati in gara a linea, come Valore crediti. Conferma:1° oro,2° argento,3° bronzo,n.d. rosso, altre posizioni blu. Etichette numeriche e legenda rendono il significato indipendente dal colore. Posizione1 in alto;0/null nella serie posizioni è n.d., visualizzato sotto il massimo numerico, senza presentarlo come posizione0. Fonte del comportamento Swift: loadRealResultsChart,609–665.

Fixture sintetica estesa con GPdemo7 n.d. soltanto nella serie posizioni per mostrare il marker rosso; nessun punteggio/credito o evento sportivo fittizio dedotto da n.d., metriche del campione numerico restano separate. Serie storiche null inalterate. Screenshot results-line-r4-430.png contiene dati sintetici. QA430: nessun overflow; sette marker e label verificati nel DOM.
