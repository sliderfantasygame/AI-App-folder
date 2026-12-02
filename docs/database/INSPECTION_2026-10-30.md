# Database e finestre lineup — 30 ottobre 2026

## Metodo e limiti

Ispezione della console Firebase autenticata, sola lettura, progetto slider-ce6d7, database (default), edizione Standard, configurazione Firestore nativo, regione eur3. Nessun campo, documento, regola, configurazione o indice modificato. Nessun endpoint di mutazione invocato. Fonti: console Firebase e codice GitHub backend SHA 2ea1f47b1af0cbc1e7e0f112dd8c508d4c4ce60b; Swift analizzato separatamente in LINEUP_DATES_SWIFT.md. Non è stata verificata la corrispondenza tra questo SHA e il deploy attuale delle Functions.

## Struttura osservata

La root contiene sia raccolte storiche Calendar, DateToUse, LeagueNew, ResultSeason, Rider, RiderNew, Standings, TeamNew, UserNew, Version sia RemoteConfig, seasons e users. Non assumere che la somiglianza dei nomi renda equivalenti i dati.

seasons contiene 2025 e 2026; la console mostra su entrambe le sottoraccolte calendar, leagues, riders. Il documento contenitore può risultare privo di campi e avere comunque sottoraccolte. Il codice attuale infra/firestore.py usa seasons/{anno server}/calendar, riders e leagues e users/{uid}/memberships. Sotto leagues il codice legge teams, standings_overall, standings_last_gp e meta; sotto teams history; sotto calendar results; sotto riders stats/overall. Questi ultimi percorsi sono ricavati dal codice, non tutti aperti nella console.

## Documenti calendario osservati in console

Orari mostrati dalla console con offset esplicito. Conversione UTC riportata per non confondere ora locale e istante.

| Percorso seasons/2026/calendar | Dati osservati | scheduled | scheduledEnd | calculatedResults |
|---|---|---|---|---|
| venue_0018 | Indonesia / INA / Mandalika | 9 ott 2026 02:45 UTC+2 = 00:45Z | 11 ott 2026 10:00 UTC+2 = 08:00Z | true |
| venue_0020 | Malaysia / MAL / Sepang | 30 ott 2026 02:45 UTC+1 = 01:45Z | 1 nov 2026 07:00 UTC+1 = 06:00Z | false |
| venue_0021 | Portugal / POR / Algarve | 20 nov 2026 10:45 UTC+1 = 09:45Z | 22 nov 2026 14:00 UTC+1 = 13:00Z | false |

Campi visibili: id, name, country, description, circuitCode, imagePath, scheduled, scheduledEnd, calculatedResults; venue_0018 ha sottoraccolta results. Non è stato osservato un gpType persistito nei documenti campionati: il codice API lo deriva.

La raccolta storica Calendar/sl:venue:0001 invece espone circuit_code, scheduled_end e due flag calculatedResults=false / calculated_results=true. Questo dimostra che il vecchio schema differisce da quello seasons: non usare quella raccolta per dedurre le regole del client attuale.

RemoteConfig/bTJNH4HUossBWXiZurjO osservato: isSeasonStarted=true, isWinterBreak=false, versionNeeded=2.0.5. Questa è una raccolta Firestore, non prova uso del servizio Firebase Remote Config. Swift Home e onboarding non consumano necessariamente i flag allo stesso modo: vedere rapporto Swift.

## Come il backend costruisce gpType

Fonte api/calendars.py al commit fissato: ora corrente datetime.now(timezone.utc); legge calendario dell'anno server, ordina per scheduled.

- now < scheduled: candidato nearest upcoming.
- scheduled <= now <= scheduledEnd: nearest live. Entrambi gli estremi inclusi.
- now > scheduledEnd: candidato replaced completed; ordinando, resta l'ultimo evento concluso.
- Nessun evento futuro/live: nearest è null. nearest_gp_type nasce preFirstGP ma non restituisce un circuito se nearest è assente.
- scheduled/scheduledEnd sono serializzati con isoformat e sostituzione letterale +00:00 → Z: non viene forzata una conversione astimezone UTC. I timestamp Firestore normalmente arrivano UTC, ma un input con altro offset manterrebbe quell’offset. L'anno del percorso è ottenuto con datetime.now() non esplicitamente UTC nel helper: verificare cambio anno e configurazione ambiente, non supporre Europe/Rome.

I nomi nearest e replaced sono la risposta API; non sono raccolte del database.

## Tabella per l'interfaccia attuale

| Condizione | Azione client Swift |
|---|---|
| nearest upcoming, replaced assente oppure calculatedResults=true | Modifica lineup consentita |
| nearest upcoming, replaced.calculatedResults=false | Modifica non disponibile: attendere risultati precedenti |
| nearest live | Visualizza lineup, nessun Salva nel flusso view |
| replaced completed e calculatedResults=true | Mostra risultati consentito |
| replaced completed e calculatedResults=false | Attesa risultati, tap ignorato |
| gpType sconosciuto | Fallback client preFirstGP con modifica; non è una regola prodotto convalidata |
| circuito assente | Card nascosta |

Swift passa il flag di replaced a entrambi gli stili. Il countdown è un testo calcolato con valore assoluto della differenza e non è il controllo di chiusura. I pulsanti disabilitati attuali sono resi con alpha e guard sul tap, non attraverso isEnabled in GPTableViewCell. Per il redesign si propone una spiegazione visibile e una semantica accessibile coerente: è una proposta di UX, non una nuova regola di gioco.

## Rilievi prima della migrazione

La review indipendente LINEUP_BACKEND_REVIEW.md conferma che nel percorso update_riders del sorgente letto non risultano rivalidati scadenza/stato GP, calculatedResults, budget, categorie, limite due e proprietà del team. Il wrapper richiede autenticazione e array di massimo sei elementi unici, non esattamente sei. Non sono state effettuate prove di scrittura per verificarlo in produzione; il deploy potrebbe differire. Questo punto richiede verifica e decisione prima del rilascio, non va trattato come comportamento da preservare in Flutter.

Il client non ricontrolla il clock al salvataggio dopo apertura editor. I casi limite principali sono: editor aperto prima della scadenza e salvato dopo; istanti esatti scheduled e scheduledEnd; risultati non calcolati; stagione nuova; refresh dello stato senza riavviare; baseline lastRidersIDs vuota rispetto a limite due.

## Fonti

- [Calendari backend](https://github.com/Slider-FantamotoGP/Slider-Backend/blob/2ea1f47b1af0cbc1e7e0f112dd8c508d4c4ce60b/Cloud%20Functions/functions/api/calendars.py)
- [Percorsi Firestore](https://github.com/Slider-FantamotoGP/Slider-Backend/blob/2ea1f47b1af0cbc1e7e0f112dd8c508d4c4ce60b/Cloud%20Functions/functions/infra/firestore.py)
- [Aggiornamento squadra](https://github.com/Slider-FantamotoGP/Slider-Backend/blob/2ea1f47b1af0cbc1e7e0f112dd8c508d4c4ce60b/Cloud%20Functions/functions/app_services/update_team.py)
- [Console Malaysia](https://console.firebase.google.com/project/slider-ce6d7/firestore/databases/-default-/data/~2Fseasons~2F2026~2Fcalendar~2Fvenue_0020)


## Campione modello pilota osservato in console

seasons/2026/riders/competitor_0001: bikeNumber63, category MotoGP, name Francesco, surname Bagnaia, nationality Italy, team Ducati Lenovo Team; creditValue7.1, initialCreditValue22, oldCreditValue10.6. Sono valori del campione al momento della lettura, non quotazioni fissate per il design. I nomi dei campi confermano identità separata, categoria, valore attuale e valori di riferimento; i concept usano dati dimostrativi del tour che possono differire. Nessun utente reale è stato aperto o esportato.
