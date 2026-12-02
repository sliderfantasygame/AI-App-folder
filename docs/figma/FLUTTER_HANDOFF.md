# Handoff Figma → Flutter

4 novembre 2026. Fase Figma autorizzata dal founder, riferita dal coordinatore. Questo documento specifica fattibilità, vincoli e verifiche della futura implementazione; non avvia sviluppo, non sceglie dipendenze definitive, non modifica Swift/Figma/Firebase. Le indicazioni precedenti che dicono «Figma attende approvazione» sono cronologia precedente a questo via libera; non implicano approvazione automatica delle nuove tavole.

## Fonti e precedenza

Letti README, errori.md, DESIGN_DECISIONS, TOUR (la sezione Chiusura prevale sulle tabelle iniziali), MATRICE_PARITA (aggiornamento conclusivo), BASELINE_SWIFT, FLUTTER_AUDIT, DRIVE, UX_RESEARCH, SCREEN_COVERAGE_REVIEW, LINEUP_DATES_SWIFT, LINEUP_BACKEND_REVIEW e WINNER_REVIEW. Riferimenti sotto relativi a `docs/` salvo indicazione diversa.

**R**: osservato nel tour, senza certificare tutte le operazioni o equivalenza con il binario App Store. **C**: sorgente statico. **D**: decisione founder. **P**: proposta progettuale. Ogni nodo Figma deve riportare ID di copertura, stato, livello di evidenza e dati dimostrativi; il collegamento al node ID reale si aggiunge quando il designer lo restituisce, senza inventarlo.

## Fattibilità e mappatura componenti

Il linguaggio chiaro/editoriale e la struttura censita sono realizzabili con layout Flutter, componenti riutilizzabili e asset originali. È una valutazione architetturale: nessuna build o prova di prestazioni è stata eseguita. Nomi qui proposti per il futuro codice, non componenti già presenti o vincolanti.

| Componente Figma / futuro widget | Dati e varianti | Collegamento funzionale |
|---|---|---|
| AppShell / SliderShell | Cinque destinazioni Home, Classifiche, Leghe, News, Impostazioni; selezione e stack | D; TabBarCoordinator. Nessuna tab Salva o Mercato; flussi focalizzati senza tab quando previsto |
| ContextHeader | Lega/squadra, selettore contesto, immagine squadra | H01/L01; non usare bandiera circuito o casco come identità squadra |
| GPCard | Upcoming, live, completed/attesa, circuito assente; data e azione | H01; card compatta e bandiera circolare D; niente meteo/giri inventati |
| TeamIdentity / RiderIdentity | Asset team oppure casco senza volto, nome/numero pilota | D; due componenti distinti, fallback distinti |
| LineupSection / RiderSlot | Due slot per categoria; vuoto/selezionato, edit/view, valore e residuo | G03/H02; rosa 2×3 a dimensione normale, non classifica per punti |
| RiderPicker | Categoria, selezione corrente, azione informativa separata dalla scelta | C RidersModal; nessuna ricerca/filtro nuovo senza fonte |
| BudgetSummary / ChangeSummary | Crediti e differenza dalla baseline; loading/invalid | C; 120/125 e limite cambi non sono costanti universali desunte dai mockup |
| StandingRow / TeamResultRow | Posizione, immagine squadra, punti; variante propria squadra | C01; tap classic e lastGP non equivalenti: solo percorso verificato dal routing |
| RiderPointsRow / PointsBreakdown | Casco, nome, punti discendenti, badge originali e significato testuale | D/R; dettagli bonus/malus da campi reali |
| StatisticsSection / SeasonSelector | Periodo, medie/grafici e dati testuali; vuoto/errore | R01; 2026 osservato, menu 2025 osservato ma selezione non esercitata |
| FormField / ActionButton | Etichetta, helper/errore, focused/disabled/loading; tastiera | A02/G01/G02; signup nome/cognome/email/password C, non checkbox nuova |
| SettingsRow / InformationList | Destinazione, valore, disclosure o azione distruttiva pertinente | S01/S02; team editor, moto, leghe, pagine informative |
| StatusPanel | Caricamento, vuoto, rifiuto certo, esito sconosciuto; azione solo se prevista | P presentazione coerente; non confondere vuoto con rete fallita |
| WinnerPresentation | Nome/immagine squadra, lega, podio/coriandoli, X | D/C; nessun nuovo Condividi/Riscatta/inventario premi |

Le liste devono supportare rendering progressivo senza altezza fissa dell'intera pagina. Grafici e scorciatoie non aggiungono metriche non disponibili. Separare dati di dominio da formattazione e navigazione; non legare il widget al percorso Firestore o a credenziali.

## Spaziatura: linee guida e proposta Slider

Apple raccomanda layout adattabili, safe area, allineamenti e raggruppamento visivo; non prescrive una griglia universale di 8 pt per ogni schermata iPhone. Non trasferire al telefono i numeri della sezione tvOS della stessa pagina. [Apple HIG Layout](https://developer.apple.com/design/human-interface-guidelines/layout).

Apple indica controlli con area di interazione almeno 44×44 pt; Android raccomanda almeno 48×48 dp. La dimensione visiva dell'icona può essere inferiore al target. Le unità di progetto sono logiche, non pixel fisici dello screenshot. [Apple UI tips](https://developer.apple.com/design/tips/), [Android accessibility](https://developer.android.com/guide/topics/ui/accessibility/views/apps-views?hl=en).

**Scala P, da armonizzare con le variables Figma effettive:** 4, 8, 12, 16, 24, 32 unità logiche. Proposta: gap icona/testo 8; elementi nella card 12; padding card e margine pagina compatta 16; sezioni 24; separazioni maggiori 32. Questi valori sono scelte Slider, non certificazione HIG. Non applicarli alle safe area o ai controlli OS: gli inset sono dinamici. Altezza azione primaria proposta 48 minimo, espandibile con etichetta; non imporre un'altezza massima al testo grande.

Figma: Auto Layout, contenuti Hug/Fill coerenti, spaziature nominate, target interattivi visibili in una variante annotata. Evitare coordinate assolute per testi, righe e form; decorazioni possono essere sovrapposte purché non oscurino contenuti.

## Responsive, testo e accessibilità

- Prove di design P a larghezze 320, 360, 390 e 430 logiche, oltre a una finestra larga: sono casi di verifica, non elenco di dispositivi supportati o breakpoint definitivi. Supporto tablet/landscape e minimi OS restano decisioni da confermare.
- La rosa conserva due slot per categoria. A testo grande progettare una variante a colonna singola per categoria se due colonne non bastano: è un adattamento P da approvare, non una modifica al numero di piloti. Non ridurre automaticamente font o nomi per conservare la griglia.
- Righe classifica: punti e posizione leggibili, nome a capo, altezza elastica. Dettaglio e selettori devono rendere disponibile il nome completo. Non troncare l'unico identificatore o il messaggio d'errore.
- Form con tastiera: campo attivo, errore e azione raggiungibili tramite scroll; non sovrapporre CTA alla tastiera. Specificare safe area superiore/inferiore, barra navigazione e inset tastiera separatamente. Flutter espone questi contesti tramite SafeArea/MediaQuery. [Flutter SafeArea](https://docs.flutter.dev/ui/adaptive-responsive/safearea-mediaquery).
- Conservare preferenze testo di sistema, incluso Dynamic Type iOS. Nel futuro Flutter usare la strategia TextScaler del contesto, senza bloccarla a 1 o moltiplicare manualmente ogni misura. Android supporta scaling font fino a 200% da Android 14: collaudare anche il massimo e la crescita non uniforme dei testi. [Android 14](https://developer.android.com/about/versions/14/features), [Flutter Text API](https://api.flutter.dev/flutter/widgets/Text-class.html).
- Nelle tavole includere almeno home, lineup, classifica e un form con nomi lunghi, IT/EN e testo ingrandito. I grafici richiedono etichette/valori leggibili; badge con significato testuale, stato selected/disabled comunicato anche oltre il colore. Verificare VoiceOver/TalkBack e ordine del focus nella futura app.
- Winner e altre animazioni devono avere variante con movimento ridotto; nessuna informazione disponibile solo durante i coriandoli. Questo è requisito di adattamento proposto, non comportamento runtime già provato.

## Superfici iOS e Android

Condividere identità Slider e contenuto; adattare navigazione indietro, transizioni, scrolling, editing testo, dialoghi e sheet al contesto. Flutter documenta adattamenti automatici per alcuni comportamenti, ma le convenzioni UI richiedono scelte esplicite: un solo widget non garantisce automaticamente una superficie nativa. [Flutter platform adaptations](https://docs.flutter.dev/ui/adaptive-responsive/platform-adaptations).

| Superficie | Handoff richiesto |
|---|---|
| Barre sistema | Annotare aree OS, non esportarle come immagini nell'app. Android edge-to-edge richiede gestione inset; non fissare un padding copiato da iPhone. [Android edge-to-edge](https://developer.android.com/develop/ui/views/layout/edge-to-edge) |
| Back e dismiss | Back di sistema Android, gesto/back iOS, chiusura esplicita per modali; specificare ritorno e stato mantenuto. Non usare chiusura forzata app come requisito della webview: nel tour era limite dell'automazione |
| Apple login | Contesto del pulsante e stati annullamento/errore; autenticazione delegata alla superficie/provider appropriati. Continuità account Android da validare, nessuna configurazione OAuth assunta |
| Foto e permessi | Picker/permessi di sistema con ritorno, annullamento e rifiuto; non disegnare una libreria foto proprietaria |
| News, privacy, termini, regolamento | Contenitore, titolo e uscita; contenuti reali e consensi del relativo sito, non testi generati o accettazione simulata |
| Feedback email | Compositore disponibile/indisponibile e annullamento; su Android risoluzione app email da verificare, non nuovo form di invio backend |
| Notifiche | Prompt OS e stato rifiutato nel tour; nessuna promessa di push già collaudato |

## Token e asset autorevoli

- `assets/brand/colors.json` conserva RGBA originali: mainBlue (0, 0.5688244048, 0.9686274529, 1); mainPurple (0.6760926863, 0.5405423641, 1, 1). Fonte Swift e commit in context/DRIVE.md. Preservare precisione e provenienza; eventuale conversione nel renderer va verificata, non campionata dai PNG generati.
- Logo: `assets/brand/slider-logo-original.png`. Badge: `assets/badges/chrono-new.png`, `finished-new.png`, `overtake-mew.png`, `injured-new.png`, `crash-new2.png`, `red-helmet-new.png`. Preservare associazione del significato, colori, aspect ratio e nomi originali. Un badge casco rosso non è l'avatar squadra.
- Caschi pilota: risolvere file originali e mapping rider ID prima dell'export finale; non trattare il ritaglio di una tavola ImageGen come originale. Foto/loghi squadra e profilo hanno fallback propri.
- Token semantici separati: brand, testo primario/secondario, superficie, bordo, azione, errore, selected/disabled. I colori brand restano invariati; contrasto delle combinazioni va misurato. Non assumere testo bianco leggibile su entrambi né cambiare il brand per nascondere un problema di contrasto: scegliere ruoli/supporti adatti e verificare.
- Font e dimensioni definitive seguono la biblioteca Figma approvata; non distribuire font di piattaforma fuori dalle relative licenze. Stili tipografici semantici e fallback per piattaforma, non testo rasterizzato. Nessun dark mode nuovo è promesso da questo handoff.

## Stati e regole da preservare senza inventare garanzie server

Upcoming modificabile dipende anche dai risultati del GP precedente; live è sola lettura; completed distingue risultati pronti/attesa; assenza circuito e tipo sconosciuto sono casi distinti. Il countdown visuale non autorizza la modifica e non stabilisce da solo la scadenza. Il limite due, quando applicabile, conta nuovi ID rispetto a lastRidersIDs, non tap o salvataggi. La pausa invernale ha percorsi diversi nel sorgente: non uniformarli senza decisione esplicita. Fonti: LINEUP_DATES_SWIFT e LINEUP_BACKEND_REVIEW.

La review statica backend ha rilevato assenza di alcuni controlli nel percorso esaminato; commit/deploy non equiparati. La tavola non deve far credere che UI disabilitata significhi enforcement server verificato. La futura integrazione richiederà verifica in ambiente isolato. Nessuna correzione backend è autorizzata da questo documento.

Salvataggio: distinguere invio, successo confermato, rifiuto certo e timeout/esito sconosciuto. Per quest'ultimo proposta copy: «Non è stato possibile confermare il salvataggio. Verifica la formazione prima di riprovare». Non dichiarare «non salvato» se il server potrebbe avere concluso.

Winner dipende dai flag e dati censiti in WINNER_REVIEW: non mostrare la schermata perché la posizione è 1. Testo badge futuro è contenuto esistente, non prova della sua assegnazione futura. Classifica vuota, risultati vuoti, team senza piloti e latecomer rimangono stati diversi.

## Criteri di accettazione dell'handoff

1. Ogni vista/variante dell'inventario, compresa Winner, ha ID, fonte R/C/D/P, node ID reale e stato approvazione. Non chiudere una riga della matrice grazie alla sola presenza di un frame.
2. Componenti con varianti normal/pressed/focus/disabled/loading/error quando pertinenti; proprietà e token corrispondono a un unico registro condiviso. Annotare cosa succede al tap e dove si torna.
3. Nessun overflow alle larghezze di prova, con testo grande, nomi lunghi, IT/EN e tastiera. Target 44 iOS/48 Android, ordine di lettura e significato non affidato solo al colore.
4. Asset originali collegati; casco/team/profilo non confusi; badge corretti; zero credenziali, testi legali inventati o feature roadmap importate.
5. Scenari dominio espliciti: budget insufficiente, duplicati/incompleto, baseline cambi vuota/popolata, limite superato, finestra cambia durante editor, attesa risultati, stagione assente e fine stagione. Stato attuale e proposta di correzione restano distinguibili.
6. Reviewer diverso dall'autore verifica tavole e handoff. Nella fase Flutter autorizzata: PR per incremento, prove native e integrazione pertinenti, aggiornamento errori.md. Una revisione Figma non certifica build, server o parità finale.

## Questioni residue e limiti della ricerca

Confermare node ID e nomi finali componenti, font, dispositivi/orientamenti supportati, mapping caschi originali, politica delle modifiche non salvate, comportamento dei casi limite e revisione backend effettivamente distribuita. Non dedurre ambiente system dal nome dell'account test.

Fonti web primarie consultate il 4 novembre 2026. La pagina Typography Apple e il suo link Markdown non sono risultati leggibili con il tool; nessuna misura tipografica specifica è stata attribuita a quella pagina. Anche la vecchia URL Flutter sul nonlinear scaling non era accessibile: usati API Text e documentazione Android ufficiali citati sopra. La scala Slider e i casi responsive restano proposte da validare nelle tavole.
