# Gruppo4 — review funzionale indipendente

19 novembre2026. Revisore architectA, distinto da autoreUI UX; fixture e contratto scritti dal revisore. Letto components.jsR1 contro GROUP4_FUNCTIONAL e sorgenti Swift. Screenshot e QA browser del coordinatore ancora attesi. Nessuna operazione Auth/mail/DB/clipboard reale.

## Riscontri statici

Signup ha quattro campi e valida soltanto password; login e join non ereditano policy nuova password. Nuova lega e squadra applicano validatore nomi, creazione lega richiede password con numero ma non speciale. Form novalidate evita validazioneHTML email aggiuntiva. Copia lega è nota locale, non creazione. Aggiornamento obbligatorio non supera il blocco né apre lo store. Le conferme email e gli esiti sono fixture, non risposte simulate di servizi.

Moto cinque originali in carosello, immagine propria squadra distinta, nessuna camera/upload reale. Foto troppo grande e denied sono stati dimostrativi: non è implementato un controllo di file reali, coerente con perimetro design. Collegamenti G2/G3 mantengono parametri contesto/lega; eventuale conservazione della bozza fra pagine richiede verifica separata, senza promuovere la galleria ad app completata.

## Rilievi inviati a UX/root

1. Validator con JS.length e cifraASCII non equivale a String.count e decimalDigits Swift. Usare conteggio grapheme e UnicodeNd per i casi verificabili, senza introdurre requisiti lettere/maiuscole.
2. validEntry iniziale sovrascrive il context di tutte le fixture selezionate successivamente. Applicare ingresso soltanto alla prima navigazione; pannello deve selezionare il contesto dichiarato dalla fixture.
3. Notice esclude ogni splash: bootstrapError perde la spiegazione, mostrando soltanto retry. Correggere il ramo errore.
4. AnnullaApple porta a appleCancelled ma mantiene pannelloApple e ulteriore Annulla. Proposta di cancellazione deve terminare nell'accesso con messaggio o offrire ritorno esplicito; non implicare successoApple.

Review aperta; nessuna approvazione finale della UI o dei flussi. Estetica founder distinta dalla review tecnica.

## Verifica statica R2

Riletto renderer aggiornato: tutti i quattro rilievi iniziali sono corretti nel sorgente. Conteggio Intl.Segmenter(grapheme) e categoria UnicodeNd; override ingresso applicato soltanto allo stato iniziale; Notice ora conserva errorebootstrap; AnnullaApple naviga a login con noticeP, senza autenticazione. Il cambio fixture pulisce lo stato transitorio e usa il context della fixture selezionata.

Chiusura della parte statica senza rilievi bloccanti residui. Screenshot dei47scenari e prove interattive finali ancora in acquisizione dal coordinatore: la review visuale/browser non è anticipata da questa annotazione. I controlli Unicode sono coerenti con le categorie richieste; versioni Unicode/browser e Swift diverse non vengono certificate identiche per ogni sequenza possibile.

## Review visiva completa delle PNG430 disponibili — 23 novembre2026

Ispezionate direttamente, individualmente, tutte le47PNG `*-430.png` salvate in `design/group4/screenshots`, non soltanto i quattro casi corretti. Sono acquisizioniR2: non prova del successivo fixdecorazioniR3 o della revisioneR4. Esaminati splash/bootstrap/update; login/signup con focus, attesa, errori e quattro campi; recupero/verifica; Apple/cancel; scelta campionato con informativa; tutti i moduli lega nei due contesti; copia/validazione; squadra, foto/permessi e carosello.

Nessuna credenziale compilata nelle immagini; signup mostra hint6–20+numero+speciale senza checkbox; lega mantiene policy diversa. Immagine squadra e cinque opzioni moto distinte, nessun campo promo. La tastiera è qualificata illustrativa e lo scroll può lasciare il titolo fuori viewport: questo non dimostra un taglio permanente. Alcune azioni squadra richiedono scroll; la raggiungibilità a fondo resta prova browser del coordinatore, non deduzione dalla screenshot iniziale.

**Rilievo aggiuntivo confermato:** recoverySuccessR2 mantiene form e Invio attivo con noticeinline; LoginCoordinator:213–245 prevede invece alert successo e dismissione. Richiesto UX un alert Emailinviata/Controllaspam, contenuto sottostante inert e OK→login. Da verificareR4 prima di chiudere la review.

VerifyEmail sopra sfondoLogin, anche nell'esito originato dalla registrazione, è una sceltaP di composizione. Non equivale a parità pixel del flussoSwift, che presenta l'alert dalla schermata chiamante; destinazione di chiusura e assenza di reinvio inventato restano i vincoli funzionali. I limiti dei controlli foto/sistema non sono risolti dalle tavole.

## Chiusura R4 — 23 novembre2026

Riletto sourceR4 e ispezionata PNG aggiornata recoverySuccess-430: alert «Email inviata»/«Controlla anche in spam», OK con focus e contenuto sotto oscurato. Il renderer rende inert i fratelli della modale e dismiss→login; il coordinatore conferma entrambi nel browser. **Ultimo rilievo recoverySuccess risolto.**

Letto `browser-qa-final.json`:47scenariR4, nessun overflow/assetrotto/targetpiccolo riportato. Le47PNG sono state rinnovate dal coordinatore; questa review riusa l'ispezione completa precedente per le viste invariate e verifica direttamente la cattura del fix, senza dichiarare una seconda ispezione individuale integrale. Password vuote nelle fixture; nessuna autenticazione/email inviata.

Prove interattive riferite dal coordinatore: G3Legaamici Crea→G4FromLeagues/friends e Back→G3friends; Entra→joinFromLeagues; G4squadra Procedi→G2createEmpty preserva entryleagues/return/leaguefriends; ritorno aG4 conserva contesto. **La bozza nome/immagine/moto non è trasferita fra pagine**: limite documentato della galleria, non continuità dell'app certificata. Le superfici sistema e la tastiera restano illustrative.

**Review funzionale R4 chiusa senza rilievi bloccanti sul perimetro design concordato.** Restano il limite della bozza fra gruppi e le differenzeP esplicitate; l'handoffFlutter dovrà implementare lo stato condiviso reale. QA responsive finale del coordinatore/B e giudizio estetico founder sono distinti. Nessuna app, enforcement server, consegna email o permesso nativo collaudati.
