# Gruppo 2 — revisione funzionale indipendente

17 novembre2026. Review in corso, non approvazione finale. Esaminati contratto, fixture e renderer locale; sola lettura Swift, nessuna operazione remota.

Fixture verificate: costi roster118,5/120 e saldo1,5; sostituzione Pedro24,1; due/tre ID nuovi e baseline assente distinti; Izan36=25+10+1; metriche osservate2026 separate dal datasetP demo di seiGP. Numeri roster verificati screenshot reale05, non sulle tavole generate.

Rilievi iniziali inviati a UX:

1. Slot di qualunque categoria aprivano MotoGPslot1. Nel codice successivo il selettore riceve categoria, slot, corrente e credito della bozza di ingresso: risolto staticamente, prova browser da acquisire.
2. Cambio2025 da stats-only introduceva segmento UltimoGP. Renderer successivo conserva statsOnly e riderId: risolto staticamente, prova browser da acquisire.
3. Empty slot in readonly poteva risultare attivo. Codice successivo include readonly nel disabled: risolto staticamente.
4. CreateEmpty Avanti attivo deve validare al tap (fedele al sorgente) oppure essere disabilitato come propostaP. La nota generica di invio sul tap non dimostra la validazione. Segnalato a UX, correzione ancora da verificare alla scrittura.

Il risultato popolato dei tre grafici è in costruzione. Serie sintetiche esplicite non devono essere confuse con statistiche2026 osservate, né applicate a un altro pilota. Il renderer ora evita di riusare metricheIzan quando riderId differente; questa assenza di dati locale non afferma una stagione reale senza risultati.

Attese screenshot e QA browser finali prima di chiudere la review. Winter Procedi diretto è proposta di presentazione rispetto all'alert generato dal tap slot nel client: preservare conferma e formazione vuota, senza dichiarare salvataggio eseguito.

## Chiusura R3 — 17 novembre2026

Riletto rendererR3 e HANDOFF; ispezionate direttamente le PNG edit-430, statsDemo-430 e unknown-430. Letto browser-qa.json finale:27stati, zero asset rotti, zero overflow orizzontale rilevato, zero target sotto la soglia del controllo eseguito. Le acquisizioni browser e i test interattivi sono del coordinatore, non una seconda esecuzione autonoma del revisore.

Fonte e prove ora chiudono i quattro rilievi iniziali: picker riceve lo slot reale; cambioanno preserva statsOnly/riderId; slotvuoto readonly disabilitato; Avanti nella creazionevuota genera messaggio incompleto senza invio e conserva0speso/120saldo. Il coordinatore ha provato Pedro22,6→demo20: spesa115,9/saldo4,1/diff1; ripristinoPedro:118,5/1,5/diff0. Il codice conferma ricalcolo rispetto alla baseline e non numero di click, con baseline assente distinta.

La screenshot statsDemo presenta metriche22,33/1/1/3/0 e barre coerenti20/36/18/24/16/20, provenienti dal datasetP separato; i risultati storici2026 non vengono sostituiti. Accompagnare gli screenshot isolati dal pannello con la qualificazione «dati sintetici» ove pertinente. Unknown mostra esito non verificato e Verifica formazione, senza affermare rollback o fallimento certo.

**Revisione funzionale chiusa sul perimetro locale dei27scenari, senza rilievi bloccanti residui.** La proposta winter e le prevenzioni nel picker restano P dichiarate nell'handoff; non descriverle come interazioni osservate del client. I flussi di rete, l'enforcement server, VoiceOver/TalkBack e il futuro Flutter non sono collaudati da queste tavole. Il giudizio estetico founder sul gruppo2 resta separato e pendente.
