# Gruppo 3 — review autore

18 novembre2026. UI r1 costruita, review browser e indipendente in corso. Nessuna approvazione estetica dichiarata.

Riferimento visivo realmente esaminato: concept01 originale, in particolare classifica con card lavanda, rank medaglie, separatori e punti a destra. La preview riprende tale struttura con testo, controlli e asset separati, preservando token Home e semantica squadra/pilota. Podio nativo visionato prima della copia nel workspace.

Verifiche statiche autore: classic senza handler sulle righe; otherroster non interattivo e prezzo decrescente; risultati piloti per punti decrescenti e lastRidersIDs; Winner solo guard booleani espliciti, X48; contesto lega mantenuto; badge pertinenti ai record A. Nessun source Swift, fixture o gruppo1/2 modificato.

Prove visive finali ancora da annotare dopo i PNG del coordinatore. Non trasformare la sola esistenza del CSS in prova di adattamento o accessibilità nativa.

## Esame PNG e correzione R2 — 19 novembre

Visionati realmente classic/lastGp/teams/teamPoints/roster/winner a430, e classic/lastGp/teamPoints/roster/winner/latecomer a320 testo grande. La gerarchia classifica rimane coerente con concept01; card lavanda e rank medaglie distinguono la propria posizione senza azioni spurie classic. Immagine Pordenone presente, monogrammi delle altre squadre distinti dai caschi. Risultati squadra101 e Apex111 seguono fixture finale; roster ordine quotazione33,5→15,4. Winner contiene soltanto X, immagine squadra, podio e testo badge.

A320 le righe lunghe aumentano altezza e spostano il totale sotto il nome dove necessario; non ho osservato testo tagliato orizzontalmente nei PNG esaminati. Winner e liste proseguono nello scroll: il fondo richiede prova dedicata del coordinatore, non è dimostrato dall’immagine iniziale. Alert latecomer grande leggibile e focusOK visibile.

Review A ha individuato azione propria posizione lastGp mancante: R2 sostituisce solo quel riepilogo con button, preservando guard ===false; classic resta section. Review B ha richiesto indicazione “La tua squadra” nell’aria-label della riga propria: aggiunta senza cambiare layout. CSS/modulo/fixture versionatiR2. Attesa catture/DOM finali per tali correzioni, review indipendenti e controllo fondo.
