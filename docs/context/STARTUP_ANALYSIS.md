# Splash persistente — analisi statica del 30 ottobre 2026

Richiesta: capire quali passaggi possano trattenere lo splash senza modificare codice. Checkout letto: `/Users/stefano/Desktop/Slider-app`. Non sono stati utilizzati strumenti UI da questo agente. L'errore debugger «Not allowed to attach» e il successivo avvio da icona sono stati riferiti dal coordinatore, non osservati direttamente qui.

## Percorso rilevato

1. `SceneDelegate.swift:22–29` installa LaunchScreenViewController e avvia controllo versione.
2. `AppVersionManager.swift:25` attende `ApiManager.getVersionNeeded()`; `FirestoreManager.swift:33` attende query Firestore `RemoteConfig.getDocuments()`.
3. Se versione obsoleta, viene richiesto l'aggiornamento con alert. La completion arriva al tap OK e vale false; `SceneDelegate.swift:30` non procede. Se il controllo genera un errore completato, il catch restituisce true e consente di proseguire.
4. Con versione ammessa e nessun utente Auth corrente si passa direttamente al login. Con utente corrente lo splash passa al 10%, attende 0,5 secondi e chiama `loadData()`.
5. `LoadHomeConfigurationUseCase.execute()` attende leghe, circuiti, eventuali risultati, squadre, stato pausa invernale e immagini Storage di circuiti/moto. Solo a completamento si passa al 60%, poi 100% e Home.

## Indicatori utili per restringere il problema

| Osservazione runtime da acquisire | Interpretazione compatibile con il codice, non diagnosi |
|---|---|
| Barra iniziale allo 0% | Controllo versione non ancora terminato, ramo aggiornamento obbligatorio, o problema precedente alla progressione. |
| Barra al 10% | Sessione Auth già presente e controllo versione superato; caricamento Home non ancora terminato. |
| Alert aggiornamento presente | È un blocco previsto dal controllo versione; non modificarne il valore remoto per aggirarlo. |
| Log «Errore nel recuperare la versione» | Il relativo catch prosegue; l'errore completato da solo non spiega un blocco permanente. |
| Log `HomeUseCase` | Identifica il passaggio fallito; evitare di esportare identificatori utente o risposte dati complete. |

Non sono presenti timeout applicativi espliciti per il controllo versione o l'intero caricamento Home; ciò non prova che le SDK non abbiano timeout interni. La sola schermata ferma non consente di identificare rete, backend o UI come causa.

`Alert.swift:31` presenta su `topViewController?`: se il presenter fosse assente o non potesse presentare, la callback del tap non arriverebbe. È una possibilità dedotta dal codice, non un evento verificato. In caso di errore caricamento Home, `SceneDelegate.swift:61` tenta un signOut con `try` prima di instradare al login: un eventuale errore del signOut interromperebbe quel percorso. Anche questo non è stato osservato.

La schermata LaunchScreenViewController contiene logo 65×65, etichetta Slider e barra inferiore; confrontare visivamente con il launch storyboard per sapere se è effettivamente entrata nella scena runtime. Nessuna relazione causale è stata stabilita tra l'errore di attach del debugger e lo splash dopo avvio da icona.

## Prossime verifiche ammesse in questa raccolta contesto

- Annotare presenza e posizione della barra, alert visibili e durata dell'attesa.
- Raccogliere eventuali log di avvio pertinenti, limitandoli agli errori e senza credenziali/token/payload utente.
- Verificare quale build/versione è installata prima di confrontarla con main: il codice esaminato non prova che il simulatore esegua esattamente questi file.
- Registrare il tour come incompleto se non si raggiunge il login; non presentare l'inventario statico come tour avvenuto.

Nessuna correzione, modifica RemoteConfig, reset dati o reinstallazione eseguita da questo agente.
