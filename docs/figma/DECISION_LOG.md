# Passaggio a Figma — 4 novembre 2026

## Rettifica del metodo — 5 novembre 2026

Il founder giudica le tavole Figma troppo semplici rispetto ai concept: l'obiettivo è aumentarne precisione/dettaglio per il successivo sviluppatore senza impoverire la qualità visiva. Il coordinatore riconosce lo scostamento di esecuzione, oltre ai problemi tecnici. Nuovo mandato esplicito «vai»: lavorare soltanto sulla Home campione fedele a06-r4; confronto e giudizio founder prima di estendere il metodo a lineup/dettaglio/altre viste. Conservare le29bozze, senza usarle come riferimento approvato per Flutter.

Verifica unica quotaFigma5novembre: limiteStarterMCP ancora attivo. Nessuna nuova mutazione canvas. Preparazione locale di asset separati, specifiche e preview dichiarata NONFigma; trasferimento effettivo subordinato al ripristino delle chiamate. Il founder ha scelto di attendere la quota, senza autorizzare acquisti. Non aggirare il limite e non dichiarare la preview locale come file Figma aggiornato.

Riferimento: HOME_SAMPLE_SPEC.md. La fedeltà del campione va verificata visivamente, non dedotta dall'esistenza di componenti o AutoLayout.

Il founder autorizza file Figma dedicato con schermate e componenti modificabili, Auto Layout, variabili, stati e handoff. Agente UX/UI responsabile costruzione; mobile_architect_a verifica parità e revisione indipendente; mobile_architect_b verifica fattibilità Flutter e accessibilità/adattamento. Nessuna autorizzazione allo sviluppo Flutter, modifiche Swift/Firebase, cancellazione branch o pubblicazione.

## Fonti e precedenza

Feedback founder più recente > decisioni precedenti compatibili > evidenze tour/sorgenti > immagini generate > documenti storici. Matrice runtime iniziale va letta con aggiornamento finale TOUR.md. Road2027 differita; Winner resta per conferma esplicita31ott.

## Discrepanze risolte nel passaggio

- Set V3: usare01-r2,02-r2,03-r2,04-r2,05-r2,06-r4,07-r2,08-r2,09-r3,10-r2,11-r2,12-r2,13-r2,14-r2,15-r2,16-r2. Le versioni raw sono archivio, non fonte finale.
- Tavola17 raster non presente nel workspace: ricostruire Winner dalla fonte Swift e WINNER_REVIEW.md, nello stile concordato. Non dichiarare una17 generata che non esiste.
-15-r2: separare bandiera GP dall'identità squadra. Pordenone usa immagine squadra.
-16-r2: per timeout/errore generico usare esito non confermato, non garanzia di mancata scrittura. Copy proposta: «Non è stato possibile confermare il salvataggio. Verifica la formazione prima di riprovare».
- Brand e badge: le immagini raster possono approssimare gli originali; Figma usa logo e file originali in assets, valori RGBA esatti in assets/brand/colors.json.
- Contenuti legali/web e superfici sistema sono riferimenti di percorso, non testi legali reinventati o componenti proprietari Slider.

## Confini di evidenza

I dati di esempio sono dimostrativi; non corrispondono al calendario attuale del4novembre. Le analisi backend sono statiche su commit documentato, non verifica deploy. Il design non risolve implicitamente i rilievi su enforcement server, fallback unknown e winterBreak divergente: restano decisioni tecniche/prodotto tracciate nel handoff.

Le HIG guidano safe area, leggibilità, controlli e accessibilità; scala spaziatura/padding Slider è una scelta di design, non un valore universale imposto da Apple. Specifiche Android da distinguere dalle superfici Apple.

## Contrasto e asset per il trasferimento

Calcolo sRGB sui valori originali: bianco/mainBlue3,28:1; nero/mainBlue6,40:1; bianco/mainPurple2,68:1; nero/mainPurple7,83:1. Quindi il testo bianco piccolo nei raster non è da copiare automaticamente. Conservare colori originali, scegliendo testo scuro o supporti semantici adeguati e controllando le combinazioni effettive. Queste misure non certificano accessibilità dell'intero file.

Caschi illustrati isolati e immagine montagna squadra sono proposte grafiche per trasferire lo stile, archiviate in assets/design-proposals con prompt/provenienza. Non sono gli asset ufficiali dell'equipaggiamento dei piloti né l'immagine attuale verificata di Pordenone. Logo e badge invece sono originali, da usare senza ridisegno.

## Completamento

Aggiornamento asset5novembre: il founder indica circuitImages/nome_gp.png in FirebaseStorage e nuova cartellaDrive1pqefOxDTj1RPtDR_1tYVklGVg0u0AKDT per bonus/malus. Home campione usa PNG originaliStorage in assets/circuits/slider-*.png e badge non modificati in assets/badges-drive-selected. Prevalgono sugli SVG esterni e sui badge *-new precedenti. Fonte,hash e provenienza registrati; nessuna scritturaFirebase/Drive.

Servono link file e nodi, prova struttura modificabile, screenshot ispezionati, inventario copertura, font/asset/token verificati e review indipendente. Non equiparare revisione Figma a PR: questa cartella non è un repository Git. Le future modifiche applicative seguiranno PR con reviewer indipendente nel repository corretto.
