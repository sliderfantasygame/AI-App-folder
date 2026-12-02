# Handoff funzionale Figma → futura implementazione Flutter

4 novembre 2026. Fase Figma autorizzata dal founder, comunicata dal coordinatore. Documento preparatorio: nessun codice Flutter sviluppato. Consultato `errori.md` (E001–E012). Nessuna mutazione di app, database, branch o Figma da parte del revisore. Revisione dei nodi Figma ancora da effettuare quando disponibili.

## Fonti e precedenza

Decisioni esplicite founder, `docs/DESIGN_DECISIONS.md`, `docs/context/SCREEN_COVERAGE_REVIEW.md` (ID01–37), chiusura finale `docs/TOUR.md`, analisi `LINEUP_DATES_SWIFT.md`, `LINEUP_BACKEND_REVIEW.md`, `WINNER_REVIEW.md`. Le vecchie esclusioni Winner sono superate dalla conferma31ott. Le immagini sono proposte visuali, non contratti dati né evidenza runtime.

Baseline letta: Swift main `c7a244614c9a689081f02d0a52923a43abb0de0d`, backend `2ea1f47b1af0cbc1e7e0f112dd8c508d4c4ce60b`. Non certificata identità con deploy e binario App Store. R=raggiunto nel tour; C=solo sorgente; P=proposta. Non implementare automaticamente un difetto del sorgente come requisito.

## Identità dei dati e navigazione

- Conservare userId, seasonId, leagueId, teamId, riderId, circuitId nei contratti; nomi e immagini servono a presentare, non a identificare una selezione. Il cambio lega deve cambiare insieme contesto squadra, classifica e formazione.
- Cinque tab: Home, Classifiche, Leghe, News, Impostazioni. Onboarding, editor, dettagli e superfici di sistema non introducono nuove tab.
- Pilota: casco senza volto. Squadra: immagine squadra. Bandiera e tracciato: circuito. Profilo: identità utente. Logo e mainBlue/mainPurple originali.
- Ogni frame Figma deve riportare in note tecniche ID inventario, R/C/P, stato, dati necessari, azione e destinazione. Queste note non sono testo dell'interfaccia.

## Contratto di stati e azioni

| Area / ID inventario | Dati e stato | Azioni / destinazione | Vincoli |
|---|---|---|---|
| Avvio01 | sessione assente/presente, caricamento, versione minima | login oppure caricamento Home/creazione | Distinguere aggiornamento richiesto, attesa e errore; splash non è conferma login. |
| Accesso02–05 | email/password; signup nome,cognome,email,password | login email/Apple, signup, verifica email, recupero | Signup:6–20 caratteri, almeno numero e speciale dal validator; checkbox consenso aggiuntiva non era requisito. Recupero e verifica hanno esiti distinti. |
| Campionato06–08 | generale/nuovo/esistente, nome/password, stagione iniziata | crea/aderisci → squadra se necessaria | Copia credenziali prima di Crea; tooltip Generale iniziata informa punteggio minimo utenti attivi (semantica client da convalidare backend). |
| Squadra09 | nome, immagine, moto, lega/e | Procedi → formazione | Distinguere immagine squadra dal colore moto e dalla foto utente. |
| Formazione10–14 | modo create/edit/view/winter,6slot,2per categoria, credito e baseline | scegli/sostituisci pilota, info pilota, Avanti/Salva secondo modo | In view niente mutazione; winter impedisce selezione, alert Procedi nel sorgente porta avanti senza piloti. |
| Home15–17 | squadra/lega, nearest/replaced, risultati, flag GP | modifica, visualizza, risultati, cambio lega, refresh | Matrice temporale sotto; non dedurre autorizzazione dal countdown. |
| Classifiche18–20 | overall oppure lastGP, propria posizione, squadre, latecomer | cambio lega; lastGP → punti squadra → dettaglio pilota | classic non apre punti al tap nel sorgente. Stato vuoto non equivale a errore né ad attesa calcolo. |
| Leghe21–22 | elenco squadre, rosa squadra | crea/aderisci, dettaglio rosa | Squadra senza piloti mostra esito dedicato; non simulare una rosa inesistente. |
| Pilota23–24 | risultato GP, bonus/malus, statistiche, anno | dettaglio/stats e selettore anno | Distinguere stats-only da risultato GP; punti lista discendenti, lineup per categoria. Badge originali. |
| News25–26 | feed, articolo esterno | apri/chiudi articolo | Consenso editore e contenuti terzi non sono flussi proprietari da inventare. |
| Profilo27–32 | utente, mie squadre, stile, leghe, ruolo | foto, lista→editor, sheet moto, gestione admin | Ruolo da adminUserId, non nome lega. Lista amministrata non ha tap editor equivalente a mie squadre. |
| Info33–36 | informazioni, attribuzioni, URL esistenti | crediti/regole/privacy/termini, feedback email, logout, elimina account | Testi legali originali; feedback composer sistema con indisponibilità. Conferma nuova per swipe eliminazione è proposta, non prova parità. |
| Winner37 | fine stagione, vincitore utente e squadra verificata | chiudi X | Confermata founder, condizioni complete sotto. Nessun nuovo Riscatta/Condividi. |

## Lineup: matrice temporale e salvataggio

Il backend letto usa now UTC e live per `scheduled <= now <= scheduledEnd`; prima upcoming, dopo completed. Swift usa gpType ricevuto. Anno percorso server non esplicitamente UTC, anno piloti client da Calendar.current: allineamento stagione da decidere e testare.

| Stato | CTA | Abilitazione corrente |
|---|---|---|
| nearest upcoming | Modifica formazione | replaced assente oppure replaced.calculatedResults true |
| nearest upcoming con risultati precedenti non calcolati | Attesa risultati precedenti | Nessuna modifica |
| nearest live | Visualizza formazione | Lettura; nessun Salva |
| replaced completed con risultati calcolati | Mostra risultati | Accesso risultati |
| replaced completed non calcolati | Attesa risultati | Tap ignorato nel sorgente; spiegazione accessibile proposta |
| circuito assente | nessuna card relativa | Non generare GP fittizio |
| gpType sconosciuto | fallback sorgente modifica | **Ambiguità da decidere**, non autorizzazione futura approvata |

Sei slot MotoGP/Moto2/Moto3, due per categoria. La differenza per limite due è numero di ID selezionati non presenti in lastRidersIDs, non somma delle sostituzioni/tap/salvataggi. Con baseline vuota il sorgente salta il limite; la UI non deve mostrare automaticamente «2 cambi disponibili» come regola universale. Credito restituito dal pilota sostituito è disponibile nella selezione, non ricompensa. Budget120 osservato;125 condizionale nel codice, non default da inventare.

Stati di salvataggio richiesti nel handoff: bozza, validazione rifiutata, invio in corso, successo confermato, rifiuto certo, esito sconosciuto per interruzione/timeout. Per esito sconosciuto non affermare «non salvato»; verifica formazione prima di nuova richiesta. Il client Swift non rivalida la scadenza al save e lo snapshot backend non mostra enforcement di proprietà/budget/scadenza/max2/categorie: questa lacuna va risolta come decisione tecnica prima del rilascio, non copiata in Flutter. Non invocare mutazioni produzione per testarla.

## Winner: condizioni e superficie

Catena corrente: risposta classifica del layout selezionato → riga utente trovata fra le sue squadre → isSeasonEnded preso dalla **prima riga della lista** true → userScore.isWinnerTeam true → fetch squadra per leagueId/teamId → team.isWinnerTeam true → presentazione fullscreen. Flag null/false interrompono. Non basta la posizione1; non è un trigger basato solo su data o RemoteConfig.

La view mostra nome squadra, lega, immagine squadra con bordo oro, congratulazioni, testo badge stagione successiva, podio e coriandoli8secondi, X per chiudere. Mancano guard once-only e limitazione esplicita al layout classic nei metodi letti: frequenza di ripresentazione e fonte unica fine stagione sono decisioni ancora aperte. Il testo badge non prova persistenza del premio.

## Punti da risolvere prima dello sviluppo

1. Revisioni effettive app/backend distribuite e mapping campi; mantenere trace delle differenze dai commit esaminati.
2. Unica fonte autorevole stagione, finestre e budget; comportamento unknown; nuova verifica quando editor resta aperto oltre scadenza.
3. Pausa invernale: onboarding legge RemoteConfig Firestore, Home usa provider hardcodedfalse. Concordare comportamento desiderato nei due ingressi.
4. Enforcing server di proprietà squadra, roster esatto/categorie/ID, credito e limite cambi. Review separata e test in ambiente isolato.
5. Winner: coerenza flag, fine stagione dalla prima riga, frequenza presentazione, badge futuro. Non aggiungere nuove azioni.
6. Ingresso Generale nel form adesione: handler dipende da contesto teamsVC; concordare onboarding prima di presentare CTA identica come funzionante ovunque.
7. Errori E008/E010: team senza piloti e signup non raggiunto nel tour sono osservazioni senza diagnosi. Le tavole basate sul codice restano C.

## Checklist revisione Figma quando disponibili i node ID

- Associare ID01–37 e varianti a frame; indicare esplicitamente mancanti, non dichiarare copertura da numero di tavole.
- Controllare tab e back/dismiss; azioni annotate e ruoli; no Save in view; campi signup completi; testo copia e stagione corretto.
- Verificare dati dimostrativi coerenti (categoria/pilota, crediti, somme punteggi, circuito/stato) e semantica immagini.
- Verificare Winner, winter, empty vs loading vs failed, errori di validazione e timestamp limite come stati separati.
- Annotare proposte UX e questioni aperte; design visivo approvato non certifica API o autorizzazioni.

**Stato revisione Figma:** in attesa file/node ID dal designer. Nessun nodo letto o approvato da questa analisi. Nessuna autorizzazione allo sviluppo dedotta dalla sola apertura della fase Figma.
