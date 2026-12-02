# Formazione: date, stati e limiti nel client Swift

Analisi statica del 30 ottobre 2026, sola lettura del checkout `/Users/stefano/Desktop/Slider-app`. I riferimenti sotto sono relativi a questo checkout. Non certifica ciò che il backend consente, né il comportamento di una build installata differente. Nessun codice o database modificato.

## Origine dello stato e delle date

- `Slider/Sources/NetworkLayer/Models/GetLastAndNextCircuitResponse.swift:10` riceve `nearest` e `replaced`; ciascun DTO contiene `scheduled`, `scheduledEnd`, `calculatedResults`, `gpType` (righe 16–26).
- `Slider/Sources/NetworkLayer/UseCases/LoadHomeUseCase/GetLastAndNextCircuitUseCase.swift:17` conserva la distinzione nearest/replaced. `GrandPrix` mappa `gpType` con rawValue, fallback `.unknown` (riga 65). Non ricalcola live/upcoming/completed con l'orologio locale. `scheduledEnd` non viene trasferito al modello GrandPrix (righe 38–66).
- `Slider/Sources/NetworkLayer/Functions/FunctionsCaller.swift:70`: date decodificate con strategia ISO8601. Nessun fuso orario di scadenza specifico configurato in questi percorsi client; il timestamp rappresenta un istante. Le condizioni backend esatte a inizio/fine GP devono essere censite separatamente.

## Tabella stati effettiva dei pulsanti

`Slider/Sources/NetworkLayer/UseCases/LoadHomeUseCase/LoadHomeUseCase.swift:105` passa **a entrambi** i circuiti `circuits.replaced?.calculatedResults`. A riga 164 il valore mancante diventa true. A righe 179–189 viene costruito lo stile. Dunque il flag di abilitazione è quello di replaced, non quello del singolo nearest.

| gpType del circuito | Stile | Testo/azione | Condizione |
|---|---|---|---|
| upcoming | upcoming(editLineupEnabled) | Modifica formazione → editor `.edit` | Consente tap se `replaced.calculatedResults == true`; se replaced assente, consente. |
| live | live | Visualizza formazione → editor `.view` | Sempre apre sola visualizzazione. |
| completed | completed(showResultsEnabled) | Mostra risultati oppure attesa risultati | Consente tap solo con flag replaced true; replaced assente produce true. |
| unknown o rawValue inatteso | preFirstGP | Modifica formazione | Consente tap senza flag risultati. È un fallback del codice, non una regola prodotto approvata. |
| circuito assente | nessuna card visibile | nessuna azione | Home imposta altezza riga 0. |

Fonti UI: `Slider/Sources/Cells/Home/GPTableViewCell.swift:102` configura titoli/colori e righe 199–213 filtrano il tap. Nei rami disabilitati il client cambia alpha del colore e ignora il tap tramite guard; non imposta `button.isEnabled = false` in questo file. `Slider/Sources/TabBar/HomeViewController.swift:338` gestisce righe circuito assente.

`Slider/Sources/TabBar/TabBarCoordinator.swift:551` instrada modifica a `.edit`, riga 559 visualizzazione a `.view`. Nessun controllo date ulteriore in questi handler.

## Date mostrate e squadra creata durante un GP

`HomeViewController.swift:160` calcola `abs(nowEpochSeconds - scheduledEpochSeconds)`, formato giorni/ore/minuti. Usa secondi interi, giorno fisso di 86400 secondi e valore assoluto: non comunica il segno passato/futuro. È testo di card, non autorizzazione. Nel file non c'è un Timer di aggiornamento continuo; il testo viene ricalcolato alla configurazione della cella.

`HomeViewController.swift:48`: teamCreatedDuringGP è true solo se nearest esiste, il suo stile è live, creationDate esiste e `Int64(creationDate.epoch) > Int64(nearest.scheduled.epoch)`. Uguaglianza e differenze all'interno dello stesso secondo non attivano il banner. Il valore governa banner e altezza relativa (righe 233 e 333), non cambia il pulsante live in modifica. Non confronta direttamente l'istante corrente.

## Pausa invernale e stagione

- `TabBarCoordinator.swift:53–57` costruisce LoadHomeConfigurationUseCase con `isWinterBreakProvider: { false }`: il percorso Home attuale non legge il flag remoto per questo valore.
- `TabBarCoordinator.swift:31` ha un ulteriore isWinterBreak inizializzato false, passato alla creazione squadra avviata da Home a riga 168. Nei riferimenti esaminati non è assegnato da lettura remota.
- L'onboarding `SetGameCoordinator.swift:116` legge invece `ApiManager.isWinterBreak()` e passa il risultato (fallback false) alla creazione.
- `CreateTeamSecondStepViewController.swift:66` converte quella creazione in `.winterBreak`; righe 395–405 impediscono scelta pilota e mostrano alert, la cui conferma chiama moveForward. In `.winterBreak` moveForward invia lista piloti vuota (righe 243–247); il normale handler del bottone non salva (`case .view, .winterBreak`, righe 466–467).
- `SetGameCoordinator.swift:71–93` legge isSeasonStarted e lo passa come visibilità tooltip nella scelta campionato. In questo percorso non costituisce un blocco date all'editor.
- `RidersRepository.swift:68` sceglie `seasons/{anno}` tramite `Calendar.current.component(.year, from: Date())`: dipende dal calendario/fuso locale del dispositivo. Possibile divergenza al cambio anno rispetto all'anno server; da verificare con backend, senza assumere una scadenza Europe/Rome.

## Validazioni e limite cambi

`CreateTeamSecondStepViewController.swift:431–468` al tap controlla, nell'ordine: ID duplicati, crediti negativi, un ramo duplicati+crediti già coperto dai precedenti, poi meno di sei piloti. Il layout ha due slot MotoGP, due Moto2, due Moto3 (righe 30–35); il controllo save è `riders.count < 6`, non un confronto esatto a sei.

In `.edit`, con lastRiderIDs non vuoto, conta gli ID della selezione corrente **assenti** in lastRiderIDs e richiede `differences <= 2` (righe 449–465). È differenza rispetto alla formazione precedente ricevuta nel modello; non conta click o numero di salvataggi. Se lastRiderIDs è nil/vuoto, invia direttamente save dopo le validazioni generali. `.create` non applica il limite due. `.view` blocca selezione pilota con alert (righe 390–394) e non salva.

## Scadenza al salvataggio e aggiornamento stato

Il percorso Swift save non rilegge scheduled/gpType e non confronta Date(): `TabBarCoordinator.swift:845–858` invoca updateRiders, `NetworkLayer/UseCases/TeamChangesUseCase.swift:23–24` inoltra alla FunctionsManager. Se l'editor è stato aperto prima del cambio finestra, il solo client esaminato non rivalida la scadenza al salvataggio. È necessario verificare i controlli backend; non dedurre che il server accetti la richiesta.

Il pull-to-refresh Home parte da offset minore di -200 (`HomeViewController.swift:347–354`) e i nuovi circuiti possono cambiare stile. `refreshHomeVC` (righe 100–110) aggiorna circuiti ma non assegna userTeams/isWinterBreak; conservare questa differenza nell'inventario tecnico, senza assumerla requisito da riprodurre.

## Casi minimi da verificare successivamente

Upcoming con risultati calcolati/non calcolati; live; completed; primo GP senza replaced; gpType sconosciuto; nessun nearest; istante esatto scheduled/scheduledEnd lato server; squadra creata al secondo di inizio e dopo; editor aperto prima e salvato dopo chiusura; zero/due/tre nuovi ID rispetto alla baseline; baseline vuota; transizione dicembre/gennaio in fusi diversi; pausa invernale nei due punti d'ingresso.

L'analisi non stabilisce giorni/orari di apertura o chiusura, perché nel client osservato tali confini arrivano dal backend attraverso gpType. Non è corretto inventare una scadenza basandosi sul solo countdown.
