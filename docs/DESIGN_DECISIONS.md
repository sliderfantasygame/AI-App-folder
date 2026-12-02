# Decisioni di design e inventario immagini — Slider

Aggiornato il 31 ottobre 2026. Documento operativo per preparare immagini di tutte le schermate prima di Figma. Consultato errori.md; nessuna immagine generata da questo agente. Non equivale ad approvazione finale delle tavole o ad autorizzazione allo sviluppo.

## Precedenza delle decisioni

1. Feedback esplicito più recente del founder, qui registrato il 31 ottobre.
2. Preferenze precedenti ancora compatibili.
3. Funzioni attuali verificate nel tour e inventario del codice, con livelli di evidenza distinti.
4. Materiali Drive e ricerca competitor come riferimenti; non prevalgono sulle scelte del founder o introducono nuove funzioni.

“Apprezzato” o “preferito” indica una direzione per la prossima revisione, non approvazione dell'intero prodotto. Road 2027 rimane successiva ai macro-task concordati. Le istruzioni seguenti prevalgono sulle immagini precedenti quando divergono.

## Cronologia consolidata

| Data / passaggio | Decisione | Conseguenza |
|---|---|---|
| Avvio progetto, 29 ottobre | Parità delle funzioni attuali, redesign prima del porting; main protetto | Nessuna feature nuova derivata dalla roadmap o dai competitor |
| Brief iniziale e conferme successive | Logo e mainBlue/mainPurple invariati | Usare asset e valori originali, non approssimazioni campionate dalle immagini |
| Scelta iniziale fra concept | Base 01 chiara/editoriale, caschi 02 senza volti, box circuito 02 adattati chiaro | Direzione comune a tutte le schermate |
| Ricerca prima delle revisioni | Ispirazione ampia da Leghe Fantacalcio, FantaLab e Apple HIG | Principi di leggibilità, gerarchia e navigazione, nessuna copia letterale |
| Feedback 31 ottobre — Home | Base 01 compatta; box circuito più piccolo di V2A; bandiera rotonda come 02 | Ridurre altezza e peso del box; mantenere informazioni operative accessibili |
| Feedback 31 ottobre — lineup | V2B apprezzata | Conservare disposizione 2 colonne × 3 righe, due piloti per categoria, identità con casco |
| Feedback 31 ottobre — pilota | Dettaglio V2C apprezzato | Usarlo come riferimento del dettaglio e adattarne gli stati |
| Feedback 31 ottobre — semantica immagini | Casco solo per pilota; squadra sempre immagine squadra | Mai casco per squadra in classifica, leghe o profilo; nessun volto per pilota |
| Feedback 31 ottobre — classifica | Preferita 01 | Non continuare automaticamente la variante V2 se divergente |
| Feedback 31 ottobre — punti piloti | Ordinamento punteggi discendente; mantenere badge colorati Drive | Non confondere con ordine della lineup, che resta per categoria; verificare badge originali prima di riprodurli |
| Feedback 31 ottobre — processo | Tutte le schermate prima in immagini, Figma soltanto dopo approvazione futura | Nessun passaggio a Figma basato sull'approvazione di una sola tavola |

Riferimenti iniziali: [concept 01](../output/design-concepts/01-paddock-editoriale.png), [concept 02](../output/design-concepts/02-garage-notturno.png), [ricerca UX](context/UX_RESEARCH.md). V2A/V2B/V2C sono identificatori del feedback ricevuto: non inventare percorsi locali se i file non sono ancora indicizzati.

## Regole comuni del set

- Cinque tab confermate: Home, Classifiche, Leghe, News, Impostazioni; le azioni non diventano tab.
- Pilota = casco originale senza volto + nome/numero; squadra = immagine della squadra + nome. Profilo utente mantiene la propria identità, senza casco segnaposto.
- Home compatta: contesto lega/squadra, GP, stato temporale, azione; box circuito secondario, bandiera circolare. Non inventare meteo, lunghezza, giri o altri dati.
- Rosa 2 × 3: MotoGP, Moto2, Moto3. I punteggi pilota nelle liste risultati sono invece discendenti; non riordinare le categorie della formazione per punteggio.
- Badge colorati dei punteggi: conservarne significato e associazioni del materiale Drive. Questo documento non assegna colori numerici non verificati.
- Dati dimostrativi dichiarati come tali; non trasformare i valori del tour in invarianti. Nessuna credenziale nelle immagini.
- Componenti di sistema e pagine esterne si rappresentano per contesto e continuità del percorso; non si ridisegna il contenuto dell'editore né si fabbricano consensi.
- Ricerca/filtri nuovi, capitano, booster, premium, trofei e altre feature roadmap non sono confermati per queste tavole.

## Fonti e livelli di evidenza

**R** = raggiunto nel tour; prova della vista, non di tutte le operazioni. **C** = riscontrato nel codice, non verificato runtime. **P** = proposta di presentazione/stato da validare. Lo stato R non certifica identità con il binario App Store.

Fonte locale esaminata in sola lettura: checkout /Users/stefano/Desktop/Slider-app, baseline c7a244614c9a689081f02d0a52923a43abb0de0d. Routing in LoginCoordinator, SetGameCoordinator, TabBarCoordinator; controller e viste dedicati sotto Slider/Sources. [Baseline](context/BASELINE_SWIFT.md), [tour conclusivo](TOUR.md), [matrice](MATRICE_PARITA.md), [Drive](context/DRIVE.md). Le sezioni “Chiusura del giro” prevalgono sulle tabelle iniziali del tour.

## Piano di impaginazione: 10 famiglie da 3 schermate principali

Le 30 viste principali sono una griglia organizzativa, non un limite di copertura. Le varianti obbligatorie sotto devono avere immagini aggiuntive leggibili: non comprimere dieci stati in un telefono né ometterli per mantenere il numero 10.

| Tavola | Schermata A | Schermata B | Schermata C | Fonti / limiti |
|---|---|---|---|---|
| 01 Accesso | Login R | Registrazione C | Recupero password R | LoginCoordinator; Login/SignUp/ForgottenPasswordViewController. Screenshot 30 mostra ancora login, non signup; recupero senza invio |
| 02 Entrare nel gioco | Scelta Generale/nuova/esistente C | Crea lega R | Entra in lega R | SetGameCoordinator, Choose/New/ExistingChampionshipViewController. Moduli osservati, creazione/adesione non inviate |
| 03 Creare la scuderia | Nome, immagine e moto R | Rosa vuota 2×3 R | Selettore piloti C | CreateTeamFirst/SecondStepViewController, RidersModalViewController. Picker usato nella selezione ma nessuna sua schermata archiviata nel set tour; struttura precisa da codice |
| 04 Home e formazione | Home compatta prima GP R | Modifica lineup V2B R | Lineup sola lettura R | HomeViewController, TabBarCoordinator, CreateTeamSecondStepViewController. Salvataggio cambi non esercitato |
| 05 Pilota | Dettaglio punti GP V2C R | Statistiche stagione R | Statistiche sole da selettore C | RiderGpResultDetailViewController, riderStatsTapped; stagione selezionabile nel codice e menu osservato |
| 06 Classifiche | Classifica lega stile01 R | Risultati ultimo GP R | Punti piloti squadra C | NewStandingsViewController, TeamRidersResultViewController. Risultati GP osservati vuoti; vista popolata resta C; punti piloti discendenti/badge Drive |
| 07 Leghe e squadre | Elenco squadre lega R | Dettaglio rosa squadra popolata C | Elenco mie squadre C | TeamsViewController, RidersModalViewController .fromTeamsVC, TeamsListVC. Due dettagli nel tour hanno mostrato alert senza piloti |
| 08 Contenuti | News R | Articolo esterno R | Regolamento R | NewsViewController e contenitore web; nessun consenso esterno accettato |
| 09 Profilo e gestione | Impostazioni/profilo R | Modifica squadra R | Gestione leghe R | SettingsViewController, EditTeamInfoViewController, UserLeaguesListVC. Nessuna modifica salvata o eliminazione effettuata |
| 10 Informazioni | Menu informazioni R | Crediti risorse R | Privacy R | InformationsViewController, CreditsView, contenitore web. Termini sono variante separata obbligatoria sotto |

## Varianti e superfici aggiuntive obbligatorie

Ogni riga richiede rappresentazione visiva prima della revisione finale del set; riutilizzare componenti non significa omettere la schermata.

| ID | Immagine/stato aggiuntivo | Evidenza e collegamento |
|---|---|---|
| V01 | Splash con logo originale e caricamento avvio | R screenshot01; avviso aggiornamento minimo C da AppVersionManager |
| V02 | Verifica email inviata / email non confermata | C LoginCoordinator: alert, non un nuovo onboarding inventato |
| V03 | Esito recupero, errori accesso e invio, attesa | C LoginCoordinator; solo modulo recupero R |
| V04 | Percorso Apple e annullamento/errore | C; mostrare contesto e superficie di sistema, nessuna prova runtime |
| V05 | Rosa creata con sei selezionati e residuo | R screenshot05; variante creazione distinta da modifica |
| V06 | Selettore piloti per categoria e accesso info; selezione/sostituzione | C RidersModalViewController e routing; non aggiungere ricerca/filtri senza evidenza |
| V07 | Home GP in corso e azione sola lettura | R screenshot15; box compatto e bandiera tonda |
| V08 | Home risultati piloti con punteggi discendenti/badge | R screenshot17 per contenuto; nuovo ordine/aspetto è decisione founder |
| V09 | Selettore lega e cambio contesto | C routing/picker; selettore visibile R, cambio non esercitato |
| V10 | Selettore stagione, dati assenti/errore stagione | Menu R screenshot20; selezione2025 non eseguita, errore/fallback C |
| V11 | Punti GP: bonus/malus e prosecuzione statistiche | R screenshot18–19; dettagli estesi da controller, non dati inventati |
| V12 | Classifica vuota, risultati GP vuoti, team senza piloti | Risultati vuoti e alert R; cause non diagnosticate; classifica vuota C |
| V13 | Gestione lega non Generale e lista squadre contestuale | C leagueTapped / TeamsListVC; nel tour solo Generale grigia |
| V14 | Sheet colore moto | C EditMotoColorPageSheetVC; non confondere col modulo squadra R |
| V15 | Scelta immagine utente/squadra, permessi e annullamento | C punti di upload/controlli; azioni non esercitate; usare picker di sistema |
| V16 | Termini e condizioni | R screenshot27, immagine propria con titolo e contenuto pertinente |
| V17 | Feedback via compositore email e indisponibilità servizio | C SettingsViewController.openEmailForFeedback; voce R, nessun invio |
| V18 | Logout e conferme eliminazione account/lega/squadra | Logout R; eliminazioni C, mai eseguite nel tour; azioni distinte con oggetto esplicito |
| V19 | Caricamento, errore di rete, salvataggio fallito, validazioni | C dove presente nei controller; rappresentazione uniforme P da verificare; non trasformare fallimento in successo |
| V20 | Nomi lunghi, testo ingrandito, campi con tastiera, IT/EN | Verifiche di composizione P; localizzazioni presenti C; non risultano collaudate |

Per le varianti di stato si possono usare tavole supplementari a tre telefoni con lo stesso ID famiglia (es. 04-b, 06-b). Il set completo supererà quindi dieci immagini: la richiesta “tutte le schermate” ha precedenza sul numero suggerito di tavole.

## Superfici condizionali da non promuovere a produzione

### Precisazioni del routing dalla review indipendente

La [review copertura schermate](context/SCREEN_COVERAGE_REVIEW.md) dettaglia 36 ID più varianti e integra questo raggruppamento. Registrazione: nome, cognome, email e password. La classifica classic non apre il dettaglio punti al tap; il percorso lastGp lo apre: non disegnare un'interazione universale sulle due classifiche. “Le mie squadre” apre l'editor, mentre il tap nella lista squadre amministrate non ha lo stesso comportamento. Lo stato grigio della Generale osservato nel tour va correlato alle autorizzazioni adminUserId, non a una regola dedotta dal nome della lega. Feedback usa un compositore email di sistema, non un nuovo modulo applicativo.

Winner: il founder conferma il 31 ottobre che deve restare ed essere ridisegnata, superando la nota storica di Road 2027. Inclusa nella tavola17; esiste nel sorgente ma non è stata attivata nel tour. Il percorso richiede isSeasonEnded e isWinnerTeam veri con punteggio utente disponibile; chiusura tramite X, immagine propria della squadra, podio/coriandoli e badge dorato. Nessun nuovo pulsante premio/condivisione. Non aggiungere pannelli admin perché menzionati in roadmap.

Budget 120/125, finestra modifiche e limite cambi vanno parametrizzati secondo le evidenze prodotto/backend aggiornate; non dedurli dalle sole immagini. Consultare [analisi date](context/LINEUP_DATES_SWIFT.md) e [review backend](context/LINEUP_BACKEND_REVIEW.md).

## Criterio di completamento prima di Figma

Per ciascuna vista principale e variante: ID, immagine, fonte, evidenza R/C/P, dati usati, esito revisione e stato approvazione founder. La revisione verifica soprattutto caschi solo sui piloti, immagini squadre corrette, cinque tab, rosa2×3, Home compatta, box piccolo/bandiera rotonda, classifica01 e badge/ordine punti.

Una tavola mancante o una superficie C senza fonte non può essere nascosta dietro “tutte completate”. Consegna delle immagini → feedback del founder → correzioni → approvazione esplicita dell'insieme → Figma. Questo documento non anticipa quell'approvazione.



## Gruppo 2 — chiusura tecnica18novembre2026

27scenari locali revisionati A/B. Bozza interattiva in memoria ricalcola saldo e differenze dalla baseline; nessuna scrittura. StatsDemo interamente sintetico separato dalle metriche osservate e dalle serie storiche null. WinterProcedi è proposta di presentazione esplicita. Consegna docs/design-local/GROUP2_DELIVERY.md; approvazione estetica pendente, nessun Flutter.


18novembre2026, feedback founder: tutte le tavoleG2 apprezzate, unica richiesta di revisione risultati in gara. R4 sostituisce barre con linea; marker oro1°, argento2°, bronzo3°, rosso n.d., blu altre posizioni, confermati esplicitamente. Specifica aggiornata in design/group2/HANDOFF.md e screenshot results-line-r4-430.png. Nessun Flutter.


18 novembre2026: il founder approva esplicitamente anche la revisioneR4 («perfetto!») e autorizza il gruppo3. Gruppo2 approvato esteticamente; questa approvazione non avvia Flutter.


19 novembre2026. Gruppo3 R2 preserva classificaeditoriale01, squadreimmagine e piloti con casco. Classicinerte; lastGp propria card/righenavigabili secondo guardlatecomer. Otherroster quotazioniDESCreadonly, puntiGP da lastRidersIDsDESC. Winner governato da4condizioni con solaX; monogrammi/errore distinto sonoP. Consegna docs/design-local/GROUP3_DELIVERY.md; approvazione founder pendente.


19 novembre2026: il founder approva il gruppo3 («ottimo, mi piace molto») e autorizza soltanto il gruppo4. Nessun avvio Flutter.


23 novembre2026: Gruppo4 R4 preserva quattro campi signup e policy specifiche; correzioni Unicode/context/bootstrap/Applecancel/recovery documentate. IngressiLeghe e formazione collegati solo per contesto, senza persistenza di bozza fra pagine. Appletesto-only resta prototipo, futuro componente ufficiale nativo; nessuna licenza artwork accettata. Tavole soggette a giudizio founder, nessun Flutter.


23 novembre2026: il founder approva il risultato del gruppo4 («ok va bene come risultato») e autorizza soltanto il gruppo5. I limiti dichiarati restano registrati; nessun Flutter.


25 novembre2026: Gruppo5: ruoli da adminUserId, liste mie/amministrate distinte; legali snapshot reali e27crediti originali preservati. Correzioni R3 e limiti in GROUP5_DELIVERY. Nessuna mutazione reale o Flutter.


28 novembre2026: founder approva gruppo5 e autorizza solo consolidamentoG6. Nessun Flutter; approvazione finale del pacchetto ancora richiesta.


## Consolidamento28novembre2026

G5 approvato. G6 aggiunge galleria37ID/167stati e modalità opt-in IT/ENparziale/nomilunghi, routing contestuale risultati corretti e ritorni, wrapping chiplega e Homefluida. Baseline immutabile preservata. QA167+148,37JPEGstress e reviewB finale senza blockerlocali. Font/Apple/EN/bozza/globalcontext e test nativi restano espliciti. Pacchetto GROUP6_DELIVERY da approvare; nessun Flutter avviato.


## Correzione Home — 30 novembre 2026

Il founder richiede che la Home mostri la moto scelta per la squadra, coerente con creazione e modifica stile. La grafica degli asset nativi schematici, provata nella revisione del 30 novembre, non è approvata: il founder ha interrotto il controllo e richiesto un’alternativa. Non trattare quella revisione né i relativi screenshot come nuova baseline estetica. La logica è confermata, la nuova famiglia grafica è in proposta.

Fonte Swift verificata da architect A: GetUserTeamsUseCase legge teamMotoImagePath; LoadHomeUseCase carica teamMotoImagePath e produce teamMotoImage; HomeViewController/HeaderHomeTableViewCell la mostrano. Il fallback Home è UIImage vuota, distinto dal fallback rosso dell’editor. La fixture locale team.moto è un identificatore di presentazione, non un nuovo campo Firestore. Valori colore esistenti: moto-red/blue/green/orange/yellow; mantenere compatibilità con path e identificatori esistenti usando un resolver asset condiviso, senza migrazioni silenziose.

La proposta alternativa separata usa una moto sportiva dettagliata senza pilota. Il master blu generato è in assets/design-proposals/moto-sport-v1/moto-blue.png, non sostituisce gli originali e non è ancora approvato. La board design/proposals/moto-sport-v1.html mostrerà lo stesso asset in Home, creazione e modifica squadra. Si valuta prima questo stile; le altre quattro tinte coerenti saranno prodotte dopo approvazione. La preview non trasferisce né salva una scelta di squadra reale. SVG neutro della precedente prova è proposta UX, non comportamento Swift certificato. Gli hash G6 del 28 novembre restano un’istantanea storica precedente a queste revisioni.


Proposta sportiva V1 pronta per giudizio: board locale e tre viste reali opt-in `art=sport-v1&moto=moto-blue`. Master identico, invii e cambi colore disabilitati solo nella proposta. QA tre viste senza immagini rotte/overflow, Home320 testo grande/nomi lunghi con21px tra titolo e box moto; catture in `design/proposals/screenshots`. Primo posizionamento sovrapponeva coda e titolo: corretto solo box asset opt-in220×112 (200×112 su320), senza cambiare hero o layout base. Review indipendente in `docs/design/HOME_MOTO_PROPOSAL_REVIEW.md`. Queste misure non costituiscono approvazione estetica né implementazione della continuità di stato.


## Moto approvata e Home nel garage — 30 novembre 2026

Il founder approva la direzione della moto sportiva («ok va bene») e chiede il garage al posto della pista nella Home. Approvazione riferita al master blu mostrato nei tre contesti, non a tinte non ancora prodotte né all’avvio Flutter. Nuovo sfondo separato `assets/design-proposals/moto-sport-v1/home-garage-v1.png`, generato senza moto/persone/marchi; la moto resta asset sovrapposto della squadra. Nella proposta si sostituisce soltanto l’immagine decorativa della hero, con sfumatura superiore per mantenere leggibile il titolo. Box moto, layout e logica colori invariati. Garage illustrativo comune, non nuova selezione o campo Firestore.


## Home riaperta: confronto di tre direzioni — 30 novembre 2026

Il founder rifiuta il risultato della Home con garage fotografico. Conferma invece il nuovo stile della moto per creazione/modifica squadra. Chiede di valutare il ritorno alla prima Home, coordinando colore di moto e pilota alla scelta utente, oppure altri garage/idee. Nessuna approvazione della Home garage va dedotta dall’approvazione precedente della sola moto.

Confronto separato `design/proposals/home-directions-v2.html`: A illustrazione dinamica originale con moto, tuta e casco coordinati; blu editato dalla rossa originale (posa/prospettiva preservate), B box illustrato tenue con moto sportiva, C studio essenziale con moto sportiva. Stesso layout e dati Home, asset distinti e controlli di review esterni. A e B sono nuove proposte; C sfondo realizzato in CSS. Identificatori squadra/colore invariati; il pilota illustrativo della hero non è un pilota della rosa né una nuova personalizzazione da salvare. Per l’implementazione futura un solo colore squadra governa le rappresentazioni nei tre contesti. Le cinque tinte complete si preparano sulla direzione selezionata; la board è dimostrativa, non persistenza della scelta G4. Nessun Flutter.


## Approvazione Home A — 1 dicembre 2026

Il founder sceglie esplicitamente la proposta A, con il vincolo che segua il colore scelto nella creazione squadra. Il default Home locale torna quindi alla scena dinamica su pista; moto, tuta e casco condividono la tinta squadra. Mapping esplicito: moto-red→rider-red.png, moto-blue→rider-blue.png, moto-green→rider-green.png, moto-orange→rider-orange.png, moto-yellow→rider-yellow.png, cartella assets/design-proposals/home-directions-v2. Non usare filtri globali che ricolorino bianco/nero, pelle, metalli o UI. Colore assente/non valido: fallback neutro distinto, nessuna scelta rossa implicita.

La Home Flutter dovrà leggere la squadra attualmente selezionata e il valore persistito teamMotoImagePath (oppure il corrispondente modello normalizzato), non il colore dell’ultima schermata aperta o una costante. Creazione salva la scelta esistente; una successiva modifica stile confermata aggiorna la stessa scelta; al riavvio/cambio lega-squadra la Home rilegge quella squadra. Moto sportiva senza pilota in creazione/modifica, illustrazione dinamica in Home: rappresentazioni diverse dello stesso colore, senza nuove preferenze per pilota o casco e senza nuovi campi backend.

Nelle tavole team.moto è solo un viewmodel demo, query moto è un override di review esterno; non dimostrano persistenza G4→Home né lettura Firebase. Le altre quattro tinte della moto sportiva senza pilota restano un’attività asset distinta: non sostituirle con quelle dinamiche dentro l’editor. La scelta A non avvia Flutter. Baseline storica docs/figma immutata; nuova approvazione prevale per la hero Home. Le alternative B/C e il garage fotografico rimangono archiviati, non requisiti finali.


Chiusura asset Home A: predisposte tutte cinque le tinte della hero; browser verifica cinque iframe più fallback neutro senza immagini rotte o overflow. Screenshot e JSON in design/proposals/screenshots/home-approved-a-*. Un campione320 con testo grande (verde) controllato visivamente. Le nuove tinte sono derivate dal master originale conservando posa e parti neutre; non costituiscono nuove scelte colore o brand.
