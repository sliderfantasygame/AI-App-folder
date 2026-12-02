# Gruppo 4 — specifica di design

19 novembre2026. ID01–09. Preview per futura implementazione nativa, non app web o WebView. Regole/evidenze possedute da architectA in `docs/design-local/GROUP4_FUNCTIONAL.md`; il presente documento descrive composizione, adattamenti e confini delle interazioni.

## Componenti

| Componente | Responsabilità | Misure / adattamenti |
|---|---|---|
| Topbar | Status illustrativa, ritorno, contesto scuderia |92px totali; ritorno48×48. Safe area nativa futura, non status duplicata. |
| Intro / Splash | Logo originale, wordmark, scacchi soft |Logo112 login/186splash; più compatto320. Nessun asset con intera schermata. Progress è indeterminato, non percentuale server. |
| Field | Label persistente, input, icona, errore e reveal |Input min54px; reveal48px. Testo16/24 normale,21/29large. Input min-width0 e container fluido. |
| Login / Signup / Recovery | Moduli accesso e recupero |Signup esattamente Nome, Cognome, Email, Password. Nessun checkbox o provider aggiunto. CTA nel flusso scorrevole, non sopra la tastiera. |
| Alert | Email e aggiornamento obbligatorio |Sfondo inert, focus iniziale sul solo controllo, Tab trattenuto. Required update non consente Esc o dismiss. |
| ChooseLeague / LeagueForm | Generale, crea e adesione |Card min94, icone49, testo multilinea; modulo condiviso nei contesti onboarding/Leghe. Nessun campo promo nascosto promosso a feature. |
| TeamForm / PhotoSurface | Nome, immagine, carosello moto |Immagine100; carosello176 con arte originale e frecce48, cinque selettori48. Procedi ultima voce nello scroll. |
| Keyboard | Ingombro della superficie sistema |Riduce la regione centrale; blocchi non digitabili. Focus e scrolling degli input sono reali nel browser. |

430×956 riferimento,390×844 e320×740 per adattamento. Shell grid header/scroll/footer; lo spazio tastiera occupa una riga e non copre arbitrariamente il contenuto. Nessuna tab principale sui flussi focalizzati. Nomi e helper crescono; non fissare altezze card che troncano testo ingrandito.

## Validazione e azioni

I valori dei campi restano in memoria locale e si perdono cambiando scenario/ricaricando. Nessuna credenziale nelle fixture, nel query string o negli screenshot intenzionali. Non usare dati reali durante la review.

Login non applica la regola password della registrazione. Signup controlla solo password6–20, numero e carattere speciale secondo insieme fornito dal sorgente; il conteggio usa grapheme cluster Intl.Segmenter e le cifre Unicode categoria Nd, non UTF-16 length o soli ASCII. non aggiunge validazione locale di nome/email. Il browser usa form novalidate per non inventare un diverso filtro email. Crea lega valida nome e password con le rispettive regole; adesione non riusa tali controlli locali, secondo sorgente. Nome squadra segue il validatore condiviso dei nomi. L’elenco blocchi storico è trascritto nelle fixture per audit della parità, non presentato come una raccomandazione prodotto.

Submit valido, salvo Procedi squadra, mostra soltanto una nota esterna: non inventa successo di autenticazione o backend. Loading/error/conferme sono fixture esplicite; una conferma visuale non prova un invio. Copia dati lega è dimostrazione senza clipboard e precede l’eventuale creazione; non significa lega creata. Il pulsante Generale nell’adesione onboarding è disabilitato come proposta dichiarata per il callback no-op del sorgente; nel contesto Leghe dichiara l’azione disponibile senza inviarla.

Verifica email è alert sul contesto accesso, non un nuovo onboarding verificato. Aggiornamento richiesto è blocco con unica azione Aggiorna verso store dichiarato; nessuna uscita che lo aggira. L’errore bootstrap è recupero P distinto dal comportamento del catch versione sorgente.

## Superfici sistema

Apple: ingresso a un pannello di contesto, senza campi Apple ID/password, consensi o successo fabbricato. In nativo usare ASAuthorizationAppleIDButton e AuthenticationServices; nella preview il bottone nero è una rappresentazione del punto d’ingresso, non una replica certificata della risorsa ufficiale. Annullamento/errore custom sono proposte dichiarate dove assenti nei callback sorgente. Annulla riporta all’accesso con notice P; non lascia un ciclo sulla superficie Apple.

Foto: libreria soltanto, nessuna camera. Permission/picker sono superfici illustrative senza richieste reali; denied/cancel/too-large conservano il contesto e l’immagine precedente. Limite sorgente5MiB dopo JPEG qualità1, non misura generica del file browser. La preview non carica file remoti né pretende di implementare il pipeline immagine. Il copy permission che parla di libreria è correzione P della parola fotocamera nel sorgente.

Tastiera: schema d’ingombro esplicitamente etichettato. Non replica un layout iOS/Android, non certifica dismiss/resize nativo. I campi focusField acquisiscono focus e scorrono nella regione ridotta; il futuro Flutter dovrà usare insets e controllo focus runtime.

## Collegamenti fra gruppi

Ingresso da Leghe: `group4/index.html?state=createLeague|joinLeague&entry=leagues&league=general|friends`. Gli alias si risolvono nella fixture corretta; default contesto dalla fixture quando entry è assente. Ritorno whitelist a `group3/index.html?state=teams&league=...`.

Procedi scuderia validata → `group2/index.html?state=createEmpty&entry=onboarding|leagues&return=group4-team&league=general|friends`. Il parametro return è enum, non URL arbitraria. Back G2 ritorna a G4createTeam dopo esaurimento stack interno. I dati personali e la password non sono trasferiti via query; il demo non equivale a persistenza di bozza crosspage.

I contesti di successo crea/aderisci lega devono seguire il contratto A: non si assume automaticamente che onboarding e Leghe producano la stessa sequenza. Le fixture di form non eseguono creazioni per mostrare i collegamenti.

## Accessibilità, asset e verifica

Token brand e font stack importati invariati; font effettivo resta da verificare oltre computedStyle. Testo scuro su brand, helper e errori testuali; non affidare la validazione al solo bordo colorato. Label persistenti, aria-invalid/describedby per errori, reveal con stato e nome accessibile. Target48px preview, distinto dalle unità native44pt/48dp.

Asset e provenienza nel README. Motocicletta scelta per colore non è immagine squadra: le due identità sono componenti separati. Scacchi decorativi, controlli e testi sono editabili; nessun raster dell’intera UI.

Le prove browser e review A/B devono chiudere la consegna tecnica; giudizio founder separato. Non certificati VoiceOver/TalkBack, Dynamic Type, tastiere native, auth, mail, upload o store. Nessun avvio gruppo5/Flutter dalla disponibilità di queste tavole.

## Limite visivo Apple

L’asset ufficiale non è stato estratto: il pacchetto richiede accettazione di una licenza con rappresentanza aziendale, non effettuata. Non sono richieste nuove licenze per proseguire queste tavole. Il bottone testo-only resta un prototipo incompleto, non una risorsa ufficiale o conformità HIG certificata. Il futuro componente nativo ASAuthorizationAppleIDButton fornirà logo e resa ufficiali. Nessun logo sostitutivo inventato.

## R4 — recupero e limiti del collegamento

23 novembre2026: recoverySuccess è un alert «Email inviata» / «Controlla anche in spam.» con OK→login. Il form sottostante è inert; focus e trap riusano Alert. Non è una conferma di invio reale.

Il passaggio G4→G2 trasferisce soltanto contesto di navigazione (entry/league/return). Nome, immagine e moto scelti nella bozza G4 non sono propagati: G2 usa la propria fixture. Il ritorno ricostruisce il campione G4, non una bozza persistente. Questa limitazione della preview deve restare esplicita, da risolvere nell’integrazione futura autorizzata. Il bottone Apple testo-only resta incompleto visivamente, con componente ufficiale nativo previsto e nessuna licenza aggiuntiva accettata.
