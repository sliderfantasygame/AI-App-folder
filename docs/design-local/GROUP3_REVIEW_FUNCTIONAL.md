# Gruppo3 — revisione funzionale indipendente

18 novembre2026. Revisore architectA, distinto dall'autore UI UX; fixture e contratto dominio scritti dal revisore. Letti rendererR1, fonte Swift e fixture; viste direttamente PNG lastGp, Winner, roster e latecomer a430. Letto browser-qa-r1.json del coordinatore; non eseguite chiamate backend o modifiche Swift.

## Riscontri R1

- Classic usa righe non interattive; lastGp usa tap verso punti squadra e blocco latecomer. Dettaglio pilota è destinazione dichiarata con nome e punti del record corretto, senza aprire datiIzan per altri piloti.
- Punti squadra filtrati per lastRidersIDs e ordinati per totale decrescente; somme fixture101Pordenone/111Apex. Roster altro team usa formazione corrente ordinata per prezzo, senza info o cambi. Dati sintetici espliciti.
- Cambio lega filtra righe/squadre per leagueId e conserva contesto del chiamante. Squadra vuota mostra alert, distinto da loading/error/empty lista.
- Winner richiede tutti i quattro guard nel renderer; metadata include sei combinazioni. PNG mostra immagine squadra, podio, testo attuale e solaX; nessun riscatto o premio aggiunto. Non certifica flag attuali, stagione terminata o assegnazione futura badge.
- QA430 del coordinatore copre26stati, riportando nessun overflow/assetrotto/targetpiccolo. Queste misure non dimostrano da sole il routing né il comportamento nativo.

## Rilievo da chiudere

**Propria posizione lastGp senza azione.** OwnPositionR1 restituisce sempre section non interattiva; Swift NewStandingsViewController:217–228 gestisce invece anche il tap sulla propria riga sezione1 in lastGp. Deve aprire i punti quando isLatecomerTeam è esplicitamentefalse, altrimenti mostrare avviso; classic resta inerte. Segnalato a UX e coordinatore. La presenza della stessa squadra nella lista tappabile non elimina la differenza del riepilogo.

Review ancora aperta per correzione e verifica mirata del rilievo. Le prove di navigazione e responsive finali del coordinatore/B saranno documentate separatamente; l'approvazione estetica founder resta successiva alla consegna.

## Chiusura funzionale R2 — 19 novembre2026

Riletto components.jsR2: OwnPosition riceve `s.layout==='lastGp'`, restituisce button con own-points soltanto in quel contesto e section in classic. Handler dedicato richiede `own?.isLatecomerTeam===false`, altrimenti avviso; lista normale conserva il guard true-only del sorgente. **Rilievo R1 risolto.**

Il coordinatore ha confermato nel browser: propria card101→sei risultati26/21/17/14/12/11 e Back→lastGp; Rimonta101→alert originale, focusOK ed Escape; squadra vuota→alert; Apex→roster readonly ordinato33,5/23,6/22,3/18,1/16,5/15,4; cambio Generale→Lega amici isola Pordenone amici210 e tab Leghe mantiene la lega. Sono prove runtime del coordinatore riportate esplicitamente, non una seconda esecuzione di questo revisore.

**Review funzionale del renderer R2 chiusa senza rilievi bloccanti residui.** QA browser finale e verifiche responsive sono ancora documentate dal coordinatore/B a seguire e non vengono anticipate qui. Resta distinta l'approvazione estetica founder; nessuna prova su backend, assegnazione badge o flag reali, né autorizzazione a sviluppare Flutter.
