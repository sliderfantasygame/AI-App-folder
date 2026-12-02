# Gruppo6 — handoff funzionale per Flutter

28 novembre2026. Specifica di design, non implementazione. Widget nella tabella sono nomi/componenti PROPOSTI, non classi esistenti né dipendenze scelte. R=riscontro tour, C=sorgente, P=proposta: autorità dettagliata nei contratti GROUP1–5_FUNCTIONAL e docs/context/SCREEN_COVERAGE_REVIEW. Le snapshot approvate e i dati demo restano distinti dalla produzione.

|ID|Preview|Dati/stato|Regole essenziali|Componente Flutter previsto P|
|---|---|---|---|---|
|01|[splash](../../design/group4/index.html?state=splash)|Bootstrap/versione/sessione|Version check e fetch distinti; no login automatico|BootstrapScreen, ProgressIndicator|
|02|[login](../../design/group4/index.html?state=login)|email/password, providerApple|Login non applica policy signup; Apple superficie sistema|LoginScreen, TextFormField, platform auth adapter|
|03|[signup](../../design/group4/index.html?state=signup)|nome,cognome,email,password|6–20 grapheme +numeroUnicode +speciale; nessun consenso inventato|SignupScreen, Form|
|04|[recovery](../../design/group4/index.html?state=recovery)|email/esito|Successo alert e dismiss; nessun invio preview|RecoveryScreen, AlertDialog|
|05|[verifyEmailSent](../../design/group4/index.html?state=verifyEmailSent)|verifica email/errori|Alert; niente resend inventato|VerificationDialog|
|06|[chooseLeague](../../design/group4/index.html?state=chooseLeague)|contesto/seasonstarted|Generale/nuova/esistente; late-entry informativa|ChooseLeagueScreen|
|07|[createLeagueOnboarding](../../design/group4/index.html?state=createLeagueOnboarding)|nome/password/context|Validazione distinta signup; copia credenziali correnti|LeagueFormScreen|
|08|[joinLeagueOnboarding](../../design/group4/index.html?state=joinLeagueOnboarding)|nome/password/context|No validazione locale aggiuntiva; ingresso Leghe distinto|LeagueFormScreen|
|09|[createTeam](../../design/group4/index.html?state=createTeam)|nome/immagine/moto|Cinque moto; foto opzionale; promo non attivo|TeamSetupScreen, CarouselView, platform picker|
|10|[createEmpty](../../design/group2/index.html?state=createEmpty)|roster6,budget,spent|2 per categoria;120 esempio non costante universale|LineupScreen, RiderSlot|
|11|[pickerReplacement](../../design/group2/index.html?state=pickerReplacement)|categoria/credito/currentId|Credito saldo+uscente; duplicati/costo|RiderPickerSheet, ListView|
|12|[edit](../../design/group2/index.html?state=edit)|roster/baseline/changes|Diff IDs non tap; max2 solo baseline nonvuota|LineupEditor, SaveState|
|13|[readonly](../../design/group2/index.html?state=readonly)|roster/gpType|Live sola lettura senza salva|LineupScreen readonly|
|14|[winter](../../design/group2/index.html?state=winter)|roster vuoto/winter|Niente scelta attiva; Procedi P documentata|WinterLineupScreen|
|15|[upcoming](../../design/index.html?state=upcoming)|nearest/replaced/calculatedResults|Abilitazione usa replaced; absent defaulttrue|HomeScreen, GrandPrixCard|
|16|[liveCreated](../../design/index.html?state=liveCreated)|creationDate/scheduled/live|Banner strict second comparison; Visualizza|HomeScreen, StatusBanner|
|17|[afterLastGP](../../design/index.html?state=afterLastGP)|replaced/results/noCircuit|Empty non equivale waiting; niente card se circuito assente|HomeScreen, ResultsList|
|18|[classic](../../design/group3/index.html?state=classic)|league/rows/ownPosition|Righe classic inerti|StandingsScreen|
|19|[lastGp](../../design/group3/index.html?state=lastGp)|rows/own/latecomer|Own requires false, lista blocca true|StandingsScreen lastGp|
|20|[teamPoints](../../design/group3/index.html?state=teamPoints)|lastRidersIDs/points|Punti discendenti; non rosa corrente|TeamResultsScreen|
|21|[teams](../../design/group3/index.html?state=teams)|lega/team/entry|Selettore preserva lega; create/join→G4|LeagueTeamsScreen|
|22|[roster](../../design/group3/index.html?state=roster)|ridersIDs/prezzi|PrezzoDESC, readonly senza stats/tap|OtherRosterSheet|
|23|[result](../../design/group2/index.html?state=result)|points/breakdown/badges|Izan36=25+10+1; altri dati non riciclati|RiderResultScreen|
|24|[stats2026](../../design/group2/index.html?state=stats2026)|year/metriche/series|Osservato separato sintetico; null non zero|RiderStatsScreen, YearPicker|
|25|[news](../../design/group5/index.html?state=news)|title/link/pubDate|Snapshot reale23nov; immagine generica P|NewsScreen|
|26|[article](../../design/group5/index.html?state=article)|articleURL|Contenuto/consenso terzo; preview schematico|ExternalArticleContainer|
|27|[settings](../../design/group5/index.html?state=settings)|profileImage/version/build|Foto update immediato; logout no confermaSwift|SettingsScreen|
|28|[myTeams](../../design/group5/index.html?state=myTeams)|own teams/league|Tap editor, swipe delete|MyTeamsScreen, Dismissible|
|29|[editTeam](../../design/group5/index.html?state=editTeam)|name/image/moto draft|Valida solo cambi; success pop2|TeamStyleScreen|
|30|[motoSheet](../../design/group5/index.html?state=motoSheet)|selectedMoto|Stesso resta, diverso chiude e cambia draft|ModalBottomSheet|
|31|[manageLeagues](../../design/group5/index.html?state=manageLeagues)|adminUserId/userId|Ruolo ID non nome; membro alert/no swipe|ManagedLeaguesScreen|
|32|[adminTeams](../../design/group5/index.html?state=adminTeams)|league/team/actions|Righe inerti; swipe anche propria; preserve context|AdminTeamsScreen|
|33|[info](../../design/group5/index.html?state=info)|links/deleteAccount|Account conferma vera; no mutate preview|InformationScreen, AlertDialog|
|34|[credits](../../design/group5/index.html?state=credits)|27crediti/asset|Attribuzioni originali; licenze nuove non certificate|CreditsScreen, ListView|
|35|[rules](../../design/group5/index.html?state=rules)|3URL/realcontent|Testi reali snapshot, no riscrittura legale|LegalContentScreen|
|36|[feedback](../../design/group5/index.html?state=feedback)|recipient/subject/canSendMail|Mail sistema; unavailable alert; no consegna certificata|PlatformMailComposer|
|37|[winner](../../design/group3/index.html?state=winner)|userScore/seasonEnded/teamWinner|Quattro guard; solaX; flag non posizione1|WinnerScreen|

## Contratti trasversali vincolanti

- Home riceve gpType dal backend, non riclassifica con orologio locale. Upcoming usa replaced.calculatedResults, defaulttrue se assente; live sola lettura; completed risultato abilitato solo calcolato. Date ISO8601 istanti, backendstaticUTC scheduled≤now≤scheduledEnd live: confini e deploy da verificare. Countdown Swift abs e giorni86400 non autorizza modifiche. Fonti LINEUP_DATES_SWIFT.md e LINEUP_BACKEND_REVIEW.md. Nessun controllo date ulteriore salvando nel client censito; non riprodurre questa lacuna come enforcement desiderato.
- TeamCreatedDuringGP: nearestlive e Int64creation>Int64scheduled, non uguaglianza. Baseline cambi non vuota: nuovi ID rispetto lastRidersIDs, non click. Budget/slot/duplicati validazioni client da confermare sul server. Winter ingresso distinti: Home providerfalse; ramo creazione con alert e nuova CTA proposta già dichiarata.
- Winner: userScore presente, seasonEndedtrue da prima riga della classifica selezionata, userScore.isWinnerTeamtrue e team riletto isWinnerTeamtrue. Non derivare dalla posizione1; nessun guardclassic/giàvisto trovato. SolaX, immagine squadra, copybadge futura stagione non prova premio persistito. WINNER_REVIEW.md è fonte.
- Auth:4campi signup; password6–20grapheme+decimalDigit+speciale, nessun requisito maiuscola. Login/join non devono ereditare policy signup. Emailverified richiesto nel ramo password, Apple distinto. Nome lega/squad validatoreSwift censito, non normativa definitiva.
- Gestione ruoli per UID; lista MieSquadre editabile e AdminTeams inerte con swipe. Account conferma reale; logout/team/league no conferma nel codice. Pending disabilita ripetizione; unknown non significa fallito. CodiceSwift non-ok delete ritorna normalmente: bug rollback documentato, non proprietà da implementare.
- Stato condiviso futuro: session/user; selectedLeague+selectedTeam; nearest/replaced; roster baseline/draft; teamSetupDraft nome/immagine/moto; editorStyleDraft; ingresso e ritorno; seasonstats; mutazione con esito certo/incerto. Non usare querystring demo come storage applicativo. Nessuna credenziale nei file/galleria.
- Asset originali logo/mainBlue/mainPurple preservati. Casco identifica pilota, immagine propria identifica squadra. Badge bonus derivano flag risultato; crediti attribuzioni native non risolvono licenza badge nuovi. News snapshot23nov, legali provenienza/hash conservati; niente nuove regole ricavate da grafica.

## Criteri di accettazione successivi

La buildFlutter futura dovrà verificare su device iOS/Android: ritorni/draft, authApple/email, Mail/photo permission, keyboard/safearea/accessibilità, date/backend reali, guard server e riconciliazione timeout. Le prove browser non certificano questi aspetti. Prima avvio scegliere architettura/dependenze/ambienti e baseline produzione con autorizzazione distinta; root prepara prompt dedicato. Questo documento non autorizza sviluppo.
