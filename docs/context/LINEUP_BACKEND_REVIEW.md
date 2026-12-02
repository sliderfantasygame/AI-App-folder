# Revisione indipendente backend: date e salvataggio formazione

30 ottobre 2026. Revisore: agente mobile_architect_a. Solo lettura GitHub; nessuna callable invocata e nessuna scrittura su database. Snapshot analizzato: `Slider-FantamotoGP/Slider-Backend` commit `2ea1f47b1af0cbc1e7e0f112dd8c508d4c4ce60b`. **Non è stata verificata la corrispondenza fra questo commit e il codice distribuito.**

I path sotto hanno prefisso `Cloud Functions/functions/` nel repository.

## Classificazione calendario

Fonte: [api/calendars.py](https://github.com/Slider-FantamotoGP/Slider-Backend/blob/2ea1f47b1af0cbc1e7e0f112dd8c508d4c4ce60b/Cloud%20Functions/functions/api/calendars.py).

L'istante usato è `datetime.now(timezone.utc)` (riga 6). I circuiti sono ordinati per scheduled (riga 22) e poi classificati:

| Condizione | Effetto |
|---|---|
| now < scheduled | Primo futuro incontrato diventa nearest upcoming, se nearest non già assegnato. |
| scheduled <= now <= scheduledEnd | Diventa nearest live; **entrambi i confini sono inclusi**. |
| now > scheduledEnd | Diventa replaced; con ordinamento crescente rimane l'ultimo passato. |

Con calendario senza sovrapposizioni: prima del primo GP nearest è upcoming e replaced assente; fra due GP nearest è upcoming e replaced completed; durante GP nearest live; dopo l'ultimo nearest assente e replaced completed. Il valore iniziale `preFirstGP` a riga 26 non genera un circuito sintetico: quando nearest è assente viene restituito null.

I timestamp sono serializzati ISO8601 alla precisione dei secondi (righe 54–55); il confronto precedente usa invece il datetime disponibile con la sua precisione. Nessun orario fisso o giorno della settimana è stabilito in questa funzione: i confini sono i valori dei documenti calendario.

`infra/firestore.py:128–134` seleziona calendario sotto `seasons/{datetime.now().strftime('%Y')}`. Questa selezione dell'anno usa datetime senza timezone esplicita, mentre il confronto calendario è UTC esplicito. Non assumere che il fuso del processo sia Europe/Rome; la configurazione runtime non è stata verificata. Il client Swift usa invece Calendar.current per i piloti: verificare cambio anno e fusi separatamente.

## Percorso update_riders

Fonti: [main.py](https://github.com/Slider-FantamotoGP/Slider-Backend/blob/2ea1f47b1af0cbc1e7e0f112dd8c508d4c4ce60b/Cloud%20Functions/functions/main.py), [update_team.py](https://github.com/Slider-FantamotoGP/Slider-Backend/blob/2ea1f47b1af0cbc1e7e0f112dd8c508d4c4ce60b/Cloud%20Functions/functions/app_services/update_team.py), [validators.py](https://github.com/Slider-FantamotoGP/Slider-Backend/blob/2ea1f47b1af0cbc1e7e0f112dd8c508d4c4ce60b/Cloud%20Functions/functions/infra/validators.py).

1. `main.py:169–176` espone callable in europe-west1 con authenticated_on_call, richiede league_id, team_id, team_credits e rider_ids.
2. `infra/functions.py:34–49` richiama ensure_authenticated; `infra/auth.py:6–15` verifica presenza request.auth e restituisce uid. Non verifica proprietà della squadra.
3. `require_field` (`validators.py:3–10`) esclude solo None e stringa vuota. Per team_credits non verifica tipo numerico, non negatività o calcolo corretto.
4. `require_array` (`validators.py:12–19`) deduplica via dict.fromkeys, rifiuta lista risultante vuota o lunghezza maggiore del massimo. **Il parametro 6 significa massimo sei elementi unici, non esattamente sei.** Non valida categoria, esistenza o tipo degli ID come dominio di gioco.
5. `update_team.py:13–24` apre transazione e legge team nel percorso ricevuto. Se esiste, arriva direttamente alla scrittura righe 142–149 di ridersIDs e creditsAvailable ricevuti.
6. La query membership per user_id/team_id (righe 154–156) non è una condizione di autorizzazione nel ramo team esistente. Il suo risultato è usato solo nel ramo diagnostico per team mancante; quel ramo termina comunque con errore a riga 140.

## Risultati della revisione

| Controllo | Presente nel percorso analizzato? | Implicazione da verificare prima di riuso |
|---|---|---|
| Autenticazione | Sì | Richiede utente autenticato. |
| Squadra esistente | Sì | Il percorso esistente consente di raggiungere la scrittura. |
| Proprietà squadra/membership autorizzante | **Non rilevato nel ramo riuscito** | Manca confronto team.userId con uid o equivalente guard sulla membership. Priorità alta. |
| Scadenza calendario/GP live | **No** | Il salvataggio non consulta scheduled/scheduledEnd/gpType. |
| Risultati precedente GP calcolati | **No** | Non replica il blocco UI upcoming. |
| Budget ricalcolato server/non negativo | **No** | Salva team_credits fornito. |
| Esattamente sei piloti validi, due per categoria | **No** | Solo 1–6 valori unici secondo validator. |
| Massimo due cambi rispetto a lastRidersIDs | **No** | Non confronta formazione precedente. |
| Stato stagione/pausa invernale | **No** | Non interroga quei flag nel percorso. |

Sono riscontri statici sul commit, non test di sfruttabilità su produzione. Il fatto che l'interfaccia Swift impedisca alcuni tap non dimostra enforcement server. L'uso dell'Admin SDK è visibile in `infra/firestore.py:12`; non considerare le guardie client un sostituto dei controlli nella callable.

## Azioni da pianificare, non eseguite

- Verificare quale revisione sia effettivamente distribuita, tramite evidenza di deploy in sola lettura.
- Concordare le regole prodotto per scadenza, primo GP, pausa e cambi, distinguendo comportamento attuale da difetti da correggere.
- Preparare in ambiente isolato test di autorizzazione, confini temporali e validazione formazione prima del riuso delle callable in Flutter.
- Trattare il controllo proprietà mancante come rilievo da valutare tempestivamente; nessun tentativo con account o squadre altrui è necessario per documentare la mancanza nel sorgente.

Non è stata applicata alcuna correzione: questa fase resta raccolta contesto e revisione.
