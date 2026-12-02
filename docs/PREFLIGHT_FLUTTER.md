# Preparazione prima dello sviluppo Flutter

Aggiornato il 1 dicembre 2026. Raccolta di prerequisiti, non autorizzazione a implementare, installare o modificare servizi.

## Materiale già disponibile

Galleria locale, 37 ID / 167 scenari, token, asset originali, fixture, contratti funzionali, tour e mapping Flutter: leggere `design/FINAL_HANDOFF.md` e `docs/design-local/GROUP6_DELIVERY.md`. Il 1 dicembre il founder approva la Home A: moto, tuta e casco seguono il colore persistito della squadra selezionata. Le cinque varianti Home sono disponibili e verificate; per creazione/modifica è approvato lo stile sportivo senza pilota, le cui quattro tinte aggiuntive rimangono da produrre. I raster storici restano evidenze delle revisioni precedenti. Il prompt futuro è `docs/PROMPT_SVILUPPO_FLUTTER.md`. L’approvazione del risultato grafico non sostituisce il mandato di sviluppo.

Non servono nuove tavole Figma o un nuovo tool design a pagamento per partire. Plugin e autenticazioni già usati vanno verificati quando necessari: disponibilità storica non significa accesso attuale confermato.

## Prima di scrivere l’app

1. Ricevere il via libera esplicito allo sviluppo e fissare la versione del design, inclusa la correzione moto. Font nativo e completamento IT/EN sono attività di fondazione/implementazione con confronto visuale, non assunzioni già risolte.
2. Verificare toolchain, compatibilità del Mac e destinazioni. Osservazione locale del 30 novembre, PATH e selezione Xcode ricontrollati il 1 dicembre: `command -v` non trova flutter, dart, adb, firebase o gh nel PATH corrente; trova /usr/bin/java (versione non controllata). `xcode-select -p` restituisce /Library/Developer/CommandLineTools. Non osservati Xcode.app/Android Studio in /Applications né SDK nel percorso Android standard. Questo non prova assenza su altri volumi o directory. Nessuna installazione, cambio selezione, accettazione licenza o build eseguita. Prima cercare le installazioni esistenti pertinenti, poi predisporre Flutter SDK, Xcode completo e Android SDK/emulatore e verificare con flutter doctor e build effettive.
3. Verificare repository frontend/backend, permessi per branch/PR e corrispondenza fra SHA analizzati e release distribuita. Checkout Swift preservato, compresi file locali non tracciati. Il precedente branch Flutter è solo un candidato al riuso dopo audit; nessuna cancellazione.
4. Decidere con il founder l’isolamento: emulatori locali per fixture e test ripetibili; progetto Firebase system distinto per integrazioni realistiche quando autorizzato. Il solo account test non isola Auth, Firestore, Storage e Functions. Definire flavor/identificatori e guard che impediscano connessioni accidentali a produzione. Proposta esistente: `docs/context/ENVIRONMENTS.md`; non creare risorse o presumere costi nulli.

## Prima delle integrazioni e dei test su dispositivi

- Verificare accessi Firebase/Google Cloud necessari e configurazioni iOS/Android per l’ambiente autorizzato; controllare Auth, callable/regione, Storage, notifiche, regole, indici e passaggio stagione 2026→2027. Account e dati di test sintetici. Nessuna esportazione di utenti produzione.
- Conservare bundle ID iOS e identità dell’app esistente per l’aggiornamento. Concordare applicationId Android prima di registrazione/configurazione. Verificare capacità Apple Sign In, identificatori e ritorni Android; non aggiungere Google Sign In soltanto perché compare nel vecchio tentativo Flutter.
- Provare dispositivi/simulatori iOS e Android: accessibilità, tastiera, login, stato condiviso onboarding, rete e notifiche. La preview non certifica questi comportamenti.
- Usare sessioni/account del founder quando servono. Non richiedere password, chiavi private o file di signing in chat né salvarli nel repository.

## Prima di beta e pubblicazione

Verificare appartenenza Apple Developer/App Store Connect, app esistente e ruoli; disponibilità account Google Play Console e relativi adempimenti, chiavi/signing, privacy/data safety e materiale store. Non necessari per costruire subito UI e test locali; necessari in tempo per distribuzione. Eventuali costi/contratti degli account store sono distinti dai tool design e da Codex Plus; stato degli account e costi non verificati qui. Nessuna pubblicazione senza autorizzazione specifica. Termine: 2 febbraio 2027.

## Agenti, skill e file

Riutilizzare UX/UI, architect funzionale e reviewer indipendente. La skill locale `skills/slider-design-handoff/SKILL.md` governa i confronti visuali. Le skill Firebase disponibili si applicano alle operazioni specifiche quando autorizzate; non installarle o attivarle tutte preventivamente. Non serve creare un’altra skill prima di avere un’esigenza concreta. Un futuro AGENTS.md nel checkout Flutter potrà fissare comandi verificati, struttura, review, ambienti e confini, dopo l’audit della toolchain: evitare comandi o convenzioni inventati oggi. Aggiornare i documenti esistenti invece di duplicare regole.

## Fonti ufficiali consultate il 30 novembre 2026

- [Flutter — installazione e piattaforme](https://docs.flutter.dev/install).
- [Flutter — preparazione Android](https://docs.flutter.dev/platform-integration/android/setup).
- [Firebase — ambienti separati](https://firebase.google.com/docs/projects/dev-workflows/overview-environments). Firebase raccomanda un progetto distinto per ambiente; l’adozione per Slider è una proposta da autorizzare, non una risorsa già creata.


## Verifica strumenti della sessione — 1 dicembre

Il connettore GitHub espone strumenti di lettura e gestione branch/PR; i permessi effettivi sui repository vanno provati quando si avvia la preparazione. Nessuno strumento operativo Firebase è esposto nell’inventario di questa sessione: le skill Firebase disponibili non equivalgono a una connessione operativa autenticata. CLI ufficiale o console possono essere usate dopo configurazione/accesso autorizzati; non è obbligatorio installare un nuovo plugin o comprare servizi. Drive e documenti locali già forniscono gli asset principali.

Per avviare le fondazioni bastano approvazione del design finale e mandato esplicito, toolchain verificata e lavoro Git isolato. Le prime UI/repository con fixture possono essere costruiti localmente senza attendere accessi store o un progetto system remoto. Prima delle integrazioni mutanti serve invece isolamento funzionante e autorizzazione alla sua configurazione. Il founder dovrà confermare o delegare la scelta del progetto system e dell’applicationId Android; le credenziali non vanno chieste in chat. Disponibilità Play Console, dispositivi Android reali e ruoli Apple si possono raccogliere in parallelo alla fase iniziale.

Nessun nuovo documento necessario per accumulare contesto. Nella preparazione autorizzata creare AGENTS.md nel checkout effettivo con comandi realmente verificati, versioni toolchain, confini di scrittura/ambienti, responsabilità di review e riferimento al design. Conservare errori.md, matrice di parità e decisioni esistenti come registri autorevoli. I dettagli architetturali da scegliere non sono richieste di prodotto da scaricare sul founder: proporli con evidenze e far revisionare dagli architect.


## Verifica console Firebase — 2 dicembre 2026

Verifica in sola lettura dopo accesso del founder alla console: https://console.firebase.google.com/project/slider-ce6d7/settings/general/android:dev.sliderbrum.app . Plugin Firebase confermato installato/enabled via gestione plugin; nessun tool Firebase operativo esposto in questa sessione, quindi usata console via browser. Nessuna modifica, download configurazioni, registrazione app, aggiunta/rimozione certificati o accesso a dati utenti. Nessuna credenziale salvata.

Nel progetto Slider, ID slider-ce6d7, sono registrate:

- Android: nickname Slider; package dev.sliderbrum.app; Firebase App ID 1:599545887794:android:35ce8b96730416d6ce502b. Presenti una impronta SHA-1 e una SHA-256; non verificato a quali chiavi/build appartengano.
- Apple iOS: nickname Slider; bundle com.stefanofede.Slider.

La registrazione Android esiste già. Non dimostra lo stato del codice, la corretta integrazione SDK, una build funzionante o una pubblicazione Android. Il prefisso dev del package non dimostra che l’app sia isolata: le due registrazioni sono nello stesso progetto Firebase. La console indica tipo ambiente Non specificato, che è un’etichetta e non una prova dell’isolamento. Prima delle integrazioni verificare configurazione attuale, corrispondenza package/signing e destinazione servizi; nessuna duplicazione di app o rinomina package necessaria soltanto per ricreare ciò che esiste. Non usare il progetto corrente per test mutanti estesi sulla base della sola presenza dell’app Android.

Il founder ribadisce Flutter per entrambe le piattaforme e rimanda la pubblicazione. Si può iniziare il codice UI e le fondazioni con fixture/emulatori dopo mandato di avvio e predisposizione toolchain; non occorrono accessi store per questa fase. Il messaggio «vai» in risposta alla richiesta di ritorno dal login autorizza la ripresa della verifica Firebase, non è trattato come avvio implicito dell’intera riscrittura.
