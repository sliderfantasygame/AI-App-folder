# Revisione indipendente — ispezione database del 30 ottobre 2026

Documento revisionato: `docs/database/INSPECTION_2026-10-30.md`.
Revisore: mobile_architect_a. Esito: **coerente con le fonti di codice esaminate; nessun rilievo bloccante nella ricostruzione principale**.

## Perimetro verificato

Confronto con le analisi indipendenti `docs/context/LINEUP_DATES_SWIFT.md` e `docs/context/LINEUP_BACKEND_REVIEW.md`, riferite al checkout Swift letto e al backend SHA `2ea1f47b1af0cbc1e7e0f112dd8c508d4c4ce60b`.

I campioni console sono evidenze riferite dal coordinatore: il revisore non ha riaperto la console né verificato screenshot o valori contro il servizio. La review valuta coerenza e deduzioni, non certifica nuovamente l'acquisizione dei documenti. Nessuna modifica al documento revisionato o al database; nessun endpoint invocato.

## Controlli superati

- Le sei conversioni locali→UTC della tabella sono aritmeticamente corrette rispetto agli offset espliciti riportati. La tabella non confonde UTC+2 di ottobre iniziale con UTC+1 di fine ottobre/novembre.
- Distinzione chiara tra percorsi visti in console e percorsi ricavati dal codice. Nessuna equivalenza impropria fra raccolte storiche e schema seasons.
- Classificazione live include scheduled e scheduledEnd. Separazione corretta tra anno server del percorso e istante UTC della funzione.
- Tabella Swift coerente: upcoming dipende da calculatedResults di replaced; live apre `.view`; completed limita risultati; unknown permette modifica come fallback; assenza circuito nasconde card.
- Controllo temporale distinto da countdown e da stile visuale del pulsante.
- RemoteConfig correttamente identificata come collection Firestore; nessuna inferenza impropria di impiego del prodotto Firebase Remote Config.
- Rilievi update_riders riportati come assenza di controlli nel sorgente, non come vulnerabilità provata sul deployment. Corretta precisazione che sei è un massimo dopo deduplicazione, non cardinalità esatta.
- Decisione corretta di non elevare carenze di validazione a requisiti da preservare nella riscrittura.

## Precisioni non bloccanti

1. La frase «serializzati ISO8601 UTC con Z» è corretta per timestamp UTC come quelli descritti. La funzione in sé usa `isoformat(...).replace('+00:00', 'Z')`, senza una conversione esplicita `astimezone(UTC)`: non generalizzare questa frase a ipotetici datetime con altri offset.
2. «Ultimo evento concluso» è l'ultimo per ordine scheduled fra quelli conclusi. Il comportamento descritto è quello atteso per calendario senza sovrapposizioni; non è una selezione esplicita per scheduledEnd massimo. Nessuna evidenza nel documento richiede di supporre eventi sovrapposti.
3. «Nessun Salva nel flusso view» va letto come assenza dell'azione di salvataggio: l'editor Swift mantiene la sezione della cella bottone nel modello della collection, ma non configura il titolo Salva in `.view` e il relativo handler non salva. Non dedurre dal solo codice una garanzia di assenza fisica di una cella vuota.

Queste precisioni non cambiano le conclusioni operative. Il documento mantiene correttamente aperta la verifica commit/deploy; i campioni non dimostrano da soli quale risposta la callable attuale restituisca.

## Conclusione

Documento utilizzabile come contesto per progettazione e successiva parità funzionale, con i limiti dichiarati. La review è documentale locale, non review di PR e non approvazione di modifiche applicative o di produzione.
