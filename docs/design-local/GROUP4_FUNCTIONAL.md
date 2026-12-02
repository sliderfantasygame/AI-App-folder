# Gruppo4 — avvio, accesso, leghe e creazione squadra

19 novembre2026. Gruppo3 approvato; autorizzato solo gruppo4 ID01–09, riuso10–11 del gruppo2. Skill locale slider-design-handoff applicata e registro errori consultato. ArchitectA autore fixture/contratto, UX autore UI. Nessuna autenticazione, email, clipboard, upload, permesso di sistema o mutazione remota reale. Nessuna credenziale del founder nei file.

`design/group4/fixtures.json` contiene47scenari, fields come valori di bozza, labels e validators separati. R=tour C=codice P=proposta/demo. Testi di errori non citati come originali sono P. Gli input restano vuoti eccetto nome squadra demo; il browser non deve salvare password né fare log dei campi. Nessun consenso o provider aggiuntivo.

## Regole esatte

| Modulo | Validazione e limiti |
|---|---|
|Login|Email/password inoltrati senza validazione locale nel button handler. Non imporre la policy nuova password all'accesso. Errori Auth distinti nel coordinatore, nessun vero tentativo nella preview.|
|Signup|Quattro campi Nome,Cognome,Email,Password. Il tap valida **solo password**:6–20caratteri, almeno cifra decimalDigits e un carattere dal set esplicito. Nessun requisito di lettera/maiuscola; nessuna validazione locale nome/cognome/email nel metodo letto. Email viene validata da Firebase. Nuovi blocchi campo obbligatorio sarebbero P.|
|Recupero|Una email, invio Firebase nel prodotto. Successo confermato → alert «Email inviata», «Controlla anche in spam» e dismissione. Errore non va presentato come email inviata.|
|Nuova lega|Nome6–20, set speciale vietato, rangeUnicode emoji specifici e sottostringhe vietate case-insensitive; poi password6–20+numero, **nessun obbligo speciale**. Copia valori correnti disponibile prima di Crea.|
|Adesione lega|Nome/password inoltrati dal client senza applicare la policy di creazione. Errori/attesa distinti. CTA Generale dipende dal contesto.|
|Nome squadra|Stesso validator nome lega, con copy squadra. Nome soltanto validato al Procedi; foto e moto non diventano nuovi campi obbligatori.|

Fonte Swift sotto `/Users/stefano/Desktop/Slider-app/Slider`: Extensions+.swift:35–119, SignUpViewController:146–151, LoginViewController:175–180, NewChampionshipViewController:160+, ExistingChampionshipViewController:163–188, CreateTeamFirstStepViewController:172–184. Set di caratteri, intervalli e sottostringhe nel JSON derivano dal codice, non da un nuovo regolamento. Il conteggio Swift usa String.count (grapheme), non automaticamente JS.length: annotare eventuali differenze del renderer per Unicode. Il filtro per sottostringhe esistente può produrre falsi positivi e comprende parole problematiche; conservarne l'evidenza, non presentarlo come policy approvata per sempre.

## Avvio e aggiornamento

SceneDelegate installa splash, verifica versione, poi sceglie login/sessione persistente/caricamento Home. AppVersionManager confronta versioni con opzione numeric. Versione inferiore → alert obbligatorio, apertura App Store, completionfalse impedisce proseguimento. Errore completato nel recupero della versione → completiontrue, **non aggiornamento bloccante**. Stato bootstrapError della galleria è proposta di recupero per caricamento, non reinterpretazione di quel catch. Progressi0/10 sono illustrativi riferiti alle fasi sorgente, non percentuali di rete misurate. Fonti dettagliate `docs/context/STARTUP_ANALYSIS.md`.

## Email e Apple

Signup riuscito invia verifica; successo mostra alert e torna al login. Login password riuscito ricarica user e controlla isEmailVerified prima del routing. Se non verificata, alert; non c'è in quel metodo un bottone reinvio o apertura automatica della casella. Il sorgente del ramo unverified omette localized sulle chiavi: la preview usa traduzione leggibile come correzione di presentazione dichiarata, non copia il difetto.

Apple usa ASAuthorizationAppleIDButton e richiesta scopes email/fullName, poi token al coordinatore. La superficie sistema è soltanto rappresentazioneP: niente passwordApple, schermata provider proprietaria o simulazione di successo reale. Il cell delegate letto non implementa didCompleteWithError/cancel; rappresentare annullamento→login è proposta, non comportamento runtime verificato. Il ramo Apple va a onUserLoggedIn senza il checkEmailVerified del ramo password. Token/nonce e sicurezza del futuro flusso richiedono audit separato, non vengono risolti dal design.

Fonti: LoginCoordinator:52–99,112–145,150–245; AppleButtonTableViewCell:44–85. Dopo loadData: successo→Home; leagueNotFound→onboarding; leaguesWithoutTeam→creazione squadra; altri errori→alert. Non dedurre «utente nuovo» dal solo login riuscito.

## Leghe: contesti non intercambiabili

ChooseChampionship espone Generale/nuova/esistente. Tooltip stagione iniziata condizionato dal flag isSeasonStarted: il testo originale è salvato nella fixture e parla del punteggio minimo nella Generale, non di un blocco composizioneGP.

New/ExistingChampionship sono moduli condivisi fra onboarding e Leghe; delegate e ritorno dipendono da teamsViewController. **Nell'adesione esistente**, CTA Generale esce subito se teamsViewController manca: onboarding no-op nel sorgente; da Leghe chiama joinGenerale. La preview può renderla disabilitata/informativa come P esplicita, non fingere una navigazione funzionante. Questa anomalia NON impedisce il diverso pulsante Generale della pagina ChooseChampionship. Non salvare credenziali della legaGenerale o token nei file di design.

La copia nella creazione lega rappresenta nome/password correnti prima di creare; feedback locale non prova creazione riuscita. Entry gruppo3 deve preservare context=leagues; il percorso onboarding mantiene context=onboarding. Non implementare ancora gestione/amministrazione gruppo5.

## Squadra, moto e foto

Creazione primo step: nome, immagine squadra, carosello cinque moto originali rosso/blu/verde/arancio/giallo; defaultrosso. Non sostituire il carosello con sheet «colore» della modifica stile futura. MotoImageTableViewCell:68–84 elenca gli asset. Copie asset native a cura UX; nessuna bandiera o casco come immagine squadra. Procedi raggiunge formazione vuota del gruppo2, non crea già la squadra persistente.

EditPhotoTableViewCell usa PhotoLibrary, non camera: notDetermined richiede autorizzazione readWrite; authorized/limited aprono picker; denied/restricted mostrano alert. Callback notDetermined+limited ha guard per evitare doppia presentazione; conservarne la nota tecnica senza promuovere un nuovo flusso. Limite immagine: JPEG qualità1, fallbackPNG, dimensione **maggiore** di5×1024×1024byte rifiutata (Extensions+.swift:189–200). Non equivale sempre al peso del file originale. Testo denied sorgente dice erroneamente fotocamera: copy libreria della preview è correzioneP coerente con l'API. Annullamento conserva immagine precedente; nessun permesso reale richiesto.

Campo contest esiste nel componente, ma SetGameCoordinator:144 e TabBarCoordinator:152 passano entrambi showContestTextField=false. Non mostrarlo nel flusso normale e non pubblicare codice promozionale. Budget120/125 è decisione condizionale a valle, non regola universale introdotta dal design.

## Copertura e verifica pendente

47scenari comprendono focus/tastiera illustrativi, errori, attesa, conferme invio esplicitamente simulate, annullamentoApple/foto, denied e file troppo grande, moduli lega nei due contesti. La simulazione tastiera non certifica IME nativa o safe area. Devono seguire lettura renderer, screenshot e prove click/validazione/cambio moto/ritorno contesto; nessuna review UI o approvazione estetica anticipata. Nessuna appFlutter avviata.
