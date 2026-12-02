# Registro errori e impedimenti

## E014 — SF Pro disponibile ma non renderizzato in Figma MCP

4 novembre 2026. listAvailableFontsAsync restituisce SF Pro Regular/Medium/Semibold/Bold; loadFontAsync riesce. Copiare il fontName dello stile genera errore asse wdth non valido (validi YAXS/wght). Assegnare family/style espliciti consente scrittura, ma screenshot mostra glyph invisibili; readback reinserisce wdth100. Tentativo wght esplicito non risolve. SF Pro Text/Display statici non disponibili. Fallback Inter autorizzato dal coordinatore come limite provvisorio del renderer: screenshot label Continua ora leggibile. Prodotto previsto SF Pro; preview Inter da riallineare prima di certificare tipografia definitiva. Non dichiarare equivalenza fra font.

Consultare prima di ogni task. Non è un elenco di tutte le procedure da evitare: un tentativo può essere ripetuto solo se cambiano evidenze o condizioni. Mai registrare password, token o dati personali non necessari.

Formato: data; task; atteso; osservato; ambiente; tentativi; esito; causa verificata/ipotesi; prossimo passo; prova di risoluzione.

## E001 — GitHub albero branch con slash

29 ottobre 2026. Fetch albero `migration%2Fflutter-parity` respinto INVALID_ARGUMENT. Risolto ricavando SHA dall'elenco branch e usando `/git/trees/<SHA>?recursive=1`. Usare SHA per questi percorsi, non ripetere slash codificato. Fonte: analisi architect B.

## E002 — Apertura Xcode in timeout

29 ottobre 2026. Primo `cua.getApp` per Xcode restituisce timeout -10005. Inventario successivo mostra Xcode in esecuzione; seconda selezione legge correttamente la finestra Slider. Risolto senza riavvii o modifiche alla configurazione.

## E003 — Auto-review blocca Run per ambiente non isolato

29 ottobre 2026. Il primo Run è stato respinto perché la build può scrivere nel Firebase predefinito non verificato come ambiente sicuro, in conflitto con il divieto iniziale di toccare produzione. Nessun workaround eseguito. Chiesta distinzione tra account test e database test. Founder ha esplicitamente autorizzato il percorso dell'account test sul database attuale, incluse scritture automatiche e sola squadra Pordenone. Nuovo tentativo accettato; Xcode mostra Build in corso. Questo chiarimento non autorizza altre modifiche in produzione.

## E004 — Vetrina App Store /cm non accessibile via web

29 ottobre 2026. Agent UX non riesce ad aprire la vetrina /cm fornita; stessa app con stesso ID consultata su /it. Limite della fonte risolto per la raccolta pubblica, non è un errore dell'app.

## E005 — Debugger Xcode non aggancia il processo

29 ottobre 2026. Dopo il Run accettato descritto in E003, console Xcode: `attach failed — Not allowed to attach to process`. Xcode indica Finished running Slider; il simulatore mostra splash. L'app risulta installata. Non modificati permessi di sicurezza o codice. Tentato avvio normale dall'icona per separare esecuzione e debugger; sessione interrotta prima dell'esito. Il 30 ottobre riaperti simulatore e app dall'icona dopo avvio iOS. Diagnosi dell'eventuale permanenza su splash ancora aperta; nessun login o squadra verificato finora. E003 è risolto per l'autorizzazione, non dimostra successo del tour.

Aggiornamento 30 ottobre: l'avvio dall'icona supera lo splash e raggiunge il modulo scuderia. Il tour può procedere senza debugger, ma questo non risolve né diagnostica il problema di attach. Sessione Auth persistente presente; chiesta conferma dell'identità prima di salvare Pordenone.

## E006 — Scroll del simulatore tramite coordinate inefficace

30 ottobre 2026. Drag e scroll con coordinate non spostano visibilmente il modulo scuderia. L'albero accessibilità espone Scroll Down sul container: performSecondaryAction con tale azione porta al pulsante Procedi. Usare i controlli accessibili quando disponibili; nessuna modifica all'app.

## E007 — Vista web News e gesti nel simulatore

30 ottobre 2026. Articolo Motorsport aperto correttamente, con consenso dell'editore. Escape, drag e scroll tramite automazione non hanno chiuso la scheda; nessun controllo accessibile di chiusura esposto. Per proseguire il tour usati Home doppio click → azione accessibile Chiudi Slider → riapertura da Spotlight. Non è dimostrato un difetto dell'app su dispositivo reale; possibile limite dell'automazione. Nessun consenso pubblicitario o abbonamento accettato.

## E008 — Dettaglio squadre senza piloti

30 ottobre 2026. Dalla lega Generale, tap su giannelli e Pass Factory Gp restituisce alert «Il team … non ha piloti». Documentato screenshot10; nessuna modifica ai dati o correzione tentata. Causa indeterminata, da confrontare in futuro con dati e mapping backend. Non classificare automaticamente come errore di codice.


## E009 — Nuovo login: focus campi dell'automazione

30 ottobre 2026. Input con indici/valori del simulatore non ha spostato correttamente il focus: password finita nel campo email e login generico fallito. Non salvati screenshot con campi compilati. Corretto tramite click a coordinate sui due campi, selezione completa e reinserimento; login riuscito e home Pordenone ripristinata (32). Non ripetere setValue in sequenza sui campi del simulatore senza verificarne il focus; non attribuire l'errore alle credenziali.

## E010 — Registrati non apre un nuovo modulo nel tour

30 ottobre 2026. Tap accessibile e a coordinate su Registrati non ha prodotto navigazione visibile; recupero password invece apre il modulo. Nessuna causa accertata, nessuna modifica al codice. Screenshot30 conserva login, non registrazione. Da riprodurre su dispositivo/build verificati in futura fase di collaudo.


## E011 — Download badge Drive e sandbox rete

31 ottobre2026. Download URL autenticato restituito dal connettore fallisce con risoluzione DNS nel sandbox. Ripetuto con accesso rete approvato automaticamente, scaricati badge originali in assets/badges. Nessuna URL firmata salvata nei documenti progetto, nessun contenuto Drive modificato.

## E012 — Limite riferimenti ImageGen e revisione V3

31 ottobre2026. ImageGen accetta massimo5 referenced_image_paths: tavole07/08/13 con7riferimenti respinte, nessuna immagine prodotta. Ripetere con5riferimenti pertinenti (stile/logo/tour/badge), non7. Le altre13tavole sono bozze archiviate. Review UX/funzionale ha rilevato hintpassword, checkbox non prevista, cifre e contesti GP incoerenti, tab su flussi focalizzati e testi legali generati. Correzioni mirate su copie versionate, senza usare questi elementi come nuovi requisiti. I testi giuridici definitivi e gli asset originali restano quelli esistenti.

## E013 — Interruzione agenti per limite utilizzo durante avvio Figma

4 novembre2026. Designer e architectB interrotti dal limite utilizzo dopo creazione file Figma. Nessuna garanzia di mutazione componenti completata. Dopo richiesta del founder di continuare, designer riattivato: lettura effettiva conferma file ancora vuoto, senza collezioni; ripresa della costruzione da stato verificato. Non ricreare il file né assumere script parzialmente eseguiti. Script e ledger della costruzione conservati in docs/figma per ripresa e audit. L'interruzione non costituisce approvazione o revisione finale.


## E015 — Target testata risultati e cache preview locale

6novembre2026, gruppo1. Bottone48 in testata36 intersecava6px la prima riga; il sorgenteSwift non espone azione sulla testata, soltanto sulle righe. Corretto mantenendochevron decorativo e rimuovendo azione aggiunta. PrimoDOM conservava vecchia pagina in cache: source e misure apparentemente discordanti. Versionati modulo/CSS/fixture, aperto URLreviewfinal unico; confermato headerButtons0 nei10stati. Nessuna modifica baseline approvata oapp. Per controlli successivi leggere DOM con versione attuale prima di attribuire la vecchia cache a un difetto della nuovaUI.


## E016 — Validazione skill locale senza PyYAML

6novembre2026. quick_validate.py dello skill-creator non parte nel Python di sistema né nel runtimebundled per ModuleNotFoundError yaml. Nessun pacchetto installato. Verificati in alternativa frontmatterYAML con Ruby/Psych disponibile, nome/descrizione e risoluzione di tutti i riferimenti relativi: esito valido. Skill breve ispezionata manualmente, nessun placeholder; non dichiarare eseguito con successo il validatorePython ufficiale.


## E017 — Gruppo2: cache e letture durante scroll

17–18novembre2026. Fixture statsDemo aggiunta mentre la queryr2 era già in cache: URL tornava edit. Versionati CSS/modulo/fixture ar3 e confermati27scenari. Le prime misure End intercettavano lo scroll in movimento; non usate come prova finale. Verificati separatamente fondo editor320grande644/644 e stats1294/1294, con screenshot e JSONfinal-scroll-proof. Un timeout di cattura non ha modificato i file UI; ripresa da stato browser letto. Review ha corretto griglia1col, slotvuoto readonly e validazioneAvanti; esiti documentati nelle reviewG2.


## E018 — Gruppo3: guard della propria posizione e semantica

Review indipendenteR1 rileva cardpropria semprestatica, mentre Swift consente tap inlastGp. CorrettoR2 con azioneown-points/guardflag===false; classicrestainerte. Integrato nomeaccessibileLatuasquadra. Runtimecoord conferma101→6piloti e Back; QA26+54senzaoverflow/assetrotti/targetsotto48. Interruzioni agenti per limiteuso non hanno cancellato file; ripresa da sorgente e prove presenti, nessuna review anticipata.


## E019 — Gruppo4: ripresa e correzioni di revisione

23novembre2026. Interruzioni per limiteuso hanno fermato browser/reviewer senza perdita dei file. Una chiamata browser respinta perché la revisione automatica non poteva completarsi per quota: nessuna azione eseguita, nessun aggiramento. Dopo ripresa autorizzata chiamata accettata. Server locale arrestato durante l’interruzione, riavviato su127.0.0.1:8965.

Review: corretti JS.length/digitASCII, overridecontesto, noticebootstrap, annullamentoApple, overflowdecorativo38/32px e successorecoveryinline. R4mostra alertOK→login. QAfinale47+84senzaoverflow/assetrotti/targetpiccoli. Prove fondo tastiera536/536 e410/410. L’artworkApple richiede accordo non accettato: pulsante testuale dichiarato provvisorio, nessuna risorsa estratta. Byte screenshotJPEG storicamente nominati.png: mantenuti per riferimenti, consegna nuova.jpg senza conversione.


## E020 — Gruppo5: revisioni e ripresa

25novembre2026. Riprese da file dopo quota; nessun aggiramento del timeout revisione automatica browser. R3 corregge URLarticolooverflow20px, ritorni contestuali, contesto admin nelle eliminazioni simulate, guardpending, versione/build, crediti e alertMail. QA57+96 senza overflow/assetrotti/targetpiccoli. Snapshotlegali e assetcrediti auditati. Nessuna operazione remota o distruttiva eseguita.


## E021 — Gruppo5: correzioni R3 e chiusura QA

25novembre2026. Dopo interruzione quota, ripresa da fileR3. Corrette navigazione admin e fallbackBack, guardazioni durante deleting, URLoverflow20px, crediti con27immagini, versione/build e alertMail. QA57stati+96campioni senzaoverflow/assetrotti/targetpiccoli. Fondi crediti2066/2066 eprivacy5585/5585. Nessun invio o eliminazione reale; review e prove restano distinte.


## E022 — ConsolidamentoG6: overflow e clipping interni

28novembre2026. QA rileva chiplegaG2nowrap138px con nomilunghi: wrapping corregge148campioni. Reviewvisiva rileva titoloHome lungo coperto da hero fisso nonostante overflowDOM0: spostato titolo nel flusso, hero fluida e riservaillustrazione;3ricatture+DOMchiudonorilievo, default430hero206 invariato. Questo conferma che metricheDOM non sostituiscono ispezionevisiva. Integrati dati pilota contestuali e distinte fetcherror/empty, corretta semantica bonuscategoria. Nessuna modifica Swift/backend, test distruttivo o Flutter. Quote e timeout non aggirati; ripresa da file e browser riacquisito dopo inattività.


## E023 — Home: asset corretto nel dominio ma stile non approvato

30 novembre 2026. Founder corregge illustrazione fissa con pilota: deve comparire la moto scelta per la squadra. Prova con i cinque asset nativi esistenti conferma mapping/assenza overflow; il founder interrompe perché l’aspetto grafico non piace. La correttezza del mapping non equivale ad approvazione estetica. Proposta separata di nuova famiglia sportiva senza pilota da confrontare nei tre contesti, prima di sostituire gli originali. Nessuna modifica Swift/Firebase/Flutter.


Nella proposta sportiva V1, la trasparenza più aderente del master rende visibile una sovrapposizione coda/titolo assente con i vecchi asset. R2 riduce solo il box moto opt-in della Home a220×112 (200×112 su320); ricontrollo screenshot e misure chiude la collisione nei campioni430normale e320grande/nomelungo. Non riusare box di un’immagine diversa senza verificarne l’ingombro ottico.
