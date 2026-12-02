# Baseline Swift — raccolta contesto

Data: 29 ottobre 2026. Analisi statica in sola lettura via plugin GitHub; nessuna compilazione, login o validazione in produzione svolta da questo agente.

## Fonte e limiti

- Repository privato: https://github.com/Slider-FantamotoGP/Slider
- Branch di riferimento: `main`, SHA osservato `c7a244614c9a689081f02d0a52923a43abb0de0d`.
- Repository backend individuato: https://github.com/Slider-FantamotoGP/Slider-Backend ; non analizzato qui.
- L'albero completo di main non contiene `AGENTS.md` o `errori.md`.
- La presenza nel sorgente non dimostra da sola che una feature sia attualmente raggiungibile nella versione App Store. Occorre confrontare commit/versione distribuita e tour reale.

## Struttura osservata

`Slider.xcworkspace`, progetto `Slider.xcodeproj`, schema condiviso `Slider`, dipendenze CocoaPods e directory Pods versionata. UIKit predominante, coordinatori Login/SetGame/TabBar, use case, repository piloti e modelli di risposta; alcuni contenuti SwiftUI ospitati da UIKit.

Project settings: marketing version 2.0.6, build 1, bundle ID com.stefanofede.Slider, deployment target iOS 15.6. Il podfile dichiara iOS 15.0. Non inferire corrispondenza con la release App Store senza verifica.

## Inventario funzionale ricavato dal codice

| Area | Comportamenti presenti nelle fonti | Fonte principale |
|---|---|---|
| Accesso | email/password, registrazione, verifica email, recupero password, accesso Apple, logout | Sources/Login/LoginCoordinator.swift |
| Avvio | controllo versione minima, sessione persistente, caricamento iniziale, instradamento a creazione squadra | SceneDelegate.swift, Sources/Manager/AppVersionManager.swift |
| Preparazione gioco | scelta campionato generale/nuovo/esistente, adesione con credenziali lega, nome/foto/moto squadra, scelta piloti | Sources/SetGame/SetGameCoordinator.swift |
| Formazione | categorie MotoGP/Moto2/Moto3, due slot per categoria, sei piloti, crediti, controlli duplicati e budget | Sources/SetGame/CreateTeamSecondStepViewController.swift |
| Home | lega selezionata, squadra/formazione, ultimo e prossimo circuito, risultati, modifica formazione | Sources/TabBar/TabBarViewController.swift |
| Classifiche | classifica lega, punti piloti di una squadra, vista vincitore | Sources/TabBar/TabBarCoordinator.swift |
| Leghe | elenco squadre, dettaglio squadra, nuova lega e adesione, gestione/eliminazione leghe e squadre | Sources/TabBar/TabBarCoordinator.swift |
| Piloti | dettaglio risultati e statistiche per stagione | Sources/TabBar/RiderGpResultDetailViewController.swift, Sources/TabBar/TabBarCoordinator.swift |
| News | feed RSS Motorsport MotoGP e lettura articoli | Sources/TabBar/TabBarCoordinator.swift |
| Impostazioni | foto utente, info squadra, colore moto, leghe, regolamento, informazioni, privacy, termini, crediti, eliminazione account | Sources/TabBar/TabBarCoordinator.swift e SubSettingsVCs |

La TabBar definisce cinque sezioni: Home, Classifiche, Leghe/Squadre, News, Impostazioni. Localizzazioni italiane e inglesi presenti nell'albero. Il budget iniziale nel codice è 120 oppure 125 quando `contestMoreCredits` è attivo: da documentare con regole prodotto e backend, non assumere sempre 125.

## Dipendenze e integrazioni

Dal `podfile`: Firebase Core/Analytics/Firestore/Auth/Storage/Messaging/Functions 11.6.0, DGCharts 5.1.0, FeedKit 9.1.2.

`FunctionsCaller.swift` usa callable Firebase in `europe-west1`, decodifica JSON con date ISO8601. `FunctionsEndpoint.swift` elenca letture utenti/leghe/squadre/circuiti/risultati/statistiche/classifiche e mutazioni squadra/lega/account/foto. Le API e relative regole vanno censite prima del porting.

`RidersRepository.swift` legge direttamente Firestore sotto `seasons/.../riders`; `FirestoreManager.swift` legge la collection `RemoteConfig` per versione e stato stagione. Il nome RemoteConfig qui è una collection Firestore: non prova uso del prodotto Firebase Remote Config.

## Vincolo ambiente prima del tour

`AppDelegate.swift` chiama `FirebaseApp.configure()` senza selettore ambiente visibile e scrive il token FCM in `Firestore.firestore().collection("users")` quando esiste un utente autenticato. `LoginCoordinator.swift` può invocare la creazione del documento utente. Un account chiamato test non dimostra isolamento da produzione.

In una successiva verifica locale in sola lettura del checkout `/Users/stefano/Desktop/Slider-app`, sono stati estratti solo identificatori non segreti da GoogleService-Info.plist: progetto `slider-ce6d7`, bundle `com.stefanofede.Slider`, bucket `slider-ce6d7.appspot.com`, URL Realtime Database `https://slider-ce6d7-default-rtdb.europe-west1.firebasedatabase.app`. Non sono state stampate chiavi né effettuate richieste al database. I file avvio/manager/network locali esaminati usano Firestore default e non selezionano `system` o un emulatore. Il nome progetto da solo non dimostra quale ambiente sia produzione.

Prima di avvio/login/creazione Pordenone occorre identificare inequivocabilmente configurazione system e comportamento delle Functions. Questa verifica deve rispettare il divieto del founder di modificare produzione.

## Test e possibilità di esecuzione

`SliderTests/SliderTests.swift` contiene scaffolding senza assert funzionali. `SliderUITests/SliderUITests.swift` contiene avvio app e misura prestazioni avvio, senza assert dei flussi di business. Non costituiscono prova di parità.

Sul computer `xcode-select -p` restituisce `/Library/Developer/CommandLineTools`: Xcode completo non è attualmente selezionato. Il coordinatore ha successivamente individuato Xcode aperto e checkout `/Users/stefano/Desktop/Slider-app` su main, con modifiche preesistenti alle dipendenze/progetto; tali modifiche vanno preservate. Workspace di contesto inizialmente vuoto. Nessuna build tentata da questo agente.

## Questioni da chiudere prima dell'implementazione

1. Quale tag/commit corrisponde esattamente alla produzione attuale?
2. Quale configurazione/progetto/database è system e quale produzione? Le Functions sono isolate insieme ai dati?
3. Quali stati stagionali e finestre di cambio formazione devono essere inclusi nelle prove?
4. Confermare regole del budget, leghe e punteggi con contratto backend e tour.
5. Confermare mantenimento iOS in Flutter, lingue, accesso Apple su Android e gestione account esistenti.

Le risposte non sono state assunte. Il presente rapporto è un inventario iniziale, non una certificazione della baseline in produzione.
