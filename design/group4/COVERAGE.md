# Gruppo 4 — copertura

19 novembre2026. Solo design locale per ID01–09; gruppi precedenti approvati preservati, nessun Flutter. 47scenari condividono componenti e non sono nuove destinazioni.

| Stato | ID | Contesto | Vista / stato | Review |
|---|---|---|---|---|
| splash | 01 | onboarding | splash / loading | Revisionato localmente; attesa founder |
| bootstrap | 01 | onboarding | splash / loading | Revisionato localmente; attesa founder |
| updateRequired | 01 | onboarding | splash / updateRequired | Revisionato localmente; attesa founder |
| bootstrapError | 01 | onboarding | splash / error | Revisionato localmente; attesa founder |
| login | 02 | onboarding | login / ready | Revisionato localmente; attesa founder |
| loginKeyboard | 02 | onboarding | login / ready | Revisionato localmente; attesa founder |
| loginLoading | 02 | onboarding | login / loading | Revisionato localmente; attesa founder |
| loginError | 02 | onboarding | login / error | Revisionato localmente; attesa founder |
| signup | 03 | onboarding | signup / ready | Revisionato localmente; attesa founder |
| signupKeyboard | 03 | onboarding | signup / ready | Revisionato localmente; attesa founder |
| signupInvalidPassword | 03 | onboarding | signup / invalid | Revisionato localmente; attesa founder |
| signupLoading | 03 | onboarding | signup / loading | Revisionato localmente; attesa founder |
| signupError | 03 | onboarding | signup / error | Revisionato localmente; attesa founder |
| recovery | 04 | onboarding | recovery / ready | Revisionato localmente; attesa founder |
| recoveryLoading | 04 | onboarding | recovery / loading | Revisionato localmente; attesa founder |
| recoverySuccess | 04 | onboarding | recovery / success | Revisionato localmente; attesa founder |
| recoveryError | 04 | onboarding | recovery / error | Revisionato localmente; attesa founder |
| verifyEmailSent | 05 | onboarding | verifyEmail / success | Revisionato localmente; attesa founder |
| emailUnverified | 05 | onboarding | verifyEmail / unverified | Revisionato localmente; attesa founder |
| verificationSendError | 05 | onboarding | verifyEmail / error | Revisionato localmente; attesa founder |
| appleSystem | 02 | onboarding | apple / system | Revisionato localmente; attesa founder |
| appleCancelled | 02 | onboarding | apple / cancelled | Revisionato localmente; attesa founder |
| appleError | 02 | onboarding | apple / error | Revisionato localmente; attesa founder |
| chooseLeague | 06 | onboarding | chooseLeague / ready | Revisionato localmente; attesa founder |
| chooseLeagueStarted | 06 | onboarding | chooseLeague / ready | Revisionato localmente; attesa founder |
| createLeagueOnboarding | 07 | onboarding | createLeague / ready | Revisionato localmente; attesa founder |
| createLeagueOnboardingLoading | 07 | onboarding | createLeague / loading | Revisionato localmente; attesa founder |
| createLeagueOnboardingError | 07 | onboarding | createLeague / error | Revisionato localmente; attesa founder |
| joinLeagueOnboarding | 08 | onboarding | joinLeague / ready | Revisionato localmente; attesa founder |
| joinLeagueOnboardingLoading | 08 | onboarding | joinLeague / loading | Revisionato localmente; attesa founder |
| joinLeagueOnboardingError | 08 | onboarding | joinLeague / error | Revisionato localmente; attesa founder |
| createLeagueFromLeagues | 07 | leagues | createLeague / ready | Revisionato localmente; attesa founder |
| createLeagueFromLeaguesLoading | 07 | leagues | createLeague / loading | Revisionato localmente; attesa founder |
| createLeagueFromLeaguesError | 07 | leagues | createLeague / error | Revisionato localmente; attesa founder |
| joinLeagueFromLeagues | 08 | leagues | joinLeague / ready | Revisionato localmente; attesa founder |
| joinLeagueFromLeaguesLoading | 08 | leagues | joinLeague / loading | Revisionato localmente; attesa founder |
| joinLeagueFromLeaguesError | 08 | leagues | joinLeague / error | Revisionato localmente; attesa founder |
| createLeagueInvalid | 07 | onboarding | createLeague / invalid | Revisionato localmente; attesa founder |
| createLeagueCopied | 07 | onboarding | createLeague / copied | Revisionato localmente; attesa founder |
| createTeam | 09 | onboarding | createTeam / ready | Revisionato localmente; attesa founder |
| createTeamKeyboard | 09 | onboarding | createTeam / ready | Revisionato localmente; attesa founder |
| createTeamInvalid | 09 | onboarding | createTeam / invalid | Revisionato localmente; attesa founder |
| photoPermission | 09 | onboarding | createTeam / permission | Revisionato localmente; attesa founder |
| photoPicker | 09 | onboarding | createTeam / system | Revisionato localmente; attesa founder |
| photoDenied | 09 | onboarding | createTeam / denied | Revisionato localmente; attesa founder |
| photoCancelled | 09 | onboarding | createTeam / cancelled | Revisionato localmente; attesa founder |
| photoTooLarge | 09 | onboarding | createTeam / invalid | Revisionato localmente; attesa founder |

Alias URL createLeague/joinLeague risolti secondo entry=onboarding|leagues; league limitato general/friends. Non inserire nomi, email o password nelle query. La creazione squadra prosegue alla formazione gruppo2 già esistente, con contesto di ritorno. Gli ingressi da gruppo3 sono patch possedute dal coordinatore.

Conferme/errori sono fixture indipendenti: inviare un modulo non produce un login, email, upload o lega reali. Apple e libreria foto sono superfici sistema dichiarate, non credenziali/provider replicati. Nessun campo consenso, provider aggiuntivo, promo o camera introdotto.

Verifiche ancora in corso: matrice browser, routing/validazioni, focus/tastiera, responsive, screenshot finali, review A/B. La review tecnica non equivale a giudizio estetico founder.


23novembre2026: QA R4 conclusa47scenari e84campioni responsive; prevale [consegna](../../docs/design-local/GROUP4_DELIVERY.md). Appletext-only e bozza fra gruppi restano limiti espliciti; giudizio estetico pendente.


23 novembre2026: il founder approva il risultato del gruppo4 («ok va bene come risultato») e autorizza soltanto il gruppo5. I limiti dichiarati restano registrati; nessun Flutter.
