# Review UX V3 — parziale

31 ottobre 2026. Ispezionate realmente con view_image: 01.png e 02.png. Le tavole 03–16 non erano ancora disponibili a questa revisione. **Set non approvato: correzioni necessarie e copertura ancora da controllare.** Nessuna approvazione sostitutiva di quella del founder.

## Esiti per tavola

| Tavola | Conforme / osservato | Errori concreti e azione richiesta | Esito |
|---|---|---|---|
| 01 Accesso | Tre viste leggibili: splash, login, signup. Signup mostra nome, cognome, email e password. Identità chiara, layout editoriale; nessun casco usato come immagine squadra | Hint password dice almeno 8 caratteri e lettere/numeri. Il codice richiede 6–20, almeno un numero e un carattere speciale per signup; il testo modifica la regola. Correggere hint in “6–20 caratteri, almeno un numero e un carattere speciale”. La barra splash è una rappresentazione progettuale, non prova di avanzamento reale. Logo e valori marca esatti non certificabili dalla generazione raster | Da correggere |
| 02 Recupero e verifica | Recupero email in sheet; verifica email come alert; ingresso Apple distinto come superficie sistema | Il fondo login non è quello di01: nuova grande foto moto/pista, ordine Apple diverso e intestazione diversa. Lo sfondo signup mostra Nome/Email/Password e non Cognome, mentre01 e sorgente richiedono4campi. Aggiunta checkbox “Accetto Termini…Privacy” non presente nel SignUpViewController esaminato: modifica di flusso non autorizzata. Riallineare gli sfondi a01, senza nuova checkbox. Apple sheet è illustrativo, non UI sistema verificata | Da correggere |

## Checklist prioritaria del founder

| Controllo | Stato con 01–02 |
|---|---|
| Caschi solo piloti, squadre mai caschi | Nessuna squadra rappresentata: non verificabile, non segnare superato globalmente |
| Home compatta, box più piccolo diV2A, bandiere circolari | Mancano tavole Home |
| Classifica stile01 e immagini squadra | Manca tavola08 |
| Badge punteggio colorati originali e ordine discendente | Mancano tavole07/08 e risultati Home |
| Lineup2×3, nessun Salva live | Manca tavola05 |
| Cinque tab coerenti | Non applicabile ad accesso; da controllare nelle viste principali |
| Continuità tra viste dello stesso flusso | Non conforme: 01/02 usano login e signup differenti |
| Parità testi/regole senza feature aggiunte | Non conforme: password01 e checkbox02 |
| Logo originale e mainBlue/mainPurple esatti | Da verificare con asset; giudizio visivo non sufficiente |
| Tutte le schermate prima diFigma | Non valutabile finché03–16 e varianti mancanti non revisionate |

## Fonti di verifica

- docs/DESIGN_DECISIONS.md e docs/context/SCREEN_COVERAGE_REVIEW.md per perimetro.
- Slider-app/Slider/Sources/Extensions/Extensions+.swift, funzione isPasswordValid: min6/max20, numero, speciale con parametro signup.
- Slider-app/Slider/Sources/Login/SignUpViewController.swift: quattro campi; righe aggiuntive spazio e pulsante; nessuna checkbox termini nell'implementazione esaminata.
- Le immagini non provano salvataggi, accessibilità, stati dinamici o comportamento delle superfici sistema.

Revisione lasciata parziale affinché il coordinatore possa completare il controllo delle tavole che arrivano. Non rigenerate immagini da questo agente.

## Aggiornamento — tavole 03–06

Ispezionate realmente via view_image anche 03, 04, 05 e 06. Restano da vedere 07–16. Il set resta **non approvato**.

| Tavola | Conforme / osservato | Correzioni necessarie |
|---|---|---|
| 03 Entrare nel gioco | Tre percorsi Generale/crea/entra, campi nome/password, nessuna tab durante onboarding; nessun casco per squadra | La card Copia credenziali dice “Dopo la creazione potrai copiarle”, ma il pulsante è già mostrato nel modulo e NewChampionshipViewController copia i campi prima dell'invio. Rimuovere la restrizione temporale dal testo: “Copia le credenziali da condividere”. L'avviso stagione è copy progettuale da allineare alle regole concordate, non nuova evidenza runtime |
| 04 Crea scuderia | Immagine squadra montagna, nessun casco-squadra; rosa vuota2×3 e categorie corrette; picker con caschi senza volto, Stats e Seleziona, nessun nuovo filtro | Rimuovere cinque tab da tutte e tre le viste dedicate al flusso. Picker a24,1 e badge Attuale contraddicono la rosa vuota120 accostata: usare120 e nessun Attuale per esempio di creazione; con120 tutti i prezzi mostrati sono compatibili con il singolo acquisto. Contatore9/20 introduce limite non verificato: rimuoverlo finché confermato. Avanti rosa vuota appare primario attivo: deve mostrare il vincolo sei selezioni, senza suggerire avanzamento riuscito |
| 05 Lineup | Griglia2×3, caschi solo sui piloti, live con avviso e senza Salva né X/sostituzione; editor senza tab; residuo1,5 coerente con totale118,5/120 | Crediti delle tile:22,6+22,3+26,7+26,7+30,7+30,7=159,7, non118,5. Rimuovere i prezzi individuali dalle tile come indicato dal coordinatore, mantenendo residuo e totale corretti. Countdown “Ogni 1g59m” è testo generato errato: usare uno stato testuale o valore di esempio temporalmente coerente |
| 06 Home | Box GP più compatti, bandiere circolari, cinque tab, stati pre/live/attesa distinti; live invita a visualizzare, attesa non abilita modifica | Sostituita la sezione risultati con “La mia squadra” e24,1crediti incoerenti con Pordenone1,5. Ripristinare “Punteggi ultimo GP” con elenco discendente e badge colorati; non introdurre una nuova sezione rosa al suo posto. Stato3: prossimoPortugal20nov, ultimoMalaysia in attesa calcolo secondo scenario richiesto; non Indonesia futura. Countdown5g17h e12g17h non coerenti con le date/ore della sequenza: rimuovere numeri o renderli coerenti. Icone/immagini piloti non sostituiscono i badge punteggio mancanti |

### Checklist aggiornata per quanto verificabile

- Casco come squadra: nessuna violazione vista03–06;04 usa immagine montagna. Classifiche/leghe/profilo ancora da verificare.
- Lineup live: **conforme visivamente** in05C (nessun pulsante Salva o rimozione).
- Lineup2×3: **conforme** in04B e05; valori monetari05 non conformi.
- Home bandiere circolari e dimensione box: **conforme alla direzione** in06; contenuto/stati/date richiedono le correzioni sopra.
- Cinque tab: corrette nelle Home06, improprie nelle viste onboarding04.
- Punteggi discendenti e badge: **mancanti in06**;07/08 ancora da controllare.
- Classifica01: non valutabile fino alla tavola08.

L'esito “conforme” riguarda soltanto il punto indicato, non l'approvazione della tavola o del set. Nessuna rigenerazione richiesta o eseguita da questo agente.

## Aggiornamento mirato — originali 10 e 12

Ispezionate via view_image le versioni raw10.png e12.png. Le revisioni r2 in preparazione delle altre tavole non sono valutate qui.

| Tavola | Confermato / coerente | Problemi funzionali concreti |
|---|---|---|
| 10 Profilo | Immagine squadra Pordenone, non casco; profilo con sagoma utente; voci gestione, regolamento, feedback, informazioni, logout coerenti; modifica nome/immagine/moto e sheet coerenti | Rimuovere tab dalla vista editor10B, come per gli altri editor dedicati. “Utente dal2026” è un campo aggiunto non mostrato dal sorgente Settings esaminato: rimuoverlo. Mario Rossi è soltanto segnaposto, non account osservato. Il chevron sul profilo suggerisce un nuovo dettaglio: il sorgente espone modifica foto, non quel percorso; rendere esplicito “Cambia foto” sull'avatar invece di navigazione generica |
| 12 News | Cinque tab nel feed; feedback come compositore di sistema. Destinatario sliderfantasygame@gmail.com e oggetto Feedback Slider coincidono con SettingsViewController | Rimuovere chip Generale: il feed non è filtrato per lega. Rimuovere categorie Moto2/Moto3 e orari: fetchArticles legge il feed MotoGP e costruisce Article solo con titolo/link/imageURL, senza quei metadati. La seconda schermata appare come reader nativo ricostruito con testo: il comportamento attuale è apertura WebViewer del link esterno. Marcarla esplicitamente come contenitore web esterno illustrativo; non trattare testo/articolo inventato come contenuto reale o reader nuovo |

La foto moto e i titoli giornalistici nella12 sono segnaposto generativi, non evidenza di notizie pubblicate. Il controllo Chiudi può essere proposto nel contenitore per rendere l'uscita comprensibile, ma non costituisce prova di UI sistema esatta. Il compositore email resta illustrativo; non è stato inviato alcun messaggio.

Fonti controllate in sola lettura: SettingsViewController.openEmailForFeedback e cella EditPhoto; TabBarCoordinator.fetchArticles (feed RSS MotoGP, mapping titolo/link/imageURL); NewsViewController.didSelectRowAt (WebViewer presentato).
