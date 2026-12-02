# Proposta moto sport — review indipendente

30 novembre 2026. Reviewer mobile architect B. Solo proposta di design, senza approvazione estetica dedotta. Il founder ha rifiutato l'estetica delle moto native; questa iterazione valuta un master blu generato. Gli altri quattro colori non sono ancora prodotti o approvati.

## Stato delle prove

Asset locale `assets/design-proposals/moto-sport-v1/moto-blue.png` presente. Adapter opt-in e board Home/G4/G5 in preparazione al momento di questa prima lettura: nessun esito runtime o visivo dichiarato. Le prove della correzione precedente non approvano questo nuovo look.

## Contratto da verificare

`art=sport-v1` deve cambiare soltanto il rendering della proposta. Senza opt-in: nessuna fetch/mutazione dell'adapter e default invariato. Con opt-in: bozza, fixture, ID moto, attributi azione, payload e stato squadra non cambiano; solo gli asset di presentazione esplicitamente previsti sono sostituiti. Il master blu non va etichettato come rosso/verde/arancione/giallo. La board deve dichiarare che confronta una proposta blu in tre contesti, senza affermare selezione o persistenza reale tra pagine.

Preservare gli identificatori già usati dal dominio (`moto-red`, `moto-blue`, `moto-green`, `moto-orange`, `moto-yellow`) consente una nuova rappresentazione tramite mapping ID→asset nella UI. Non occorrono nuovi colori di dominio o migrazione dei dati per il solo look, purché il futuro renderer mantenga il contratto del valore salvato e gestisca esplicitamente valori assenti/non riconosciuti. Questa è fattibilità architetturale, non verifica di integrazione backend. Per ora esiste soltanto il mapping approvabile del master blu; non generalizzare a cinque asset inesistenti.

## Preflight già revisionato

`docs/PREFLIGHT_FLUTTER.md` e `docs/PROMPT_SVILUPPO_FLUTTER.md` distinguono preparazione da autorizzazione, richiedono ambiente isolato e verifica toolchain, preservano main/checkout e rimandano integrazioni/pubblicazione al mandato appropriato. Font effettivo, localizzazione EN, stato condivisoG4→G2 e superfici native restano attività future esplicite. Il prompt dovrà riferirsi alla versione grafica effettivamente approvata, non fissare per errore l'estetica appena rifiutata. Preservare ID/dati non significa obbligare all'uso visuale delle vecchie icone.

Nessuna modifica a UI, fixture, backend o Flutter da parte del reviewer. Review finale adapter/board ancora da completare.

## Review source adapter e board

Letti `design/proposals/moto-sport-v1.js` e `.html` dopo consegna UX. Attivazione soltanto con entrambe le query `art=sport-v1&moto=moto-blue`; senza questi valori non viene eseguita la trasformazione. Tre iframe riusano Home/createTeam/editTeam reali, con titolo e nota esterna che dichiarano master blu e mancata persistenza. L'adapter sostituisce src/alt delle immagini designate, caption, selezione aria della moto blu e blocca controlli colore/invio; non modifica fixture, ID o payload. `MutationObserver` applica la rappresentazione anche dopo rerender, scollegandosi durante le proprie mutazioni. I controlli submit effettivi G4/G5 corrispondono al selettore disabilitato.

Nessun blocker statico rilevato. Il dominio della bozza può restare rosso: la proposta blu è una sovrapposizione visuale esplicitamente dichiarata e gli invii sono disabilitati, quindi non rappresenta una selezione persistita né un flusso funzionale completo. La futura implementazione dovrà invece rendere direttamente l'asset del valore reale, senza mantenere questo adapter di review. Prove browser/catture del coordinatore ancora da integrare; approvazione estetica esclusivamente del founder.

## Chiusura tecnica R2

Visionate indipendentemente le due catture `design/proposals/screenshots/moto-sport-v1-three-contexts.jpg` e `moto-sport-v1-320-large-long.jpg`; letto `moto-sport-v1-qa.json`. La stessa moto blu appare nei tre contesti senza coprire nome/azioni; immagine squadra e caschi piloti restano separati. La board esplicita proposta non consolidata e invii disabilitati. Nel campione Home320 con testo/nome lungo il titolo è interamente leggibile e la moto rimane sotto; contenuti successivi scorrevoli.

JSON coordinatore: tutte3immagini caricate dallo stesso master, broken0 e overflow0; submit disabilitati nei moduli (la Home non ha un modulo di invio). Home430 nella cattura a scala0,82: titleBottom156,62 < bikeTop159,90; Home320: titleBottom478 < bikeTop499, distanza21. Il primo overlap riferito dal coordinatore risulta corretto nel campione finale. Dimensioni opt-in della moto non cambiano gli ID o l'altezza del contenitore hero.

**Esito: nessun rilievo tecnico bloccante nel campione verificato.** Questa è ancora una proposta con unico master blu, non approvazione estetica né set completo a5colori. Il mock non trasferisce bozza/scelta, non esercita backend e non costituisce implementazione Flutter. Le note storiche di attesa sopra sono superate soltanto dalle prove specifiche qui elencate. Aspettare il giudizio founder prima di produrre altri colori o consolidare il look.


### R4 — garage, 30 novembre

Founder approva la direzione moto e richiede garage in Home. Review B in sola lettura: modifica scena limitata alla hero nel ramo opt-in, nessuna modifica stato/payload; altre viste conservano stesso master. QA browser coordinatore: garage caricato, immagini rotte0, overflow0 nel riferimento430; maschera di sfumatura rende uniforme il passaggio dal titolo bianco al box. Catture `design/proposals/screenshots/home-garage-v1.jpg` e `moto-garage-three-contexts.jpg`. Nessun avvio Flutter, altre quattro tinte non incluse in questa revisione.
