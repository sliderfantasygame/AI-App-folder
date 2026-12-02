# Home — tre direzioni V2, review indipendente

30 novembre 2026. Solo confronto grafico locale. Il founder ha rifiutato il garage fotografico nella Home; la moto sportiva resta approvata per creazione/modifica. Nessuna delle tre nuove Home è implicitamente approvata. Reviewer B distinto dall'autore UX; nessuna modifica UI/app/backend.

## Review source

Letti `design/proposals/home-directions-v2.js` e `.html`. Hook presente una sola volta nel solo `design/index.html`, assente in G4/G5. Il ramo si attiva soltanto con homeArt enumerato e colore supportato: action blu o rosso; softGarage/studio solo blu. La presenza di qualsiasi parametro art esclude il nuovo adapter, evitando sovrapposizione con sport-v1. Nessuna modifica/fetch del nuovo adapter senza opt-in valido.

A associa moto-blue al rider-blue di prova e moto-red all'asset rosso originale, con alt corrispondente. B/C riusano il master sportivo blu; non simulano quattro tinte mancanti. Tutti i file referenziati risultano presenti. Lo sfondo B è garage-soft, C nasconde track/checker e usa fondo/ombraCSS; A conserva la pista originale. Le trasformazioni agiscono su presentazione del solo hero, note esterne e disabilitazione del selettore di review; non cambiano fixture, ID azioni, payload o stato della squadra persistito. MutationObserver si scollega durante le proprie mutazioni.

La board dichiara proposte non consolidate, tre contesti blu e confronto rosso originale per A. Il selettore esterno bloccato impedisce una scelta incoerente col master supportato, ma non prova salvataggio o trasferimentoG4→Home. I nomi moto-blue/moto-red restano identificatori del dominio: un futuro mapping ID→asset potrà applicare il look scelto senza introdurre nuovi valori backend. Non estendere tale affermazione ai colori ancora non prodotti.

## Esito iniziale

Nessun blocker statico rilevato nel perimetro. Da ricevere catture/misure del coordinatore: titolo/moto senza overlap nelle tre direzioni a430 e320 con testo/nome lungo, asset caricati, controlli invariati, isolamento default e G4/G5. La precedente review sport-v1 non certifica questa nuova composizione. L'approvazione estetica resta del founder, senza Flutter o altre tinte automatiche.

## Chiusura confronto R2 precedente

Visionata realmente `home-directions-v2.jpg` e letto relativo QAJSON del coordinatore: tre Home430 logiche a scala0,744, immagini caricate e zerooverflow/broken; distanza titolo/box moto A0,744 e B/C2,976 nella cattura. Campioni320grande/nomilunghi nel JSON: A14,76, B/C17,22 a scala0,82, senza anomalie indicate. Variante Arossa usa asset originale con alt coerente. Il source riduceva solo il boxA a120px di altezza. Nessun blocker nel confronto locale; queste prove non costituivano approvazione estetica.

## Consolidamento A — 1 dicembre 2026

Il coordinatore riporta nuova approvazione founder della direzione A e richiesta esplicita di rispettare il colore scelto all'inizio. Questa autorizzazione supera l'attesa della scelta fra A/B/C, non approva automaticamente ogni nuova tinta generata.

Riletti `design/components.js`, `gallery.css`, `index.html`, `fixtures.json` e `proposals/home-approved-colors.html`. La Home default risolve `team.moto` tramite whitelist5ID e mapping `homeMotoArt` a rider-red/blue/green/orange/yellow. Il nome accessibile descrive pilota+moto e colore coerente. La fixture conserva moto-red; il selettore esterno o query produce una copia viewmodel per il rendering senza mutare la fixture o trasferire la scelta da G4. Valori assenti/non validi producono SVGneutro esplicitamente indisponibile, non una scelta rossa implicita. Il fallback resta proposta di presentazione distinta da UIImage vuota Swift.

`team.moto` è campo del viewmodel locale: la futura app dovrà mapparlo dal valore reale `teamMotoImagePath` senza dedurre che questi due nomi siano già schema backend identico. Conservare gli ID esistenti consente cambio asset grafico senza nuovi valori o migrazioni per il solo look; continuità onboarding/persistenza è ancora fuori dal mock.

CSS consolida dimensioni della direzioneA su Home senza cambiare griglia/logica dati. Board5colori usa la Home reale, esplicita override dimostrativo e richiede controllo visuale delle tinte. Al momento della prima lettura risultano presenti red/blue/green/orange; yellow ancora in generazione e quindi temporaneamente mancante. Il ramo di un ID valido non gestisce un file mancante come fallback: completare l'asset e verificare tutte5immagini prima di dichiarare la consegna completa. Nessun blocker logico ulteriore rilevato; QA5varianti/320grande del coordinatore ancora attesa. Nessuna modifica Flutter/backend o file condiviso da parte del reviewer.

## Chiusura tecnica cinque colori — 1 dicembre 2026

Visionata realmente `design/proposals/screenshots/home-approved-a-five-colors.jpg`: cinque scene coerenti con A, pilota e moto coordinati rispettivamente rosso/blu/verde/arancione/giallo; nome squadra, CTA, card e cinque tab mantengono leggibilità nel campione board. Letto `home-approved-a-colors-qa.json`: cinque colori e caso missing senza immagini rotte o overflow; src e label corrispondono agli ID, missing ha src nullo e descrizione neutra. Anche cinque iframe board riportano zero anomalie. La precedente assenza del giallo è quindi risolta.

**Nessun rilievo tecnico bloccante nel campione delle cinque Home.** La direzioneA è approvata dal founder; la review delle tinte verifica coerenza tecnica/visiva e non attribuisce ulteriori approvazioni estetiche. Il JSON finale riguarda colori/board, non una nuova matrice completa320grande; valgono separatamente le precedenti prove di geometriaA. Nessuna persistenza dell'app o continuità reale della scelta iniziale è stata testata. Mapping da teamMotoImagePath e differente rappresentazione della moto sportiva in creazione/modifica restano espliciti nell'handoff; le quattro tinte sport non ancora prodotte non sono coperte da questo set con pilota. Nessuna autorizzazione Flutter dedotta e nessun altro file modificato dal reviewer.
