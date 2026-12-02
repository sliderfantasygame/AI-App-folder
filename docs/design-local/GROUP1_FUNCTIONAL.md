# Gruppo 1 — contratto funzionale Home e fixture

5 novembre 2026. Autore architect A. Solo documentazione e fixture locale; nessuna modifica UI, backend o app. Consultato `errori.md`. La Home approvata è riferimento estetico; le varianti richiedono revisione e giudizio separati.

R = comportamento/dato osservato nel tour; C = ricostruzione da codice; P = proposta di presentazione o esempio sintetico, non fatto di produzione. Un medesimo stato può avere regola C e grafica/copy P.

## Fixture risultati

File sorgente del contratto: `GROUP1_RESULT_FIXTURE.json`. Ownership concordata con UX: architect A scrive `design/fixtures.json`, UX lo consuma. In quel contratto UI `points` indica il totale visualizzato e `racePoints` la quota gara, a differenza del DTO Swift: non riutilizzare il JSON come payload API.

- Izan 36: 25 punti gara +10 pole +1 gara conclusa. Breakdown osservato nel tour (`docs/TOUR.md`, screenshot18). Badge finished e chrono, nessun overtake.
- Marco 32: **esempio sintetico P**, 25 gara +1 conclusa +6 sorpassi. Badge finished e overtake, nessun chrono. Non afferma che Marco abbia realmente ottenuto questo risultato. Non modifica il regolamento; applica valori già esposti dal client.
- `listRank` è posizione nella lista dimostrativa ordinata per gamePoints, non posizione d'arrivo del GP. I punti visualizzati sono gamePoints; points è la sola quota gara. Nessun ID è utilizzabile per chiamate API.
- Sono i booleani del risultato a governare i badge, non un set decorativo fisso. Swift: `RiderHomeTableViewCell.swift:202–207`. Valori dei bonus: `RiderDetailStatView.swift:95–117`. DTO→modello conserva separatamente points/gamePoints/overtakes/flag: `GetResultsByCircuitUseCase.swift:23–62`.
- Questa fixture non certifica l'algoritmo server attualmente distribuito. Non introdurre una formula universale per casi non rappresentati, in particolare injured o interazioni fra malus.

## Contratto degli stati

Le varianti sono scenari illustrativi selezionati nella galleria, non deduzioni dalla data odierna. nearest e replaced restano indipendenti; loading/error sono stati di caricamento, non gpType. Le cinque tab persistono nella Home; nessuna azione modifica dati reali.

| Stato galleria | Dati scenario | Azioni e contenuto | Evidenza |
|---|---|---|---|
| upcoming | nearest upcoming; replaced completed, calculatedResults=true; fixture risultati | Modifica lineup abilitata → editor edit; Mostra risultati abilitato → risultati precedente. Countdown solo testo demo. | Regola C; contenuti misti R/P |
| live | nearest live; replaced completed/calcolato | Visualizza lineup abilitata → editor view, nessun salvataggio; precedente resta consultabile. Non rinominare live come modifica. | C |
| waiting | nearest upcoming; replaced completed, calculatedResults=false; results=[] nella fixture | Modifica e risultati disabilitati; spiegazione attesa, nessuna classifica inventata. | Disabilitazioni C; copy/spiegazione P |
| previousAbsent | nearest upcoming; replaced=null; results=[] | Modifica abilitata; nessuna card precedente e nessuna CTA risultati precedente. Lista vuota con spiegazione primo GP proposta. | C, copy P |
| empty | nearest upcoming; replaced completed/calcolato; results=[] | Card GP mantengono le proprie regole; sezione risultati vuota. **Non** significa account senza squadra, errore di rete o stagione conclusa. | EmptyResultsCell C; grafica/copy P |
| loading | richiesta in corso, nessun dato nuovo confermato | Skeleton/progress proposti; nessuna CTA calendario eseguibile da placeholder. Non mostrare 0 punti come se fosse un risultato. | P per presentazione |
| error | richiesta fallita, dati non disponibili nello scenario | Messaggio e Riprova proposti; nessun risultato vuoto spacciato per risposta riuscita. Retry locale dimostrativo, non chiamata server. | Error propagation C; layout/retry P |
| noCircuit | nearest=null; replaced=null; results=[] | Nessuna card GP; spiegazione calendario non disponibile, nessuna data finta e nessuna CTA lineup sintetica. Squadra esistente resta visibile. | Null→nessuna card C; copy P |

Ulteriore caso da conservare nel contratto anche se non variante autonoma: **dopo l'ultimo GP**, nearest=null e replaced completed può esistere. Non è uguale a noCircuit: card precedente e risultati restano, con abilitazione legata a calculatedResults. Nessuna deduzione automatica di Winner da questi null.

## Fonti e confini

`LoadHomeUseCase.swift:59–70` richiede risultati del replaced soltanto se presente; errore di richiesta propaga, non diventa lista vuota. `:105–112,154–189` passa il flag di replaced a entrambe le card, usa true se assente, live→view e unknown→preFirstGP. Quest'ultimo fallback è una particolarità da riesaminare, non autorizza una nuova regola prodotto.

`HomeViewController.swift:199–202,286,338–345` distingue lista vuota e card nulle; `:49–52` tratta separatamente la squadra creata durante il GP. Assenza lega/squadra genera errori specifici nel use case (`:39–43,75–93`): non è lo stato empty di questa galleria.

Calendario server statico già analizzato in `docs/context/LINEUP_BACKEND_REVIEW.md`: UTC, live inclusivo da scheduled a scheduledEnd; il client usa gpType ricevuto. Il commit esaminato non è prova del deploy. Countdown UI e fixture non sostituiscono autorizzazione server né controlli al salvataggio. Vedi anche `docs/context/LINEUP_DATES_SWIFT.md`.

## Gate di revisione

Verificare ogni stato renderizzato, CTA disabilitate anche al click, assenza di navigazione dai placeholder, dati demo dichiarati fuori dal telefono, badge derivati dai record, cinque tab e percorsi verso destinazioni dichiarate. Scenari piccoli/grandi e testo ingrandito richiedono prova visiva. La revisione di codice/preview effettive è ancora pendente alla scrittura di questo contratto; nessuna approvazione della galleria è implicita.
