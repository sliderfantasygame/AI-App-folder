# Slider — set completo di immagini V3

31 ottobre 2026. Versione basata sui feedback più recenti, che prevalgono sulle V1/V2. Immagini esplorative prima di Figma; nessuna approvazione finale né implementazione.

## Vincoli consolidati

- Base01 editoriale chiara; Home compatta e box GP ridotti. Bandiere circolari.
- Caschi esclusivamente per piloti. Squadre: propria immagine/logo/foto; profilo: identità utente. Non riutilizzare casco come segnaposto squadra. Il logo Slider originale rimane un asset di marca distinto.
- Modifica lineup V2B e dettaglio pilota V2C restano i riferimenti apprezzati.
- Classifica generale sulla linea01, righe e numeri allineati, immagini squadra.
- Punteggi pilota in ordine discendente con badge colorati originali Drive. Formazione invece2×3 per categoria, non ordinata per punti.
- Cinque tab e controlli Apple HIG; ispirazione documentata Leghe Fantacalcio/FantaLab senza nuove feature.
- Logo originale e valori mainBlue/mainPurple sono vincolanti. Le immagini generate non sono la sorgente definitiva degli asset o dei colori: Figma userà file/valori originali.

## Indice tavole raster (tre schermate ciascuna)

| File | Contenuti |
|---|---|
|[01-r2.png](/Users/stefano/Desktop/Slider/output/design-v3/01-r2.png)|Splash, login, registrazione|
|[02-r2.png](/Users/stefano/Desktop/Slider/output/design-v3/02-r2.png)|Recupero password, verifica email, ingresso Apple sistema|
|[03-r2.png](/Users/stefano/Desktop/Slider/output/design-v3/03-r2.png)|Scelta campionato, crea lega, entra in lega|
|[04-r2.png](/Users/stefano/Desktop/Slider/output/design-v3/04-r2.png)|Nome/logo/moto, rosa vuota, selezione pilota|
|[05-r2.png](/Users/stefano/Desktop/Slider/output/design-v3/05-r2.png)|Rosa creata, modifica lineup, lineup live sola lettura|
|[06-r4.png](/Users/stefano/Desktop/Slider/output/design-v3/06-r4.png)|Home upcoming, live, attesa risultati|
|[07-r2.png](/Users/stefano/Desktop/Slider/output/design-v3/07-r2.png)|Punti pilota, statistiche, selettore stagione|
|[08-r2.png](/Users/stefano/Desktop/Slider/output/design-v3/08-r2.png)|Classifica generale, risultati GP, punti piloti squadra|
|[09-r3.png](/Users/stefano/Desktop/Slider/output/design-v3/09-r3.png)|Squadre lega, rosa altra squadra, mie squadre|
|[10-r2.png](/Users/stefano/Desktop/Slider/output/design-v3/10-r2.png)|Impostazioni, modifica squadra, sheet moto|
|[11-r2.png](/Users/stefano/Desktop/Slider/output/design-v3/11-r2.png)|Gestione leghe, squadre amministrate, conferma eliminazione account|
|[12-r2.png](/Users/stefano/Desktop/Slider/output/design-v3/12-r2.png)|News, articolo esterno, compositore feedback sistema|
|[13-r2.png](/Users/stefano/Desktop/Slider/output/design-v3/13-r2.png)|Informazioni, crediti risorse, regolamento|
|[14-r2.png](/Users/stefano/Desktop/Slider/output/design-v3/14-r2.png)|Privacy, termini, picker immagine sistema|
|[15-r2.png](/Users/stefano/Desktop/Slider/output/design-v3/15-r2.png)|Home in attesa risultati, risultati vuoti, pausa invernale|
|[16-r2.png](/Users/stefano/Desktop/Slider/output/design-v3/16-r2.png)|Limite cambi, budget insufficiente, salvataggio fallito|

## Evidenza e limiti

Confrontare docs/DESIGN_DECISIONS.md e docs/context/SCREEN_COVERAGE_REVIEW.md: osservato nel tour, ricostruito dal sorgente e proposta di presentazione sono distinti. Dati e date degli esempi non attestano stato attuale. Viste sistema e contenuti web mantengono i loro contenitori/ruoli: nessun nuovo contratto, consenso, account o messaggio è stato inviato.

Winner inclusa su conferma esplicita del founder del 31 ottobre. La tavola17 raster non è presente: viene ricostruita direttamente in Figma dalla fonte Swift. Il codice richiede stagione terminata e squadra vincitrice; non compare sempre. Non si afferma la copertura di ogni combinazione di ruoli, lingua, dimensione testo, errore o evento stagionale mediante un'immagine statica. Il set copre schermate inventariate e stati principali; test responsive/accessibilità e casi limite richiedono ancora specifiche e collaudo.

Modifica/visualizza e abilitazione dipendono dalle regole documentate in docs/database/INSPECTION_2026-10-30.md e nelle review Swift/backend. Live non significa riapertura immediata a fine GP; l'attesa risultati può proseguire. Budget/max2 mostrati sono esempi con baseline disponibile, non regole universali hardcoded.

## Badge originali consultati

Cartella Drive https://drive.google.com/drive/folders/1SJhkBTLXFZU2kgYyk99beNLJ0OgIqXSP : chrono-new.png (verde), finished-new.png (viola), overtake-mew.png (giallo), injured-new.png (croce rossa), crash-new2.png (rosso), red-helmet-new.png (rosso). Copie non modificate in assets/badges. I nomi originali sono preservati, incluso overtake-mew. Non confondere badge casco rosso con ritratto/identità della squadra.

## Stato revisione

Aggiornamento4novembre: immagini archiviate nelle revisioni sopra. Il founder autorizza la costruzione Figma secondo i feedback, con revisione indipendente; non equivale ad approvazione delle tavole Figma definitive. Discrepanze residue15/16 da correggere nel passaggio: docs/figma/DECISION_LOG.md. Prompt set in PROMPTS.json, generazione built-in image_gen. Flutter non avviato.
