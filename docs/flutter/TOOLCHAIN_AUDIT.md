# Audit toolchain — 2 dicembre 2026

Reviewer mobile architect B, sola lettura. Avvio Flutter autorizzato; questo audit non installa software, cambia selezione Xcode/PATH globale, accetta licenze o tocca checkout Swift/main. Il coordinatore prepara separatamente Flutter locale e checkout isolato.

## Osservazioni locali

| Elemento | Evidenza | Esito |
|---|---|---|
| Host | sw_vers: macOS26.7.1, build25G241; uname -m: x86_64 | Mac Intel; versione OS da sola non certifica compatibilità di tutta la toolchain |
| Xcode selezionato | xcode-select -p: /Library/Developer/CommandLineTools | CLI tools soltanto |
| xcodebuild | Eseguibile /usr/bin/xcodebuild; -version fallisce perché richiede Xcode completo | Build iOS non disponibile nello stato osservato |
| Applicazioni | /Applications e /Users/stefano/Applications controllati; nessun Xcode.app o Android Studio | Non trovati nei percorsi esaminati |
| Volumi | /Volumes contiene SSD-MAC; relativo Applications ripete le applicazioni osservate | Nessuna installazione alternativa trovata nel percorso pertinente |
| Flutter/Dart/adb | Non risolti da command -v | Non disponibili via PATH corrente |
| Flutter locale | .toolchains/flutter ora presente nel workspace | Preparazione coordinatore in corso; audit non avvia download/doctor concorrenti |
| AndroidSDK | /Users/stefano/Library/Android assente | SDK non trovato nel percorso standard |
| Java | /usr/bin/java presente; /usr/libexec/java_home -V: nessun runtime | Il launcher non equivale a JDK utilizzabile |
| JDK directory | /Library/Java/JavaVirtualMachines vuota; directory utente assente | Nessun JDK trovato nei percorsi standard |
| CocoaPods | /Users/stefano/Documents/Codex/tools/ruby-3.4.12/bin/pod --version =1.17.0 | Disponibile; corregge precedente osservazione PATH incompleta |
| Node/Git | Node fornito da ChatGPT.app; /usr/bin/git | Tool esistenti, non prova dei SDK mobile |
| CoreSimulator | /Library/Developer/CoreSimulator contiene Images/Volumes/Profiles; volume iOS_23E254a e directory Devices utente presenti | Tracce di simulatori precedenti, non prova che siano avviabili senza Xcode; nessuna cancellazione |

Ricerca mirata anche in /Users/stefano/development (vuota), Developer, flutter, .fvm, fvm, .toolchains utente (assenti), /opt/homebrew (assente), /usr/local (vuota), Documents/Codex/tools (solo Ruby). Non eseguita scansione dell'intero disco, account o credenziali. Il tentativo sysctl di leggere modello/memoria/hypervisor è negato dal sandbox: RAM, generazioneCPU e supporto virtualizzazione non certificati da questo audit. Nessuna escalation necessaria per completare il lavoro documentale.

## Compatibilità ufficiale e implicazioni

La procedura Flutter iOS richiede Xcode completo configurato e runtime; CocoaPods è richiesto per plugin nativi pertinenti. La CLI già installata non soddisfa da sola questi requisiti. [Flutter iOS setup](https://docs.flutter.dev/platform-integration/ios/setup), consultato2dicembre2026.

Apple indica che Xcode27 installa/esegue soltanto su Apple silicon. Su questo host x86_64 non va quindi scelto automaticamente l'ultimo Xcode: occorre valutare una versione26 compatibile con OS/plugin/SDK richiesti oppure un host Apple silicon per27. La tabella Apple riporta Xcode26.6 su macOS26.2–26.x: è un candidato per verifica, non installazione o compatibilità runtime già provata. [Xcode27 release notes](https://developer.apple.com/documentation/Xcode-Release-Notes/xcode-27-release-notes), [tabella Xcode](https://developer.apple.com/xcode/system-requirements), consultate2dicembre2026. Non si deduce da questi dati quale SDK sarà obbligatorio per la distribuzione futura: ricontrollare prima della release.

Android Studio offre ancora pacchetti Mac Intel, ma la documentazione segnala dismissione progressiva del supporto. Requisiti elencati: macOS12+, CPU Intel6thgen o successiva, RAM8GB per Studio/16GB con emulatori e spazio16GB per Studio+emulatore. Modello/RAM locali non verificati, quindi l'emulatore non è dichiarato compatibile o performante. [Requisiti AndroidStudio](https://developer.android.com/studio/install/index.html), consultati2dicembre2026. Per build servono JDK e AndroidSDK/strumenti compatibili con le versioni Gradle/Flutter effettive; il dispositivo fisico può evitare il carico dell'emulatore, ma non elimina i requisiti build. [Flutter Android setup](https://docs.flutter.dev/platform-integration/android/setup).

## Cosa è possibile verificare

- Dopo completamento del FlutterSDK locale: analisiDart, unit/widget test e rendering web sono candidati immediati, da confermare con comandi effettivi. Chrome presente permette un percorso di verifica web, non certificazione iOS/Android.
- iOS build/simulator/test dispositivo: bloccati nello stato osservato da Xcode completo non individuato/configurato. Le directory CoreSimulator residue non risolvono questo requisito.
- Android build/test: bloccati da JDK/SDK non individuati; emulatori richiedono anche verifica hardware/accelerazione. Nessuna conclusione negativa su un dispositivo fisico non ancora collegato.
- Release/signing, AppleSignIn, notifiche e comportamento nativo non verificati. Non richieste chiavi/account/password durante l'audit.

## Passo successivo verificabile

Il coordinatore registra versione/commit/provenienza del FlutterSDK locale e risultato doctor; poi stabilisce una coppia toolchain/SDK realmente supportata per ciascuna piattaforma. Nessun aggiornamento OS globale o installazione alla cieca derivato da questo report. Preservare checkout Swift e dati simulatori esistenti. Quando le fondazioni sono pronte, review indipendente del codice e dei test prima di chiamarle completate.
