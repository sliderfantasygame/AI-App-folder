# Checklist breve per review dei frame

4 novembre 2026. Derivata da FLUTTER_HANDOFF.md. Stato: pronta per verifica, **nessun frame ancora approvato da questa checklist**. File indicato dal coordinatore: `ZeuUMAm7sIvJNwkdqjbOQy`; attendere gli ID dei frame reali dal designer. Review in sola lettura, nessuna mutazione Figma.

Per ogni controllo registrare node ID, variante/dimensione, evidenza visuale o proprietà ispezionata, esito (passa / rilievo / non verificabile) e azione richiesta. Non usare «passa» per un requisito dichiarato ma privo di prova. Un frame statico non certifica VoiceOver, TalkBack, font scaling runtime o gestione tastiera nativa.

| ID | Controllo sul frame reale | Prova minima |
|---|---|---|
| F01 | Home, lineup, classifica e form non tagliano nomi, valori o azioni nelle larghezze previste | Frame stretto e nominale; proprietà Auto Layout/Hug/Fill e screenshot |
| F02 | Testo ingrandito espande righe/card; non viene ridotto per adattarsi | Variante testo grande con nome lungo; lineup conserva sei slot e categorie, eventuale colonna singola esplicitata come adattamento |
| F03 | Form con tastiera mantiene campo, errore e azione raggiungibili | Variante tastiera/inset e annotazione scroll; niente altezza pagina rigida |
| F04 | Touch target almeno 44×44 iOS e 48×48 Android | Bounding box interattivo, non solo dimensione dell'icona; nessuna sovrapposizione target |
| F05 | Android ha insets e back/dismiss propri, senza barre iOS copiate | Variante/annotazione Android per shell, sheet e webview; ritorno specificato |
| F06 | Logo, colori e badge originali; immagini pilota/team/profilo distinte | Binding token e origine asset; nessun ritaglio del mockup usato come asset originale |
| F07 | Contrasto misurato della combinazione effettiva, anche selected/disabled | Colori foreground/background effettivi e rapporto; non dedurre leggibilità dal solo nome token |
| F08 | Cinque tab nella shell; flussi focalizzati e navigazione coerenti | Frame/prototipo reale; classifica classic e lastGP non assumono stesso tap |
| F09 | Stati dominio e salvataggio espliciti senza nuove feature | Upcoming/live/attesa, edit/view, errore certo/esito sconosciuto; Winner condizionale, nessuna azione premio nuova |
| F10 | Badge, grafici e stati comprensibili anche senza colore/animazione | Testi/etichette e annotazioni ordine lettura; variante movimento ridotto Winner |
| F11 | Componenti e varianti mappabili a Flutter senza rasterizzare la UI | Testi e layout editabili, istanze/componenti/variables reali, elenco stati mancanti |
| F12 | Copertura tracciabile e approvazioni distinte | ID inventario → node ID → fonte R/C/D/P → stato review; annotare mancanti invece di inferirli |

## Nota contrasto dal coordinatore

Calcolo sRGB riferito dal coordinatore sui colori originali: mainBlue/bianco circa 3,28:1, mainBlue/nero 6,40:1; mainPurple/bianco 2,68:1, mainPurple/nero 7,83:1. Sono valori di queste coppie pure, non misure dei frame: testi scuri diversi dal nero, trasparenze, gradienti e superfici richiedono ricalcolo effettivo. Preservare il brand e scegliere foreground/superfici adatti. Non usare questi numeri come approvazione automatica di tutti gli stati.

Le fonti primarie per target, layout e adattamento sono riportate in FLUTTER_HANDOFF.md. La scala 4/8/12/16/24/32 rimane una proposta Slider, non una prescrizione HIG.

## Registro risultati

In attesa dei frame pronti e degli ID dal designer. Nessun rilievo visivo formulato per supposizione; nessun risultato runtime dichiarato.
