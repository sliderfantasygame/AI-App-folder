# Gruppo 2 — contratto formazione, selettore e risultati pilota

6 novembre 2026. Solo design locale ID10–14 e23–24. Architect A possiede `design/group2/fixtures.json`; UX possiede UI. Nessuna scrittura app/backend. R=tour, C=sorgente, P=proposta/sintetico. Consultato registro errori. Fixture non è un payload API e gli ID locali non identificano record remoti.

## Dati e schema

26 scenari con view lineup/picker/detail/stats e status esplicito. `budget` è dotazione120, `spent` somma prezzi e `balance` residuo. `roster` contiene sei slot, anche null, ordinati MotoGP×2/Moto2×2/Moto3×2. `baseline` può essere null/vuota; `changes` in quel caso è null, non un contatore consumato. `availableCredits` è credito utilizzabile nel selettore, diverso dal saldo squadra durante una sostituzione.

Pordenone osservata: Pedro Acosta22,6 + Ai Ogura22,3 + Barry Baltus16,5 + Tony Arbolino15,4 + Marco Morelli18,1 + Alvaro Carpe23,6 =118,5; saldo1,5. Fonte `docs/TOUR.md:19–30`. Caschi sono illustrazioni demo, non equipaggiamenti ufficiali. Alternative denominate Pilota demo hanno prezzi P, soltanto per esercitare selezione e validazioni.

Dettaglio Izan:36=25gara+10pole+1gara conclusa, badge motorcycle/chrono/finished (tour screenshot18). Non aggiungere sorpassi/fastest. Screenshot19 fornisce metriche2026: punti medi22,29; pole5; giri veloci1; sorpassi medi2,18; cadute0; valore33,5 e numero28. È una fotografia del tour, non dato corrente.

I tre grafici esistenti sono punti Slider, valore crediti e risultati di gara (RiderGpResultDetailViewController:500–506,534+). Le serie non sono state acquisite: `data:null` richiede nota di indisponibilità nella preview, non curve inventate né serie a zero. I campi metriche sono quelli reali del client (:527–531). Opzione2025 osservata, dati non richiesti nel tour: scenario loading P, nessun valore fabbricato.

## Regole UI da preservare

| Contesto | Contratto |
|---|---|
| createEmpty/createSelected | Sei slot; normale completamento richiede tutti; nessun limite due cambi. |
| edit | Conta gli ID correnti assenti dalla baseline, dopo validazioni generali. Cambiare ripetutamente uno slot non consuma un contatore. Ripristinare un ID baseline rimuove quella differenza. |
| noBaseline | Baseline nulla/vuota: il client salta il controllo massimo due, non vieta ogni cambio. |
| readonly | Nessuna scelta sostitutiva né Salva. Alert Swift al tap slot; un affordance disabilitato è presentazione P equivalente alla restrizione. |
| winter | Onboarding: scelta pilota mostra alert «Stiamo aggiornando piloti e quotazioni, verrai reindirizzato alla home 🚀». La conferma prosegue con lista vuota. Non rappresentare un normale editor attivo o una normale CTA Salva: il bottone ordinario non salva in questo ramo. |
| pickerCreate | Categoria fissata dallo slot; nessun filtro categorie nuovo. Budget120 nello scenario vuoto. |
| pickerReplacement | Categoria fissa, pilota corrente separato, altre righe escludono lo stesso ID. Per sostituire Pedro:1,5+22,6=24,1 disponibili. Info apre stats-only, non dettaglio ultimo GP inventato. |

Fonti: CreateTeamSecondStepViewController:30–35,243–247,390–405,431–468; RidersModalViewController:131–143. Dettaglio tecnico: il riaccredito Swift richiede che il pilota corrente sia trovato nella lista ricevuta; lo scenario fixture contiene quel pilota. Non generalizzare a dati incompleti senza decidere il comportamento.

Validazioni Swift al tap: prima duplicati, poi crediti negativi, poi formazione incompleta; infine in edit massimo due nuovi ID rispetto a lastRiderIDs non vuoto. Un ramo duplicati+negativo è già coperto dai precedenti. Sei slot impongono due per categoria nella presentazione; il save controlla count<6, non un validator universale di categorie. Le fixture duplicate/overBudget/incomplete/tooManyChanges riproducono errori distinti. Copy locale proposto, salvo testo winter citato; disabilitazioni preventive sono miglioramento UX P se aggiunte, non comportamento runtime osservato.

## Esiti salvataggio e confini server

Saving: impedire doppio invio nella demo. Success: testo salvato soltanto nello scenario `confirmed:true`. Rejected: risposta di rifiuto dimostrativa, non attribuirla a una scadenza server verificata. Unknown: esito non verificato; chiedere di controllare la formazione, non dire che non è stata salvata né suggerire reinvio cieco. Questi scenari sono P, non callable reali.

Il client esaminato non rivalida gpType/date al salvataggio (`TabBarCoordinator:845–858`). Review backend statica registra assenza di alcuni controlli ownership/date/budget/cambi nel commit esaminato, non una certificazione del deploy. Fonte `docs/context/LINEUP_BACKEND_REVIEW.md`. Le guardie della preview non risolvono questi rilievi. Non introdurre un nuovo calendario di apertura dalle fixture.

## Modalità statistiche e stagioni

lastGpAndStats ha segmenti ultimoGP/statistiche; statsOnly non ha segmento ultimoGP e non possiede result. Nel sorgente statsOnly inizializza anno corrente-1 (`RiderGpResultDetailViewController:187–193`), lastGpAndStats anno corrente. Selezione stagioni minimo2025 fino all'anno corrente (:301–308). La fixture statsOnly con2026 rappresenta **selezione esplicita successiva**, non il default2026; initialSeason2025 è annotata. L'eventuale fallback oldStatsBroken riporta al currentYear (:493–496), da distinguere da normale selezione2025. Non presentare gli anni della fixture come elenco permanente.

## Review ancora necessaria

Verificare renderer e screenshot reali dopo consegna UX: ogni status, saldi24,1/1,5, limite differenze e ripristino, separazione pilota corrente, nessun save readonly/winter, esiti distinguibili, modalità stats-only e metriche fedeli. Preview locali non provano salvataggi o caricamenti reali. Il contratto e la fixture sono pronti; nessuna approvazione UI implicita.

## Aggiornamento 17 novembre — grafici popolati e numeri verificati

Numeri roster corroborati dalla screenshot reale05: Acosta37, Ogura79, Baltus7, Arbolino14, Morelli97, Carpe83; aggiunti ai record. Non provengono dalle immagini generate.

Per valutare grafici popolati senza falsificare le serie2026 osservate, aggiunto il27° stato `statsDemo`, con `statsKey:demo2026`. Dataset interamente sinteticoP di sei eventi etichettati GP demo1–6; punti20,36,18,24,16,20; media22,33; sorpassi6,0,1,3,5,3 e media3; una pole, un giro veloce, zero cadute. Quote sintetiche28,30,30,5,32,31,5,33; posizioni4,1,5,2,6,3. Le metriche appartengono a queste stesse sei righe, non alla stagione reale di Izan. Le tre serie hanno forma `{label,value}` e soli tipi di grafico esistenti. Il renderer deve qualificare esplicitamente la preview come dati sintetici. Lo stato stats2026 mantiene invece le cinque metricheR e serie sconosciute;2025 resta non osservato. La selezione dell'anno in stats-only deve preservare quella modalità, senza introdurre il segmento UltimoGP.
