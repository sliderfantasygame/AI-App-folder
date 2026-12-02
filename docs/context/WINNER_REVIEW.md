# Winner e revisione finale immagini — 31 ottobre 2026

Conferma founder riferita dal coordinatore: mantenere e ridisegnare Winner, governata da Firestore. Solo lettura sorgenti; nessuna modifica app/DB. Riferimenti Swift sotto relativi a `/Users/stefano/Desktop/Slider-app/Slider/Sources/`.

## Condizioni effettive

1. `TabBar/TabBarCoordinator.swift:418–454` recupera classifiche. Seleziona overall per layout classic, lastGP altrimenti. Occorre almeno una squadra utente e una riga punteggio corrispondente a una delle sue squadre.
2. Passa `isSeasonEnded` dalla **prima riga della lista selezionata**, non necessariamente dalla riga utente (`:452`). Non viene letto direttamente un flag globale RemoteConfig qui.
3. `TabBar/NewStandingsViewController.swift:95–108` configura i dati e invoca showWinnerVCIfNeeded. Alle righe 141–146 richiede userScore presente, isSeasonEnded non nil e true, userScore.isWinnerTeam non nil e true. Non c'è guard esplicito layout classic in questo metodo.
4. `TabBar/TabBarCoordinator.swift:614–635` rilegge la squadra tramite getTeamsUseCase per leagueId/teamId e richiede **anche team.isWinnerTeam true**. Se false chiude loader senza presentare Winner.
5. Carica teamImagePath, con fallback pro-pic/immagine vuota; presenta UIHostingController fullScreen (`:138–142`). Non c'è in questi metodi un flag persistente «già mostrata»: un nuovo configure che soddisfa le condizioni può richiamare il percorso.

Backend snapshot `2ea1f47b1af0cbc1e7e0f112dd8c508d4c4ce60b`: `api/standings.py:3–20` inoltra i documenti Firestore standings_overall e standings_last_gp; `api/teams.py:66–74` legge il documento squadra e ne inoltra i dati. I relativi percorsi sono sotto `seasons/{anno server}/leagues/{leagueId}`. I flag devono risultare coerenti fra righe classifica e squadra; il client non li ricava dalla sola posizione numero1 o dall'ora. Non verificata la corrispondenza commit/deploy né la valorizzazione attuale dei flag in console.

## Contenuto e azioni della schermata attuale

`TabBar/WinnerViewController.swift` mostra: «Complimenti {teamName}», «Hai vinto il campionato {leagueName}», testo del badge dorato per tutta la prossima stagione, **immagine squadra** circolare con bordo oro, podio, coriandoli che si spengono dopo8 secondi. Unica azione esplicita: X per dismiss. Non aggiungere Condividi, Riscatta, premi economici o inventario trofei come se esistessero già. Il testo sul badge è evidenza UI; non dimostra da solo implementazione e persistenza del premio nella stagione successiva.

## Review sostanziale immagini richieste

Esaminate visivamente `output/design-v3/01-r2.png`, `03-r2.png`, `15-r2.png`, `16-r2.png`. Sono ricostruzioni/proposte, non prove produzione.

- **01-r2:** corretta la regola password6–20 +numero +speciale, presenti tutti e4 campi. Nessun ulteriore errore funzionale sostanziale rilevato.
- **03-r2:** corretti testo copia credenziali e informativa punteggio minimo per ingresso tardivo Generale. Restano le differenze di contesto adesione già documentate, senza nuove contraddizioni sostanziali nell'immagine.
- **15-r2:** pausa invernale con Procedi coerente con ramo sorgente. «Nessun risultato disponibile» non inventa una causa. La home sinistra usa però una bandiera Malaysia accanto a Pordenone, nella posizione identitaria della squadra: non deve sostituire l'immagine squadra; distinguere nome/immagine team dal contesto circuito. Il testo «Risultati presto disponibili» rimane una promessa da non applicare universalmente a ogni stato vuoto (ammissibile solo stato attesa calcolo dichiarato).
- **16-r2:** stati limite due e credito negativo coerenti come esempi. Il testo «Le modifiche non sono state salvate» è troppo categorico per un errore generico di rete/callable: un timeout può lasciare l'esito sconosciuto. Preferire «Non è stato possibile confermare il salvataggio. Verifica la formazione prima di riprovare», oppure limitare il testo attuale a un rifiuto server certo. È proposta copy da validare, come segnala la tavola. Il contatore cambi deve significare differenza dalla baseline lastRidersIDs, non numero di tap/salvataggi.

La revisione non assegna approvazione founder al set. Winner entra ora nel perimetro per decisione esplicita; eventuali altre liste che la escludono vanno aggiornate dal coordinatore.
