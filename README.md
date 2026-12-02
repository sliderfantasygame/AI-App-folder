# Slider — stato corrente1dicembre2026

**Home A approvata il1dicembre: pilota e moto seguono il colore squadra. Flutter non avviato.**

- Galleria unica: `design/gallery.html` (37ID,167scenari).
- Consegna/handoff: [GROUP6_DELIVERY](docs/design-local/GROUP6_DELIVERY.md), [indice sviluppatore](design/FINAL_HANDOFF.md).
- Preparazione tecnica: [PREFLIGHT_FLUTTER](docs/PREFLIGHT_FLUTTER.md).
- Ultimo feedback: Home dinamica A approvata; cinque tinte coordinate, catalogo in assets/design-proposals/home-directions-v2. Moto sportiva senza pilota confermata per creazione/modifica; completamento delle sue tinte ancora distinto.
- Prompt futuro: [PROMPT_SVILUPPO_FLUTTER](docs/PROMPT_SVILUPPO_FLUTTER.md); serve mandato separato dopo approvazione.
- Gruppi2–5 approvati, Homebaseline approvata; giudizi sulle varianti e limiti vanno letti nella consegna, non dedotti da questa sintesi.
- Termine rilascio2febbraio2027. Swift/main/lavoro preesistente e produzione preservati. Nessuna credenziale salvata.

Le sezioni sotto sono cronologia: le note “non avviato/attesa” dei vecchi gruppi non sostituiscono lo stato corrente e le proveG6.

---

# Slider — contesto del progetto

Aggiornato il 30 ottobre 2026. Questa cartella conserva la preparazione del progetto; non contiene una nuova implementazione.

## Mandato del founder

- Riscrivere l'app Swift in Flutter per **iOS e Android**, ricostruendo le funzionalità effettivamente in produzione.
- Prima macro-task: immagini con diversi stili, scelta del founder, poi tavole precise tramite Figma.
- Seconda macro-task: implementazione Flutter delle funzioni attuali con il design approvato.
- Termine di rilascio confermato: **2 febbraio 2027**; anticipare se possibile. Le date interne del piano sono proposte, non stime garantite.
- Logo, `mainBlue` e `mainPurple` devono restare intatti. Avatar attuali disponibili su Drive; alternative valutabili dal founder.
- Le altre attività di Road 2027 restano successive ai due macro-task.
- Fase attuale autorizzata dal founder il 4 novembre 2026: file Figma dedicato con livelli modificabili, componenti, variabili, flussi e handoff per Flutter. Sviluppo Flutter ancora subordinato ad approvazione delle tavole definitive e successivo avvio.
- Non cancellare `main`. Nessuna cancellazione del vecchio branch Flutter in preparazione: eventuale recupero o dismissione richiede prima valutazione.
- Produzione protetta. Eccezione esplicita del founder in questa chat: autorizzato il percorso dell'account di test sul database attuale, comprese scritture di sessione e creazione della sola squadra Pordenone. Nessuna autorizzazione a deploy, modifiche regole, dati altrui o migrazioni.
- Non esistono attualmente ambiente system e due build Xcode separate, secondo il founder. Valutarli, senza implementarli ora.
- Non salvare credenziali in questi documenti, commit, screenshot o log.

## Indice per riprendere il lavoro

1. `docs/PIANO.md`: micro-fasi, responsabilità, criteri di completamento e calendario proposto.
2. `docs/PROMPT_AVVIO.md`: prompt per il successivo via libera.
3. `docs/context/BASELINE_SWIFT.md`: inventario statico Swift e ambiente locale.
4. `docs/context/FLUTTER_AUDIT.md`: riuso condizionato del tentativo Flutter.
5. `docs/ux-sources.md`: App Store e Road 2027, backlog differito.
6. `docs/context/DRIVE.md`: fonti Drive, differenze da verificare.
7. `docs/TOUR.md`: stato effettivo del tour, prove e copertura mancante.
8. `docs/context/ENVIRONMENTS.md`: proposta di isolamento Firebase e varianti build, non ancora implementata.
9. `errori.md`: problemi, tentativi e risoluzioni; consultare prima di ogni task.

## Attendibilità

Stato: giro ordinario concluso e 33 screenshot salvati; Pordenone creata, formazione e persistenza verificate con nuovo login. Copertura residua e limiti sono in docs/TOUR.md. Proposte versionate in output/design-concepts, output/design-v2 e output/design-v3; trasferimento in Figma autorizzato il 4 novembre. Specifiche e revisione in docs/figma.

Distinguere sempre: istruzione del founder, comportamento osservato nell'app, evidenza statica nel codice, documentazione storica, proposta e punto da chiarire. Nessuna feature è certificata in produzione solo perché presente su Drive, Notion o nel sorgente.

Il checkout Swift aperto in Xcode è `/Users/stefano/Desktop/Slider-app`, distinto da questa cartella. Contiene modifiche locali preesistenti a progetto e Pods: preservarle. Nessuna PR documentale aperta in questa fase; revisione locale indipendente da registrare, senza presentarla come revisione PR.


Aggiornamento finale 30 ottobre: giro ordinario concluso, Pordenone creata e riaperta dopo nuovo login. Dettagli e copertura residua nella sezione Chiusura di docs/TOUR.md. Il founder ha autorizzato il passaggio alle proposte visive; le immagini sono esplorative, scelta esplicita prima di Figma. Flutter non ancora avviato.


Aggiornamento5novembre: Home locale approvata e workflow senza dipendenzaFigma adottato. Sequenza di sei prompt in [docs/PROMPT_DESIGN_LOCALE.md](docs/PROMPT_DESIGN_LOCALE.md). Il founder li fornirà uno per volta; nessun avvio automatico degli altri gruppi né Flutter.


6novembre2026: gruppo1 completato e revisionato localmente. Galleria design/index.html; consegna docs/design-local/GROUP1_DELIVERY.md,10statiHome con screenshot/spec. Attende feedback founder; gruppo2 e Flutter non avviati.


Handoff per lo sviluppatore: design/HANDOFF.md descrive il ruolo persistente delle preview locali come specifica per widgetFlutter. Skill locale dei prossimi gruppi: skills/slider-design-handoff/SKILL.md, richiamata dal mandato in docs/PROMPT_DESIGN_LOCALE.md; nessuna installazione globale.


18novembre2026: gruppo2 completato e revisionato localmente; consegna in [GROUP2_DELIVERY](docs/design-local/GROUP2_DELIVERY.md), preview design/group2/index.html. Attesa approvazione estetica; nessun avvio Flutter o gruppo3.


19 novembre2026. Gruppo3 R2 completato in locale:26scenari, consegna [GROUP3_DELIVERY](docs/design-local/GROUP3_DELIVERY.md). Attesa approvazione estetica, nessun Flutter o gruppo4.


23 novembre2026: Gruppo4 R4 consegnato in locale:47scenari e84campioni responsive; [consegna](docs/design-local/GROUP4_DELIVERY.md). Apple provvisorio e bozza fra tavole dichiarati; attesa founder, nessun Flutter/gruppo5.


25 novembre2026: Gruppo5 R3 consegna docs/design-local/GROUP5_DELIVERY.md;57scenari e96campioni responsive. Attesa estetica founder, nessun gruppo6/Flutter.
