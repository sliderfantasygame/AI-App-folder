# Gruppo6 — audit copertura

28 novembre2026. Gruppi1–5 approvati, solo consolidamento design autorizzato. Applicato mandato/skill locale; nessun Flutter. Audit dei cinque JSON e renderer correnti. 167stati =10+27+26+47+57: NON167destinazioni né prova167flussi completi. Tutte37ID hanno almeno una fixture; ogni ID può condividere superfici con altre.

|ID|Preview principale|Stati associati|
|---|---|---|
|01|[splash](../../design/group4/index.html?state=splash)|G4:splash, G4:bootstrap, G4:updateRequired, G4:bootstrapError|
|02|[login](../../design/group4/index.html?state=login)|G4:login, G4:loginKeyboard, G4:loginLoading, G4:loginError, G4:appleSystem, G4:appleCancelled, G4:appleError|
|03|[signup](../../design/group4/index.html?state=signup)|G4:signup, G4:signupKeyboard, G4:signupInvalidPassword, G4:signupLoading, G4:signupError|
|04|[recovery](../../design/group4/index.html?state=recovery)|G4:recovery, G4:recoveryLoading, G4:recoverySuccess, G4:recoveryError|
|05|[verifyEmailSent](../../design/group4/index.html?state=verifyEmailSent)|G4:verifyEmailSent, G4:emailUnverified, G4:verificationSendError|
|06|[chooseLeague](../../design/group4/index.html?state=chooseLeague)|G4:chooseLeague, G4:chooseLeagueStarted|
|07|[createLeagueOnboarding](../../design/group4/index.html?state=createLeagueOnboarding)|G4:createLeagueOnboarding, G4:createLeagueOnboardingLoading, G4:createLeagueOnboardingError, G4:createLeagueFromLeagues, G4:createLeagueFromLeaguesLoading, G4:createLeagueFromLeaguesError, G4:createLeagueInvalid, G4:createLeagueCopied|
|08|[joinLeagueOnboarding](../../design/group4/index.html?state=joinLeagueOnboarding)|G4:joinLeagueOnboarding, G4:joinLeagueOnboardingLoading, G4:joinLeagueOnboardingError, G4:joinLeagueFromLeagues, G4:joinLeagueFromLeaguesLoading, G4:joinLeagueFromLeaguesError|
|09|[createTeam](../../design/group4/index.html?state=createTeam)|G4:createTeam, G4:createTeamKeyboard, G4:createTeamInvalid, G4:photoPermission, G4:photoPicker, G4:photoDenied, G4:photoCancelled, G4:photoTooLarge|
|10|[createEmpty](../../design/group2/index.html?state=createEmpty)|G2:createEmpty, G2:createSelected, G2:incomplete|
|11|[pickerReplacement](../../design/group2/index.html?state=pickerReplacement)|G2:pickerCreate, G2:pickerReplacement, G2:pickerLoading, G2:pickerEmpty, G2:pickerError|
|12|[edit](../../design/group2/index.html?state=edit)|G2:edit, G2:duplicate, G2:overBudget, G2:twoChanges, G2:tooManyChanges, G2:noBaseline, G2:saving, G2:saved, G2:rejected, G2:unknown|
|13|[readonly](../../design/group2/index.html?state=readonly)|G2:readonly|
|14|[winter](../../design/group2/index.html?state=winter)|G2:winter|
|15|[upcoming](../../design/index.html?state=upcoming)|G1:upcoming, G1:waiting, G1:previousAbsent, G1:empty, G1:loading, G1:error|
|16|[liveCreated](../../design/index.html?state=liveCreated)|G1:live, G1:loading, G1:error, G1:liveCreated|
|17|[afterLastGP](../../design/index.html?state=afterLastGP)|G1:upcoming, G1:live, G1:waiting, G1:empty, G1:loading, G1:error, G1:noCircuit, G1:afterLastGP, G1:liveCreated|
|18|[classic](../../design/group3/index.html?state=classic)|G3:classic, G3:classicEmpty, G3:classicLoading, G3:classicError, G3:classicOtherLeague, G3:leaguePicker, G3:winnerNotEligible|
|19|[lastGp](../../design/group3/index.html?state=lastGp)|G3:lastGp, G3:lastGpEmpty, G3:lastGpLoading, G3:lastGpError, G3:leaguePicker, G3:latecomer|
|20|[teamPoints](../../design/group3/index.html?state=teamPoints)|G3:teamPoints, G3:teamPointsEmpty, G3:teamPointsLoading, G3:teamPointsError|
|21|[teams](../../design/group3/index.html?state=teams)|G3:leaguePicker, G3:teams, G3:teamsEmpty, G3:teamsLoading, G3:teamsError, G3:emptyTeam|
|22|[roster](../../design/group3/index.html?state=roster)|G3:roster, G3:rosterEmpty, G3:rosterLoading, G3:rosterError, G3:emptyTeam|
|23|[result](../../design/group2/index.html?state=result)|G2:result|
|24|[stats2026](../../design/group2/index.html?state=stats2026)|G2:stats2026, G2:stats2025, G2:statsOnly, G2:statsError, G2:statsEmpty, G2:statsDemo|
|25|[news](../../design/group5/index.html?state=news)|G5:news, G5:newsLoading, G5:newsEmpty, G5:newsError|
|26|[article](../../design/group5/index.html?state=article)|G5:article, G5:articleLoading, G5:articleError|
|27|[settings](../../design/group5/index.html?state=settings)|G5:settings, G5:settingsLoading, G5:settingsError, G5:profilePhoto, G5:profilePhotoDenied, G5:profilePhotoSaving, G5:profilePhotoError, G5:editSuccess, G5:logoutLoading, G5:logoutError|
|28|[myTeams](../../design/group5/index.html?state=myTeams)|G5:myTeams, G5:myTeamsEmpty, G5:myTeamsLoading, G5:myTeamSwipe, G5:teamDeleting, G5:teamDeleteError, G5:teamDeleteUnknown|
|29|[editTeam](../../design/group5/index.html?state=editTeam)|G5:editTeam, G5:editNoChanges, G5:editInvalidName, G5:editImageTooLarge, G5:editSaving, G5:editError, G5:editUnknown, G5:teamPhoto, G5:editSuccess|
|30|[motoSheet](../../design/group5/index.html?state=motoSheet)|G5:motoSheet|
|31|[manageLeagues](../../design/group5/index.html?state=manageLeagues)|G5:manageLeagues, G5:leagueMemberDenied, G5:leagueSwipe, G5:manageLeaguesEmpty, G5:leagueDeleting, G5:leagueDeleteError, G5:leagueDeleteUnknown|
|32|[adminTeams](../../design/group5/index.html?state=adminTeams)|G5:adminTeams, G5:adminTeamsLoading, G5:adminTeamsEmpty, G5:adminTeamsError, G5:adminTeamSwipe|
|33|[info](../../design/group5/index.html?state=info)|G5:info, G5:deleteAccount, G5:deleteAccountLoading, G5:deleteAccountError|
|34|[credits](../../design/group5/index.html?state=credits)|G5:credits|
|35|[rules](../../design/group5/index.html?state=rules)|G5:rules, G5:privacy, G5:terms, G5:legalLoading, G5:legalError|
|36|[feedback](../../design/group5/index.html?state=feedback)|G5:feedback, G5:feedbackUnavailable|
|37|[winner](../../design/group3/index.html?state=winner)|G3:winner, G3:winnerNotEligible|

## Copertura non equivale a integrazione completa

Alla lettura inizialeG6: G1edit/readonly/results e tabClassifiche/Leghe collegati dal coordinatore; tabNews/Settings collegatiG5. G3tabHome e G2Back da Home sono ancora note; richiedono link locale e contesto ritorno. Home selettorelega/rider e G3rider-result solo destinazioni dichiarate: aprire dettaglioIzan per pilota differente sarebbe errore. Si può collegare risultatoIzan verificato, e creare shell vuota contestuale per dati mancanti; selettoreHome deve mappare squadra/lega, non solo label. In alternativa segnare residuo esplicito, non chiamare seamless.

G4→G2 conserva entry/league/return ma non bozza nome/foto/moto: limite approvatoG4, da mantenere nell'handoff stato condivisoFlutter. Non blocco nuova feature ma non percorso app completo. Esiti save/auth/mail/delete selezionati in galleria, non chiamate remote. Pickerfoto, Apple, Mail e webarticolo restano schematici; regolamento/privacy/termini mostrano contenuto reale locale.

Non ci sono fixture dedicate adminTeamsDeleteError/Unknown (G5errori mutazione mappatiMieSquadre); runtime pendingadmin preserva contesto dopoR3. Documentare gli esiti admin come stessi componenti con view/leagueId, senza fingere screenshot dedicati. Foto squadra denied non ha statoG5dedicato ma componente/permessiG4 e profiloG5 sono censiti: riuso nativo richiede ritorno corretto e draft conservata. Questo è dettaglio contrattuale da testare, non nuova feature.

Stati fallback gpTypeunknown, anno statistiche2025 non osservato, winter Home hardcodedfalse, premioWinner futura stagione e server enforcement non si certificano per presenza di un mockup. Review integrated e decisioni root successive devono annotare fix qui senza cancellare cronologia.

## Integrazione G2 delegata — 28 novembre

Il coordinatore ha assegnato ad architectA l'implementazione locale di routing contestuale in G2components.js. Pertanto A non è reviewer indipendente di questa modifica; review assegnata ad architectB, runtime al coordinatore. Nessuna modificaFlutter.

G2 ora accetta source=home|team, rid risolto soltanto nei JSON locali, team confrontato alle chiavi fixture. Dati invalidi/assenti non diventano Izan. Totale deve uguagliare somma breakdown; statistiche contestuali assenti dichiarate vuote. Back supporta return=home/homeState whitelist oppure source=team→G3teamPoints con team/league whitelist. I link dei chiamanti e la lettura team nel rientroG3 restano al coordinatore: questa annotazione non li certifica già completati. node --check passato, provebrowser/reviewB ancora attese.
