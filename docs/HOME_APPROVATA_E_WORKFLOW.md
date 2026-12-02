# Home approvata e proposta di workflow — 5 novembre2026

Il founder dichiara «questa schermata di home è perfetta» riferendosi alla preview locale corrente. Approvazione estetica della sola Home upcoming, non di tutte le varianti né avvio Flutter. Conservati snapshot `figma/home-approved-v1.html` e `figma/previews/home-approved-v1.png`; asset originaliStorage e nuova cartellaDrive indicata dal founder. Home è baseline di qualità per il resto.

## Confronto fra agenti

UX/UI e due mobile architect concordano sulla fattibilità di procedere con tavole HTML/CSS locali versionate, asset separati e specifiche, poi implementazione Flutter nativa. Figma opzionale: nessun nuovo servizio design a pagamento necessario per questo workflow. Il founder adotta esplicitamente il procedimento il5novembre e richiede prompt da fornire uno per volta. La sequenza è in PROMPT_DESIGN_LOCALE.md; questa richiesta prepara il piano, non avvia tutti i gruppi. Nessun'altra vista o app sviluppata da questa discussione.

Il browser non è una scorciatoia WebView e il CSS non va convertito meccanicamente in Dart. Il contratto di handoff comprende token semantici, componenti, misure/adattamenti, stati/azioni/navigazione, fixture coerenti, manifest asset e font effettivo. Temi Flutter e componenti consumano la specifica condivisa; non i pixel di uno screenshot come unica fonte.

Prima dello sviluppo: copertura di tutte le schermate/stati confermati, controlli schermo piccolo/grande, testo grande/tastiera, differenze iOS/Android, review funzionale e approvazione del founder. Dopo separato via libera: widget Flutter, confronto screenshot, test pertinenti su flussi/regole/backend e upgradeiOS. Source server/date/ruoli non si certificano attraverso l'approvazione visiva.

Font: identificare quello effettivamente renderizzato nella Home browser approvata. Non assumere che il fallbackInter del vecchio Figma debba governare la tipografia finale. Rilievo fixture punti/bonus nelle due righe demo rimane da chiudere nell'handoff, senza modificare per supposizione le regole.

Fonti tecniche ufficiali consultate5novembre: https://docs.flutter.dev/cookbook/design/themes ; https://docs.flutter.dev/ui/adaptive-responsive ; https://api.flutter.dev/flutter/flutter_test/matchesGoldenFile.html . I confronti visuali sono parte della verifica, non promessa di identità automatica fra renderer browser/Flutter.
