# Matrice iniziale di parità

30 ottobre 2026. Inventario preliminare: non certifica le feature della build App Store. Le fonti statiche dettagliate sono in context/BASELINE_SWIFT.md. Ogni riga va collegata alla tavola Figma approvata e alla PR solo nelle fasi successive.

| ID | Area / fonte Swift | Scenario di accettazione da verificare | Runtime attuale | Figma / Flutter |
|---|---|---|---|---|
| A01 | AppVersionManager, SceneDelegate | Avvio senza sessione, con sessione, versione richiesta, errore rete | Splash e sessione persistente → creazione scuderia osservati | Non iniziati |
| A02 | LoginCoordinator | Login email, verifica, recupero, Apple, errori, logout | Sessione persistente confermata dal founder come account test; nuovo login e altri scenari non verificati | Non iniziati |
| G01 | SetGameCoordinator | Generale, nuova lega, lega esistente, accesso errato | Non verificato | Non iniziati |
| G02 | CreateTeamFirstStepViewController | Nome squadra, logo, moto, validazioni | Pordenone salvata e visibile in home Generale; validazioni limite non verificate (TOUR, screenshot 06) | Non iniziati |
| G03 | CreateTeamSecondStepViewController | Sei piloti, categorie, duplicati, budget, creazione | Sei piloti selezionati, costo 118,5 su 120, residuo 1,5; creazione confermata e formazione riaperta (screenshot 04–07); duplicati e casi limite non verificati | Non iniziati |
| H01 | TabBarViewController | Caricamento squadre/leghe, selezione, prossimo/ultimo GP | Home Pordenone in Generale osservata, residuo 1,5 (screenshot 06); cambio lega e stati GP da verificare | Non iniziati |
| H02 | TabBarCoordinator | Modifica formazione, limite cambi, finestra chiusa | Formazione riaperta con i sei piloti salvati (screenshot 07); modifiche, limiti e blocchi non verificati | Non iniziati |
| C01 | TabBarCoordinator | Classifica generale/GP, dettaglio squadra, latecomer | Pordenone posizione 937 e zero punti osservati (screenshot 08); altri scenari non verificati | Non iniziati |
| L01 | TabBarCoordinator | Elenco squadre lega, dettaglio, gestione autorizzazioni | Non verificato | Non iniziati |
| R01 | RiderGpResultDetailViewController | Bonus/malus, risultati, statistiche, stagioni | Non verificato | Non iniziati |
| N01 | TabBarCoordinator | News e articolo, errori feed | Non verificato; conflitto con vecchio DOC Drive | Non iniziati |
| S01 | SubSettingsVCs | Profilo, immagini, squadra, moto, pagine informative | Non verificato | Non iniziati |
| S02 | SubSettingsVCs | Eliminazione account/leghe, permessi ed effetti | Da provare su ambiente isolato, non nel tour ordinario | Non iniziati |
| X01 | Localizzazioni e UI | IT/EN, layout, testo ingrandito, navigazione accessibile | Non verificato | Non iniziati |
| X02 | Backend, Auth e dati | Continuità account iOS/Android, upgrade Swift, cambio stagione 2027 | Non verificato | Non iniziati |
| X03 | AppDelegate e notifiche | Permesso, token, ricezione e apertura push | Permesso richiesto e rifiutato per il tour; push non verificato | Non iniziati |

Per chiudere una riga: comportamento atteso concordato, fonte della build in produzione, prova riproducibile, screenshot quando rilevante, errori e stati limite, review indipendente. Non usare documentazione storica o test fake come sostituti della prova necessaria.


## Aggiornamento runtime al termine del tour

Le celle iniziali sono una fotografia precedente: prevale la copertura dettagliata in TOUR.md, sezione Chiusura. A02: logout e nuovo login email riusciti, recupero solo modulo; Apple e registrazione non verificati. H01: home persistente e due stati upcoming/live osservati. H02: formazione modificabile aperta prima del GP, sola lettura aperta durante GP; nessun cambio salvato. C01: classifica generale caricata, risultati ultimo GP senza righe visibili. L01: lista e moduli osservati, due dettagli restituiscono avviso senza piloti. R01: dettaglio punti e stats2026 caricati, menu2025 visibile non esercitato. N01: feed e pagina articolo confermati. S01: moduli team, gestione leghe, info, crediti, privacy, termini e regolamento osservati; nessuna modifica immagini/stile salvata. Restano necessari test di accettazione completi e confronto con binario App Store.
