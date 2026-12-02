# Ambienti e varianti build — proposta architetturale

Data: 29 ottobre 2026. Stato: proposta, nessuna implementazione o risorsa creata.

## Decisioni del founder riferite dal coordinatore

- Per il tour attuale usare l'account di test fornito nell'app esistente.
- Al momento non esistono ambiente system e due build Xcode separate.
- Flutter dovrà coprire iOS e Android; logo e colori mainBlue/mainPurple rimangono invariati.
- Scadenza confermata: 2 febbraio 2027 (aggiornamento del 30 ottobre 2026 riferito dal coordinatore).

L'autorizzazione al tour dell'account test non equivale a un'autorizzazione generale a modificare dati utenti, configurazioni o infrastruttura di produzione. L'account test appartiene all'ambiente attuale e non costituisce un ambiente isolato.

## Evidenze lette

Frontend main SHA `c7a244614c9a689081f02d0a52923a43abb0de0d`; backend main SHA `2ea1f47b1af0cbc1e7e0f112dd8c508d4c4ce60b`.

- Config locale iOS: progetto Firebase `slider-ce6d7`.
- Backend `Cloud Functions/.firebaserc`: alias default `slider-ce6d7`.
- Backend `Cloud Functions/firebase.json`: Firestore `(default)`, location `eur3`, Functions Python 3.11, configurazione emulatori Auth/Functions/Firestore già presente.
- Backend `functions/infra/firebase.py`: inizializzazione Admin SDK predefinita.
- Backend `functions/infra/firestore.py`: `firestore.client()` senza database nominato; molte query scelgono la stagione tramite anno corrente del server.
- Frontend AppDelegate/FirestoreManager/RidersRepository: Firestore predefinito. FunctionsCaller: callable regione `europe-west1`.

La configurazione emulatori nel repository dimostra predisposizione, non che gli emulatori siano stati avviati, funzionino o isolino tutte le integrazioni. Non è stata eseguita alcuna funzione né script di seed.

## Raccomandazione

Per lo sviluppo della riscrittura consiglio **un progetto Firebase separato per system/staging**, con proprie Auth, Firestore, Storage e Functions, più emulatori locali per test ripetibili. Produzione mantiene il progetto e gli identificatori esistenti.

Firebase raccomanda un progetto separato per ogni ambiente e almeno un ambiente pre-produzione isolato; il suggerimento è coerente con questo progetto, dove database, login, foto, notifiche e callable partecipano allo stesso flusso. Fonte: [Firebase — Overview of environments](https://firebase.google.com/docs/projects/dev-workflows/overview-environments).

| Opzione | Valutazione per Slider |
|---|---|
| Solo account test nel progetto attuale | Adeguato al tour espressamente autorizzato; non adatto a reset dati, test distruttivi o regressioni automatiche estese. |
| Database Firestore nominato system nello stesso progetto | Tecnicamente possibile; richiede routing esplicito client e Admin SDK. Da solo non separa Auth, Storage, Functions e messaggistica. Non è la soluzione preferita qui. |
| Progetto Firebase system separato | Raccomandato per il porting: isolamento complessivo più semplice da verificare, con configurazione e deploy espliciti per ambiente. |
| Emulatori locali | Complemento utile per test e fixture; vanno verificati anche i percorsi verso servizi non emulati prima di usarli. |

La possibilità di più database Firestore per progetto è documentata in [Firebase — Manage databases](https://firebase.google.com/docs/firestore/manage-databases). La valutazione di insufficienza del solo database nominato è un'inferenza architetturale basata sulle integrazioni lette, non una limitazione alla possibilità di creare database nominati.

## Servono due build Xcode?

Servono **varianti identificabili per ambiente**, non due copie indipendenti del progetto o del codice. Proposta per la futura app Flutter: flavor system e production, configurazioni/schemi iOS corrispondenti e varianti Android corrispondenti; system con identificatore distinto, nome visibile di test e configurazione Firebase dedicata, production con identità store esistente su iOS. I nomi definitivi e l'applicationId Android restano da decidere.

iOS e Android system dovrebbero condividere il progetto Firebase system; iOS e Android production quello production. Questo segue le [best practice Firebase sulle varianti](https://firebase.google.com/docs/projects/dev-workflows/general-best-practices).

Per il solo tour Swift attuale non occorre introdurre subito una seconda build. Se servirà confrontare Swift e Flutter su scenari modificabili durante il porting, aggiungere una variante Swift system nello stesso progetto potrà essere utile, dopo aver verificato il costo e la necessità. Due schemi Xcode da soli, entrambi collegati alla stessa configurazione Firebase, non forniscono isolamento.

## Micro-fasi proposte per la futura preparazione tecnica

1. Registrare progetto production esistente e servizi effettivamente usati, senza modificarli.
2. Decidere nomenclatura system, identificatori app e responsabili di accesso/deploy.
3. Creare progetto system e registrare le app iOS/Android solo nella fase autorizzata.
4. Replicare regole, indici e Functions necessarie con destinazione esplicita, senza copiare utenti reali.
5. Preparare account e fixture sintetiche: sei piloti selezionabili, leghe, GP passato/prossimo, classifiche vuote/popolate, cambio stagione, finestre formazione chiuse/aperte.
6. Verificare gestione dell'anno corrente: le fixture devono coprire il passaggio al 2027, senza presumere che basti duplicare dati 2026.
7. Collegare tutte le integrazioni delle varianti allo stesso ambiente; controllare avvio, Auth, letture/scritture Firestore, callable, foto e notifiche.
8. Eseguire test che dimostrino assenza di accessi production dalla variante system e impediscano deploy ambiguo.
9. Review indipendente tramite PR prima di integrare configurazioni, quindi documentare comandi e recupero dagli errori.

Non sono state create build, progetti, database, account o fixture con questa analisi. Il tour attuale resta gestito dal coordinatore secondo la più recente autorizzazione del founder.


## Verifica console Firebase — 2 dicembre 2026

Verifica in sola lettura dopo accesso del founder alla console: https://console.firebase.google.com/project/slider-ce6d7/settings/general/android:dev.sliderbrum.app . Plugin Firebase confermato installato/enabled via gestione plugin; nessun tool Firebase operativo esposto in questa sessione, quindi usata console via browser. Nessuna modifica, download configurazioni, registrazione app, aggiunta/rimozione certificati o accesso a dati utenti. Nessuna credenziale salvata.

Nel progetto Slider, ID slider-ce6d7, sono registrate:

- Android: nickname Slider; package dev.sliderbrum.app; Firebase App ID 1:599545887794:android:35ce8b96730416d6ce502b. Presenti una impronta SHA-1 e una SHA-256; non verificato a quali chiavi/build appartengano.
- Apple iOS: nickname Slider; bundle com.stefanofede.Slider.

La registrazione Android esiste già. Non dimostra lo stato del codice, la corretta integrazione SDK, una build funzionante o una pubblicazione Android. Il prefisso dev del package non dimostra che l’app sia isolata: le due registrazioni sono nello stesso progetto Firebase. La console indica tipo ambiente Non specificato, che è un’etichetta e non una prova dell’isolamento. Prima delle integrazioni verificare configurazione attuale, corrispondenza package/signing e destinazione servizi; nessuna duplicazione di app o rinomina package necessaria soltanto per ricreare ciò che esiste. Non usare il progetto corrente per test mutanti estesi sulla base della sola presenza dell’app Android.

Il founder ribadisce Flutter per entrambe le piattaforme e rimanda la pubblicazione. Si può iniziare il codice UI e le fondazioni con fixture/emulatori dopo mandato di avvio e predisposizione toolchain; non occorrono accessi store per questa fase. Il messaggio «vai» in risposta alla richiesta di ritorno dal login autorizza la ripresa della verifica Firebase, non è trattato come avvio implicito dell’intera riscrittura.
