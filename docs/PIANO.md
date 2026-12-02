# Piano proposto — Slider iOS e Android

Scadenza confermata: 2 febbraio 2027. Piano da validare con il founder dopo inventario runtime e chiarimento delle dipendenze. Lo stato attuale è preparazione, non avvio delle fasi future.

## Squadra e responsabilità

Il coordinatore mantiene perimetro, fonti, decisioni e avanzamento. Mobile architect A cura baseline Swift, contratti backend, ambiente e continuità dei dati. Mobile architect B cura architettura Flutter, valutazione riuso, parità e test. UX/UI designer cura inventario schermate, proposte e tavole. Un reviewer indipendente viene assegnato a ogni PR: non revisiona lavoro di cui è autore. Gli agenti già attivati hanno svolto analisi, non implementazione. I loro incarichi e risultati sono salvati nei documenti per poterli riprendere.

## Fase 0 — preparazione attuale

0.1 Registrare obiettivi, limiti, scadenza, identità visiva e ordine dei macro-task.
0.2 Identificare repository, main, release pubblicata e checkout locale; preservare modifiche esistenti.
0.3 Leggere codice, documenti Drive e Road 2027, con fonte/versione e conflitti espliciti.
0.4 Valutare il branch Flutter file per file: riutilizzabile, da correggere, da sostituire; niente eliminazioni premature.
0.5 Verificare configurazione Firebase e autorizzazioni; valutare isolamento system con Auth, Firestore, Storage e Functions coerenti.
0.6 Eseguire tour autorizzato con account test, creare Pordenone e scegliere piloti compatibili con i vincoli reali.
0.7 Salvare schermate, percorsi e stati effettivi; separare stati non raggiungibili, operazioni distruttive e funzioni amministrative.
0.8 Costruire matrice feature → fonte Swift → schermata → regola/API → scenario di test → stato di verifica.
0.9 Chiudere domande bloccanti; revisione indipendente del contesto e accordo sul perimetro.

Uscita: baseline identificata, inventario verificabile, lacune dichiarate, brief condiviso. Il giro ordinario non basta a provare tutti gli stati stagionali.

## Fase 1 — primo macro-task: direzione visiva e Figma

1.1 Confermare pubblico, problemi UX attuali, riferimenti, lingue, dispositivi e libertà sulla navigazione.
1.2 Estrarre gli asset originali del logo e i valori esatti dei due colori dal codice. I colori del documento Drive sono solo riferimento: non sostituire i valori sorgente con approssimazioni.
1.3 Selezionare con il founder le schermate rappresentative; proposta: home, formazione e classifica.
1.4 Generare 3–4 direzioni visive comparabili sulle stesse schermate e sugli stessi contenuti, mantenendo logo e colori.
1.5 Presentare differenze di gerarchia, tipografia, densità, illustrazione e interazione; raccogliere una scelta esplicita.
1.6 Affinare lo stile scelto. Valutare separatamente eventuali nuovi avatar.
1.7 Creare in Figma fondazioni, componenti, varianti e regole di layout.
1.8 Disegnare tutte le schermate confermate e gli stati caricamento/vuoto/errore/successo/disabilitato; includere i casi stagionali pertinenti.
1.9 Definire navigazione, comportamenti iOS/Android, leggibilità, accessibilità, testi e localizzazione.
1.10 Prototipo dei percorsi principali, revisione con founder e architect, correzioni e handoff approvato.

Uscita: stile scelto e tavole approvate con copertura della matrice. Nessuno sviluppo funzionale prima del via libera relativo alla fase 2.

## Fase 2 — secondo macro-task: Flutter con parità funzionale

2.1 Confermare architettura, gestione stato, navigazione, modelli e separazione UI/dominio/dati con decisioni motivate dalle fonti.
2.2 Preparare ambiente isolato e dati di test; configurare identità native, firma e provider senza compromettere gli utenti esistenti.
2.3 Impostare progetto, controlli automatici e build iOS/Android; recuperare solo componenti del vecchio branch validati.
2.4 Implementare fondazioni grafiche approvate, localizzazione e accessibilità.
2.5 Migrare autenticazione, verifica email, sessione e bootstrap secondo funzioni confermate.
2.6 Migrare adesione/creazione lega, creazione squadra, piloti e regole budget.
2.7 Migrare home, selezione lega e stati prossimo/ultimo GP.
2.8 Migrare formazione, mercato e blocchi temporali con validazione delle regole lato servizio.
2.9 Migrare classifiche, risultati, dettagli squadra/pilota e statistiche.
2.10 Migrare news e impostazioni se confermate nella baseline; account, immagini, gestione leghe, link e notifiche già esistenti.
2.11 Verificare continuità UID/account e dati; upgrade iOS da Swift a Flutter, accesso da Android allo stesso account e regressioni.
2.12 Eseguire parità completa contro scenari e dataset concordati; chiudere difetti e scostamenti intenzionali con founder.

Ogni micro-fase funzionale procede per piccoli incrementi testabili e PR. Non introdurre Google Sign-In, premium o altri cambiamenti solo perché presenti in documentazione storica: confermare il requisito di piattaforma e registrare la decisione.

Uscita: tutte le feature concordate accettate, test significativi superati, build native funzionanti, difetti bloccanti risolti, review indipendenti completate.

## Fase 3 — collaudo e pubblicazione

3.1 Collaudo su dispositivi iOS/Android rappresentativi; rete lenta/assente, riavvio, errori backend, accessibilità e prestazioni.
3.2 Distribuzione beta, raccolta feedback, correzioni e ricollaudo mirato.
3.3 Verifica requisiti correnti Play Console/App Store e requisiti specifici dell'account; verificare questi vincoli presto nella pianificazione senza introdurre nuove feature nel perimetro della migrazione.
3.4 Preparare firma, versioni, schede store, screenshot, privacy e dichiarazioni dati basate sul comportamento reale.
3.5 Preparare release candidate, procedura di distribuzione, monitoraggio e recupero in caso di difetti.
3.6 Approvazione del founder sulla release concreta; invio agli store con margine per revisione e possibili correzioni.
3.7 Verificare effettiva disponibilità pubblica e percorsi essenziali; consegnare note di rilascio e stato finale.

L'invio non equivale alla pubblicazione. I tempi degli store sono una dipendenza esterna; non promettere una data sulla sola compilazione.

## Fase 4 — roadmap differita

Riaprire Road 2027 dopo i due macro-task, ridefinire priorità con il founder e pianificare singole funzionalità. Il dettaglio è in `ux-sources.md`; non inglobarlo nella parità.

## Processo obbligatorio per ogni task

1. Leggere contesto, fonti e `errori.md`; definire atteso e criterio di accettazione.
2. Analizzare il problema e riprodurlo dove applicabile. Ricercare documentazione ufficiale se mancano informazioni tecniche; chiedere al founder decisioni o fatti non ricavabili dalle fonti.
3. Preparare modifica minima su branch dedicato, con prove adeguate. Preservare main e lavoro preesistente.
4. Aprire PR con problema, risultato, prove e limiti; assegnare revisione a un agente diverso dall'autore.
5. Correggere rilievi e ripetere solo verifiche pertinenti. Non chiudere una task solo perché il codice è scritto.
6. In caso di successo aggiornare matrice e registro decisioni e passare alla successiva. In caso di fallimento aggiornare `errori.md` con tentativo, esito e prossimo passo, evitando ripetizioni prive di nuove evidenze.

## Calendario di lavoro proposto, da ricalibrare

| Finestra | Traguardo proposto |
|---|---|
| 29 ottobre – 6 novembre 2026 | Contesto, tour, perimetro, ambienti e vincoli account store |
| 7 – 20 novembre | Proposte visive, scelta e Figma approvato |
| 21 novembre – 8 gennaio 2027 | Migrazione incrementale e review/test continui |
| 9 – 18 gennaio | Parità completa, beta e release candidate |
| 19 gennaio – 1 febbraio | Invio anticipato, revisioni store e margine correzioni |
| Entro 2 febbraio 2027 | Disponibilità pubblica prevista dal mandato |

Questo calendario è una proposta di milestone, non una stima consolidata. Va aggiornato dopo il tour, la verifica del backend e dei requisiti di pubblicazione; eventuali rischi vanno comunicati appena emergono.
