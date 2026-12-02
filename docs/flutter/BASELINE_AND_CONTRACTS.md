# Baseline e contratti Flutter

2 dicembre2026. Mandato Flutter autorizzato dal founder, questo incarico limitato ad audit readonly. Nessun codice app/backend modificato, branch cancellato o servizio chiamato. Letti matrice parità, handoffG6, auditFlutter, fonti date/backend/Winner e sorgenti locali.

## Baseline verificata e delta

Checkout `/Users/stefano/Desktop/Slider-app` main HEAD `0e2b3691` (version2.0.7), audit precedente `c7a244614c9a689081f02d0a52923a43abb0de0d` (2.0.6). `git diff c7a24461 0e2b3691` cambia solo3file: project.pbxproj versione e due fileWinner. Stato locale letto: due cartelle xcuserdata untracked, nessuna modifica tracked mostrata. Non cancellare configurazioni locali. La corrispondenza HEAD→binario AppStore non è ancora provata.

Commit intermedio `4c3e4535` cambia il contratto Winner:
- `Slider/Sources/TabBar/NewStandingsViewController.swift:30,143–150`: nuovo winnerVCAlreadyShowed, inizialefalse per istanzaVC; guard prima dei flag; settato true PRIMA del delegate/refetchteam. Non è persistenza per stagione/account, né reset al cambiolega. Un refetch che non confermaWinner può comunque lasciare guardtrue.
- `Slider/Sources/Cells/Generics/SimilarSwiftUITableViewCell.swift:19,225–228`: isSeasonEnded nella configurazione riga; testoChampion usa anno calendario corrente se true, anno precedente altrimenti; eliminata costante impostata inizialmente.
- Restano userScorepresente, seasonEndedtrue dalla prima riga della classifica scelta, userScore.isWinnerTeamtrue e team riletto.isWinnerTeamtrue (Coordinator418–454,614–635).

**Precedenza:** le affermazioni storiche in WINNER_REVIEW/G6HANDOFF «nessun giàmostrata» sono superate per questa baseline. Non trasformare il nuovo guardVC in flag remoto permanente. Home, lineup, DTO e regole date non risultano modificati fra i due SHA.

## Primo incremento: modelli Home + formazione

Tutti i path qui relativi a `/Users/stefano/Desktop/Slider-app/Slider/Sources/`.

| Contratto | Fonte | Criteri del primo modello |
|---|---|---|
| Squadra/lega | NetworkLayer/UseCases/LoadHomeUseCase/GetUserTeamsUseCase.swift:37–50 | ID distinti team/league/user, ridersIDs vs lastRidersIDs, creditsAvailable, creationDate, teamImagePath distinto da teamMotoImagePath. Non derivare ruolo dal nomeGenerale. |
| Moto Home | LoadHomeUseCase.swift:137–146; TabBar/HomeViewController.swift:211; Cells/Home/HeaderHomeTableViewCell.swift:85 | Immagine moto della squadra selezionata, mai illustrazione rossa fissa. Asset5colori; erroreimmagine HomeSwift produce UIImagevuota, non fallbackrosso editor. FallbackFlutter eventuale esplicito, non dato inventato. |
| Circuiti | GetLastAndNextCircuitUseCase.swift:17–65; NetworkLayer/Models/GetLastAndNextCircuitResponse.swift:16–26 | nearest e replaced nullable indipendenti; gpType enumunknown preservato; dateISO8601 istanti. DTO contiene scheduledEnd, modelloSwift lo omette; conservarlo nel DTOFlutter non implica ricalcolare autorizzazioni. |
| Abilitazioni | LoadHomeUseCase.swift:105–113,156–189 | Passa replaced.calculatedResults a ENTRAMBI i circuiti; null→true. Upcoming edit se true; live readonly; completed risultati se true; unknown fallbackpreFirstGP segnato come comportamentolegacy, non nuova regola. Circuitoassente nessunacard. |
| Banner | TabBar/HomeViewController.swift:48,160 | createdDuringGP solo nearestlive e Int64creation>Int64scheduled. Uguaglianza false. Countdownabs non indica permesso, nessun Timer nel codice letto. |
| Budget creazione | SetGame/CreateTeamSecondStepViewController.swift:67 |120 normale/125contest; flagpromo non attivo nei caller censiti. Evitare120costante nel modello generale. |
| Budget modifica | stessa fonte:74–79,227–233 | Iniziare creditsAvailable della squadra; restituisci valore uscente e sottrai entrante, arrotonda a1decimale nel clientSwift. Non ricostruire saldo come120−somma se valori piloti mutati. |
| Validazioni | stessa fonte:431–465 |6piloti, negativitàsaldo, duplicati; categorie assegnate dai6slot. Diff nuoviID rispetto baseline nonvuota≤2, non click/salvataggi. Baseline null/vuota salta limite; no inventare max2universale. |
| Risultati | GetResultsByCircuitUseCase.swift:23–62; Cells/Home/RiderHomeTableViewCell.swift:202–207 | points gara vs gamePoints totale, flagbonus separati. Null/error/empty/waiting non equivalenti. Risultatocontestuale mai sostituito da altro pilota. |

Modelli iniziali consigliati: Team, League, Rider, GrandPrix/LastAndNextCircuits, RiderRaceResult, HomeLoadState, HomeCircuitPresentation, LineupDraft e validazioni pure. DTO adattatori separati dalle scelteUI approvate. Unità crediti decimi evita errorebinario nel dominio, ma verificare conversione payloadFloat server; non imporre nuovo formato wire.

Prove significative prima UI: nearest/replaced null; live/upcoming/completed/unknown×previouscalculated; istanti ai confini; creazione ugualealGP; saldo edit uscente/entrante e ripristino; baseline nulla/vuota/nonvuota e diff0/2/3; duplicati/categorie; totale/badge; teammoto cambiando squadra. Repositoryfake esplicito, nessuna Firebaseinitproduction per provare modelli.

## Riuso vecchio Flutter condizionato

Ref locale `origin/migration/flutter-parity` SHA `ef8676c933b72237373b36c44610e15edbd4078f` coincide con auditottobre. Letto `git show ...:flutter_app/lib/features/home/home_models.dart`: DTO preserva teamMotoImagePath, riders/lastRiders e scheduledEnd; enumunknown presente. Usa cast obbligatori per isWinnerTeam/list/date: nullabilità va riconciliata con payload contrattuale, non copiare senza test. Adattatori Functions/endpoint e repository candidati, non adozioneintegrale. I37test citati nel README storico non sono prove odierne. Googleauth aggiunta del vecchio ramo non è featureSwift da migrare automaticamente; bootstrap ensureUserProfile può scrivere e non deve essere eseguito controprod come lettura. Non cancellare il ramo.

## Gate integrazione e produzione

Backend auditstatic SHA `2ea1f47b1af0cbc1e7e0f112dd8c508d4c4ce60b` non dimostra deploy. LINEUP_BACKEND_REVIEW documenta authwrapper ma non rileva controlli riusciti ownership, date, calcolo precedente, budgetserver,6piloti/2categorie,max2. Guardie UI non sono sicurezza. Prima integrazione mutante: ambienteisolato esplicito, verifica routing Auth/Firestore/Functions/Storage, testautorizzazione e contratti, decisione su lacune. Nessuna correzione/backendproduction implicita in questo audit.

ENVIRONMENTS propone projectsystem separato e flavors, non risorse giàesistenti. Accounttest nella produzione non è isolamento. Preservare identitàiOS/UIDApple/sessioneupgrade, definire AndroidapplicationId e signing nella fase dedicata. Anno selezionato dal server rende essenziale caso2026→2027, termine2febbraio2027. Tools/build disponibili devono essere verificati dal coordinatore, non dedotti da auditottobre.

MATRICE_PARITA è storica: mapping37ID e contrattiG6 sono il riferimento design aggiornato, provebrowser non collaudoapp. Endpoint reali e storepubblicazione richiedono gate e autorizzazioni pertinenti; sviluppo modelli/UI con fake può procedere indipendentemente. ReviewPR separata dall'autore prima integrazione.
