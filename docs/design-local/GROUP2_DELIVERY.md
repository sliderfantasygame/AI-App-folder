# Gruppo 2 — consegna

18 novembre 2026. **Completato e revisionato localmente; approvazione estetica founder in attesa.** Nessun avvio Flutter o gruppo 3.

Preview: http://127.0.0.1:8965/design/group2/index.html?state=edit&width=430

## Materiale

- 27 scenari e mappa ID10–14/23–24: [copertura](../../design/group2/COVERAGE.md).
- Componenti, misure, adattamenti, navigazione, asset e futuro handoff: [specifiche](../../design/group2/HANDOFF.md).
- Regole e fonti Swift/tour: [contratto funzionale](GROUP2_FUNCTIONAL.md).
- Revisioni indipendenti: [funzionale A](GROUP2_REVIEW_FUNCTIONAL.md), [responsive B](../design/GROUP2_REVIEW_RESPONSIVE.md). Entrambe chiuse senza rilievi bloccanti sul perimetro locale.
- Screenshot reali: `design/group2/screenshots/{stato}-430.png`; grafici `statsDemo` con dati interamente sintetici, distinti dai dati osservati nel tour.

## Verifiche effettive

27 scenari a430px: nessun asset rotto, overflow orizzontale o target censito sotto48CSSpx (`browser-qa.json`). Campione di7scenari ×320/390/430 ×testo normale/grande:42controlli con gli stessi esiti (`responsive-qa.json`). Questa matrice non equivale a27scenari a ogni dimensione; i valori scroll della prima lettura possono essere intermedi.

Prova definitiva fondo320grande: editor644/644 e statistiche1294/1294, contenuto finale sopra il footer; evidenza `final-scroll-proof.json` e PNG `*-final-end.png`. Le altre catture con suffisso end possono mostrare movimento intermedio e non certificano il fondo.

Interazioni provate dal coordinatore: Avanti vuoto valida e conserva bozza; Pedro22,6→demo20 porta spesa115,9/saldo4,1/cambi1; ripristino torna118,5/1,5/0. InfoPedro apre stats-only senza risultati/statistiche attribuiti da Izan; cambio2025 conserva pilota e modalità; ritorno al picker24,1. Procedi winter mostra spiegazione del ramo vuoto senza creazione reale. Tabella grafici espande i valori sintetici equivalenti.

## Limiti e decisioni

Winter con Procedi diretto è proposta di presentazione rispetto all’alert Swift. Grafici sintetici servono a mostrare il layout popolato; serie storiche non acquisite restano null. Nessuna richiesta backend o salvataggio reale. Font effettivo, accessibilità e comportamento nativi restano da verificare in sviluppo; lo stress test CSS non certifica Dynamic Type. Le tavole non risolvono i rilievi di enforcement server già documentati.

Si attende feedback estetico sulle tavole. Lo sviluppo Flutter richiede autorizzazione separata.


18novembre2026, feedback founder: tutte le tavoleG2 apprezzate, unica richiesta di revisione risultati in gara. R4 sostituisce barre con linea; marker oro1°, argento2°, bronzo3°, rosso n.d., blu altre posizioni, confermati esplicitamente. Specifica aggiornata in design/group2/HANDOFF.md e screenshot results-line-r4-430.png. Nessun Flutter.


18 novembre2026: il founder approva esplicitamente anche la revisioneR4 («perfetto!») e autorizza il gruppo3. Gruppo2 approvato esteticamente; questa approvazione non avvia Flutter.
