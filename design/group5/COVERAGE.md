# Gruppo 5 — copertura

23 novembre2026. Solo gruppo5, ID25–36.57fixture mantenute da architectA; componenti condivisi, non57nuove destinazioni. Nessun avvio gruppo6 o Flutter.

| Stato | ID | Vista / stato | Review |
|---|---|---|---|
| news | 25 | news / ready | QA in corso |
| newsLoading | 25 | news / loading | QA in corso |
| newsEmpty | 25 | news / empty | QA in corso |
| newsError | 25 | news / error | QA in corso |
| article | 26 | web / ready | QA in corso |
| articleLoading | 26 | web / loading | QA in corso |
| articleError | 26 | web / error | QA in corso |
| settings | 27 | settings / ready | QA in corso |
| settingsLoading | 27 | settings / loading | QA in corso |
| settingsError | 27 | settings / error | QA in corso |
| profilePhoto | 27 | settings / photoPicker | QA in corso |
| profilePhotoDenied | 27 | settings / permissionDenied | QA in corso |
| profilePhotoSaving | 27 | settings / saving | QA in corso |
| profilePhotoError | 27 | settings / error | QA in corso |
| myTeams | 28 | myTeams / ready | QA in corso |
| myTeamsEmpty | 28 | myTeams / empty | QA in corso |
| myTeamsLoading | 28 | myTeams / loading | QA in corso |
| myTeamSwipe | 28 | myTeams / swipe | QA in corso |
| editTeam | 29 | editTeam / ready | QA in corso |
| editNoChanges | 29 | editTeam / noChanges | QA in corso |
| editInvalidName | 29 | editTeam / invalid | QA in corso |
| editImageTooLarge | 29 | editTeam / imageTooLarge | QA in corso |
| editSaving | 29 | editTeam / saving | QA in corso |
| editError | 29 | editTeam / error | QA in corso |
| editUnknown | 29 | editTeam / unknown | QA in corso |
| teamPhoto | 29 | editTeam / photoPicker | QA in corso |
| motoSheet | 30 | motoSheet / ready | QA in corso |
| editSuccess | 27,29 | settings / success | QA in corso |
| manageLeagues | 31 | manageLeagues / ready | QA in corso |
| leagueMemberDenied | 31 | manageLeagues / forbidden | QA in corso |
| leagueSwipe | 31 | manageLeagues / swipe | QA in corso |
| manageLeaguesEmpty | 31 | manageLeagues / empty | QA in corso |
| adminTeams | 32 | adminTeams / ready | QA in corso |
| adminTeamsLoading | 32 | adminTeams / loading | QA in corso |
| adminTeamsEmpty | 32 | adminTeams / empty | QA in corso |
| adminTeamsError | 32 | adminTeams / error | QA in corso |
| adminTeamSwipe | 32 | adminTeams / swipe | QA in corso |
| teamDeleting | 28 | myTeams / deleting | QA in corso |
| teamDeleteError | 28 | myTeams / deleteError | QA in corso |
| teamDeleteUnknown | 28 | myTeams / deleteUnknown | QA in corso |
| leagueDeleting | 31 | manageLeagues / deleting | QA in corso |
| leagueDeleteError | 31 | manageLeagues / deleteError | QA in corso |
| leagueDeleteUnknown | 31 | manageLeagues / deleteUnknown | QA in corso |
| info | 33 | info / ready | QA in corso |
| credits | 34 | credits / ready | QA in corso |
| rules | 35 | web / ready | QA in corso |
| privacy | 35 | web / ready | QA in corso |
| terms | 35 | web / ready | QA in corso |
| legalLoading | 35 | web / loading | QA in corso |
| legalError | 35 | web / error | QA in corso |
| feedback | 36 | feedback / ready | QA in corso |
| feedbackUnavailable | 36 | feedback / unavailable | QA in corso |
| logoutLoading | 27 | logout / loading | QA in corso |
| logoutError | 27 | logout / error | QA in corso |
| deleteAccount | 33 | deleteAccount / confirm | QA in corso |
| deleteAccountLoading | 33 | deleteAccount / loading | QA in corso |
| deleteAccountError | 33 | deleteAccount / error | QA in corso |

Newsready usa i3metadati originali recuperati da root, non la singola notizia demo storica del JSON. Article mostra contenitore/URL e titolo corrispondente, senza copiare il testo o il consenso dell’editore. Regolamento/privacy/termini usano snapshotHTML originali in docs/design-local/group5-sources; fetch fallito mostra errore, non un testo fabbricato.

Ruoli: adminUserId uguale user.id, mai nome Generale. Mie squadre apre editor; righe adminTeams statiche. Eliminazioni squadre/leghe sono simulazioni di stato, senza cancellare fixture o dati; nessuna conferma nuova introdotta. Account ha conferma prevista. Moto sheet aggiorna bozza, nessun Salva nel sheet. Successo editor è Settings, non permanenza nell’editor.

P esplicite: pulsante Azioni alternativo allo swipe, fallback immagine squadra monogramma, errori/retry dove sorgente non li espone, superfici sistema schematiche, notice esiti, artwork News illustrativo. Tutti i testi legali restano originali. Profili non ricevono nomi/email inventati.

QA e review indipendente in corso. La copertura statica non equivale alla prova browser o all’approvazione founder.


25novembre: QAfinale57+96 conclusa. Prevale docs/design-local/GROUP5_DELIVERY.md; attesa giudizio estetico founder.


28 novembre2026: founder approva gruppo5 e autorizza solo consolidamentoG6. Nessun Flutter; approvazione finale del pacchetto ancora richiesta.
