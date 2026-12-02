# Revisione indipendente — sola Home locale R3

5 novembre 2026 · architect A. Consultato `errori.md`. Nessuna chiamata Figma, nessuna modifica app, dati o script. Esaminati screenshot effettivo `previews/home-sample-only-r3.png`, HTML, specifica, preparer Python e script nativo preparatorio.

**Esito:** campione utilizzabile per il giudizio estetico del founder, ancora pendente. Nessun difetto funzionale bloccante dimostrato nel singolo stato illustrato. Non costituisce approvazione Figma, parità Flutter o verifica di interazioni: lo screenshot è HTML locale; quota Figma bloccata, script nativo non eseguito.

## Riscontri

- Cinque destinazioni visibili e corrette: Home, Classifiche, Leghe, News, Impostazioni. Entrambe le righe punteggio leggibili, ordine 36,0 → 32,0. Nessun taglio sostanziale osservato nella cattura R3.
- HTML righe 7–8 usa `assets/circuits/slider-sepang.png` e `slider-mandalika.png`, coerenti con Malaysia/Indonesia e bandiere my/id. Provenienza documentata in `assets/circuits/SLIDER_ORIGINALS.md`: copie FirebaseStorage `circuitImages/malesia.png` e `mandalika.png`. Non sono usati i precedenti SVG Commons. Questa review verifica collegamenti e rappresentazione locale, non ripete il download né certifica l'identità remota byte per byte.
- HTML righe 10–11 usa finished/chrono/overtake da `assets/badges-drive-selected`, cartella Drive confermata dal founder `1pqefOxDTj1RPtDR_1tYVklGVg0u0AKDT`, con file sorgente elencati nel relativo README. Il preparer richiede gli hash effettivi di questi tre asset e dei due circuiti; non contiene loro hash sostitutivi inventati.
- Stato illustrato compatibile con `nearest.gpType = upcoming` e `replaced.calculatedResults = true`: Modifica lineup e Mostra risultati entrambi abilitati. La specifica include correttamente il caso previous assente. Fonte Swift dettagliata: `docs/context/LINEUP_DATES_SWIFT.md`, LoadHomeUseCase righe 105,164,179–189. Il countdown è dimostrativo, non verifica né determina l'abilitazione.
- Dati, caschi e tempo residuo sono dichiarati dimostrativi nel pannello esterno dell'HTML. La cattura `capture=1` nasconde quel pannello: presentare sempre l'immagine con una didascalia che conservi questa qualificazione. Nessuna affermazione sul GP odierno.

## Rilievi sostanziali prima dell'handoff

1. **Definire una fixture coerente per badge e punti.** Attualmente HTML e script assegnano gli stessi tre badge a entrambi i piloti senza un record di risultato sottostante. In Swift i badge dipendono dai booleani del singolo risultato (`RiderHomeTableViewCell.swift:202–205`); pole vale +10, gara conclusa +1, sorpassi usa il valore `overtakes` (`RiderDetailStatView.swift:95–111`). Non si può dedurre dalla sola cifra 36 una contraddizione: per esempio punti gara 20 + pole 10 + conclusa 1 + sorpassi 5 sarebbe compatibile. Se invece si intende la fixture 25 + 10 + 1, il badge sorpassi non è giustificato. Documentare punti gara e bonus dei due record demo oppure rimuovere i badge non supportati dalla fixture scelta; non inventare nuove regole. Il numero a sinistra della lista non prova la posizione di arrivo in gara.
2. **Stati Live/Attesa ancora da verificare.** La specifica li descrive, ma HTML e script costruiscono soltanto upcoming abilitato + precedente calcolato. È un limite dichiarato e accettabile per l'attuale giudizio sulla sola Home. Prima dell'handoff servono rappresentazioni: Live → Visualizza lineup sola lettura; previous non calcolato → modifica e risultati disabilitati con spiegazione; previous assente → modifica consentita. Non usare il solo termine “gara completata” come sostituto del flag calculatedResults.
3. **Script nativo: preflight non ancora completo.** Verifica la presenza degli hash, ma recupera variabili per nome senza validare che tutte le chiavi richieste esistano prima di creare nodi. Se una variabile manca, `fill` può fallire dopo una creazione parziale. Prima dell'esecuzione futura controllare pagina, variabili e asset reali; non eseguito né corretto in questa review. La descrizione del componente deve inoltre esplicitare “previous assente oppure calcolato”, non soltanto “requires previous calculated results”.

## Limiti e decisione

Il contenuto è statico: tap, scorrimento, transizioni, accessibilità e safe area reali non collaudati. Alcuni paragrafi storici della specifica/resume citano ancora circuiti Commons o upload di soli due asset, ma le intestazioni vincolanti aggiornate e i percorsi del codice corrente selezionano correttamente PNG Storage e nuovi badge. Conservare la precedenza delle istruzioni aggiornate quando si riprende Figma.

Nessuna estensione alle altre viste da questa review. Rimangono giudizio estetico founder e verifica effettiva della futura costruzione Figma.
