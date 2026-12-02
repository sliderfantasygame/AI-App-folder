# Gruppo3 — classifiche, squadre e Winner

18 novembre2026. Gruppo2 approvato dal founder; avvio autorizzato soltanto gruppo3. Applicata skill locale slider-design-handoff, consultati mandato e registro errori. Architect A autore fixture/contratto; UX autore UI. Nessuna modifica Swift, backend o DB. ID18–22/37; R=tour, C=codice, P=proposta/dato sintetico.

## Fixture e schema

`design/group3/fixtures.json`:26scenari. `standings.classic/lastGp` sono liste con leagueId: filtrare sempre la lega selezionata. `teams.roster` rappresenta ridersIDs correnti; `lastRidersIDs` rappresenta formazione del GP precedente. `teamResults[teamId]` contiene i risultati di questa seconda formazione. Immagini squadra proprie o fallback monogrammaP; mai casco o bandiera nazionale al posto del team.

Tutte le classifiche sono sintetiche, incluse posizioni e punti complessivi: non riproducono la posizione937 del tour come dato attuale. PuntiGP Pordenone101=26+21+17+14+12+11; quote gara25/20/16/13/11/10 più finish1, nessun altro bonus. Apex111 sostituisce Pedro26 con Izan36 (25gara+10pole+1finish osservato nel tour). Rimonta latecomer riceve101, minimo dei due team attivi demo; non presenta breakdown piloti del punteggio assegnato. L'ordine delle righe a pari punti è fixture fornita, non una nuova regola di spareggio. Totali classic sono cumulativi demo, non somma del soloGP.

## Azioni e fonti

| Vista | Comportamento |
|---|---|
|18 classic|Righe e riepilogo proprio team non aprono dettaglio punti. Selettore lega e refresh sono separati; nessun chevron tappabile aggiunto.|
|19 lastGp|Tap riga → punti squadra se ammesso. Latecomer mostra l'avviso, non lista piloti a sostituzione del punteggio minimo.|
|20 teamPoints|Usa lastRidersIDs e filtra risultatiGP, ordinati per gamePoints decrescente. Tap pilota → dettaglio risultato23, non editor.|
|21 teams|Selettore lega, entry crea/aderisci (destinazioni gruppi successivi); tap squadra con ridersIDs → formazione22. Squadra senza piloti → avviso, osservato nel tour. Non è la lista amministrativa32 e non introduce cancellazioni.|
|22 roster|Piloti correnti ordinati per quotazione decrescente. Sola lettura: nessuna selezione, cambio, puntiGP o Info statistiche nel ramo fromTeamsVC.|
|37 Winner|Trigger a flag, immagine squadra, congratulazioni e testo badge prossima stagione, podio/confetti. Unica azioneX/Chiudi verso contesto di origine. Nessun Condividi/Riscatta/premio economico.|

Fonti checkout `/Users/stefano/Desktop/Slider-app/Slider/Sources`: NewStandingsViewController:217–239 (classic guard); TabBarCoordinator:578–608 (team lastRidersIDs e filtro risultati),693–713 (roster corrente ordinato prezzo); TeamRidersResultViewController:87–105 (tap dettaglio); TeamsViewController:166–180 (crea/aderisci/no riders); RidersModalViewController:190–198,214–237 (fromTeamsVC senza onStats né selezione).

Asimmetria da preservare nel contratto tecnico: riepilogo proprio team lastGp consente tap solo quando isLatecomerTeam è esplicitamente false; nella lista normale blocca solo true, nil passa. Fixture usa bool espliciti per non decidere arbitrariamente la semantica dei dati mancanti. Il caricamento standings Swift richiede un userScore corrispondente a una squadra utente; altrimenti handleEmptyStandings (`TabBarCoordinator:418–454`). Non creare una classifica reale con propria posizione inventata se manca questo record.

Testo latecomer sorgente italiano: «La squadra %@ è stata creata durante il weekend di gara e le è stato assegnato il punteggio del peggior team di questa lega» (`Localizable.strings:93`). Senza piloti: «Il team %@ non ha piloti» (:94). Loading/errore/vuoto sono scenari distinti; copy/retry/skeleton localiP non diagnosticano una causa remota. Il rosterEmpty autonomo è proposta di fallback dati, mentre il percorso normale squadra con lista vuota è l'avviso in21.

## Winner: contratto e truth table

Condizioni congiunte: userScore presente; isSeasonEnded della **prima riga della lista selezionata** true; userScore.isWinnerTeam true; successiva rilettura team.isWinnerTeam true. La sola posizione1 non abilita Winner. Nessun guard classic-only né once-only rilevato nel percorso; non introdurli per supposizione.

Fonti: NewStandingsViewController:141–146; TabBarCoordinator:418–454,614–635 e presentazione138–142. Contenuto WinnerViewController e analisi completa `docs/context/WINNER_REVIEW.md`. La promessa del badge è testo attuale, non prova della sua assegnazione/persistenza nella stagione successiva. Flag Firestore non sono modificati dal design.

`winnerTruthTable` include positivo e negativi: fine stagione false, ownWinner false, teamWinner false, ownScore assente/false e null. Soltanto positivo mostra Winner. `winnerEligibility` dello scenario Winner rappresenta lo snapshot dedicato completo che supera i guard; non ricavarlo dai record ordinari della galleria, volutamente tutti false. `winnerNotEligible` resta standings, non è una schermata errore di vittoria. Campione del ramo negativo senza teamWinner non va confuso con un errore di rete: semplicemente niente presentazione.

## Selettore lega e navigazione

leaguePicker porta returnView/returnLayout e deve preservare il contesto classic/lastGp/teams del chiamante. Selezionare Lega amici demo mostra soltanto squadra/righe di quella lega; nessun dato della Generale riciclato. Entry crea/aderisci e dettaglio risultato23 sono destinazioni dichiarate: non realizzare nuovi gruppi. Winner Chiudi ritorna alla classifica che lo ha presentato senza cambiare flag o assegnare premi.

## Gate review

Il set corrente comprende26scenari, più truth table metadata non schermate. Controllare click classic inerti, latecomer senza drilldown, listaGP con somme coerenti, altre rose ordinate prezzo senza info, cambiolega isolato, Winner solo guard positivi eX. Screenshot/browser e revisione indipendente ancora pendenti; nessuna approvazione funzionale o estetica anticipata. Nessuna PR possibile nel workspace documentale nonGit; revisione locale distinta e versionata secondo workflow corrente.
