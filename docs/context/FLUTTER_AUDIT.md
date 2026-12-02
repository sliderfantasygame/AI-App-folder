# Audit preliminare Flutter

Data: 29 ottobre 2026. Raccolta in sola lettura tramite GitHub. Nessun codice eseguito o modificato, nessun branch cancellato, nessuna PR remota creata.

## Provenienza e limiti

- Repository: https://github.com/Slider-FantamotoGP/Slider (privato).
- Backend distinto disponibile: https://github.com/Slider-FantamotoGP/Slider-Backend; non analizzato in questo audit.
- Branch Flutter: `migration/flutter-parity`.
- Commit osservato: `ef8676c933b72237373b36c44610e15edbd4078f`.
- Baseline dichiarata dal precedente lavoro: `c7a244614c9a689081f02d0a52923a43abb0de0d`, versione 2.0.6. La corrispondenza con la build pubblicata deve essere verificata separatamente.
- Nessun `AGENTS.md` o `errori.md` trovato nell'albero remoto esaminato.
- Questo è un audit statico preliminare, non una certificazione di qualità o parità. Test, build, OAuth e confronto runtime non sono stati rieseguiti.

## Evidenze osservate

Il branch contiene `flutter_app/` con auth, bootstrap home, profilo, scaffold nativo iOS/Android e test unit/widget. La documentazione dichiara ancora da migrare leghe, creazione squadra, mercato, classifiche, dettagli piloti/risultati, notifiche e altre aree.

`lib/main.dart` inizializza `demo-slider` e gli emulatori Auth (9099), Functions (5001), Firestore (8080), con Functions in `europe-west1`. Il punto di ingresso `main_dev.dart` è distinto; non è stato avviato né configurato.

`MIGRATION.md` riporta 37 test con fake superati nel precedente lavoro, ma niente collaudo OAuth reale, build native o prova upgrade iOS. Questi risultati sono dichiarazioni storiche della documentazione, non risultati ottenuti il 29 ottobre.

## Valutazione del riuso

Conservare il branch come riferimento. Non adottarlo integralmente né cancellarlo in questa fase. I seguenti sono candidati al riuso, subordinati a verifica:

| Componente | Evidenza statica | Verifica necessaria |
|---|---|---|
| FunctionsClient e FunctionsEndpoint | Trasporto separabile; nomi endpoint espliciti | Contratti contro backend attuale |
| DTO home | Parsing tipizzato leghe/team/GP/risultati | Payload reali, nullabilità, date e stagioni |
| HomeRepository | Distingue errore e lista vuota; routing iniziale | Dataset condiviso Swift/Flutter e comportamento atteso |
| Adapter auth | Sessione/UID Firebase; email, Apple e Google | Provider effettivamente in produzione e integrazioni native |
| Test unit/widget | Casi negativi, concorrenza, sessione e DTO | Requisiti attuali e test integrazione |
| Matrice di parità | Scenari di accettazione già articolati | Aggiornamento dopo tour dell'app |

La UI Flutter esistente non costituisce un vincolo per il redesign richiesto.

## Conflitti con il nuovo mandato

La vecchia documentazione prescrive prima parità e poi restyling. Il mandato attuale del founder richiede prima esplorazione visiva e tavole Figma, poi migrazione. Prevale il mandato attuale.

Google Sign-In è indicato nella vecchia documentazione come aggiunta senza riferimento Swift. Non deve diventare automaticamente parte della migrazione delle sole feature di produzione.

Retry senza logout e gestione diversa degli errori sono differenze deliberate del precedente lavoro: devono essere discusse prima di trattarle come comportamento approvato.

## Rischi e questioni aperte

- Identità Android provvisoria `com.stefanofede.slider_flutter`: identificativo definitivo da concordare.
- Continuità UID, Apple login, dati, Keychain, push e sessioni dopo upgrade Swift → Flutter iOS da collaudare.
- I test con fake non verificano Functions effettive, Firestore Rules o dati reali.
- Il bootstrap può creare un profilo Firestore mancante (`AppDataRepository.ensureUserProfile`): il login non è necessariamente una operazione di sola lettura. Verificare l'ambiente prima del tour.
- Confermare se Flutter sostituirà anche la versione iOS, oltre ad abilitare Android.
- Confermare commit e build che rappresentano precisamente la produzione.

## Criteri proposti per review indipendente

1. Incrementi con feature verificabile collegata a scenario della matrice e tavola Figma approvata.
2. Fonti Swift/backend, comportamento atteso, differenze intenzionali e prove UI registrate.
3. Consultazione di `errori.md` prima di ripetere tentativi.
4. Test significativi per regole, errori e contratti; prove su entrambe le piattaforme quando applicabili.
5. Reviewer distinto dall'autore, con rilievi riproducibili e impatto dichiarato.
6. Nessun merge con problemi bloccanti o modifiche di produzione non autorizzate; per la chiusura della migrazione, parità verificata.
7. Chiusura con evidenze e aggiornamento registro; fallimenti con tentativi, esito e prossimo passo in `errori.md`.

## Fonti consultate

Tutti i file sotto questo prefisso sono fissati al commit osservato:
https://github.com/Slider-FantamotoGP/Slider/tree/ef8676c933b72237373b36c44610e15edbd4078f/flutter_app

- README.md
- MIGRATION.md
- PARITY_ACCEPTANCE.md
- pubspec.yaml
- lib/main.dart
- lib/core/functions_client.dart
- lib/core/functions_endpoint.dart
- lib/core/app_data_repository.dart
- lib/features/home/home_models.dart
- lib/features/home/home_repository.dart
- lib/features/auth/auth_repository.dart
- test/home_repository_test.dart

Inventario remoto: https://api.github.com/repos/Slider-FantamotoGP/Slider/branches e https://api.github.com/repos/Slider-FantamotoGP/Slider/git/trees/ef8676c933b72237373b36c44610e15edbd4078f?recursive=1

## Nota operativa per errori.md

Il fetch dell'albero con `migration%2Fflutter-parity` nel percorso è stato respinto come `INVALID_ARGUMENT`. Risoluzione riuscita: leggere `/branches`, ricavare lo SHA, interrogare `/git/trees/<SHA>?recursive=1`. Non ripetere il percorso con slash codificato.
