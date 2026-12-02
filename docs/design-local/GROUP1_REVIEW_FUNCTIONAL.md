# Review funzionale indipendente — gruppo 1

6 novembre 2026. Letti `design/components.js`, fixture, COVERAGE e contratto; consultato sorgente Swift Home/Coordinator. Esaminate direttamente screenshot locali live-430 e waiting-430; letto browser-qa.json del coordinatore per gli otto scenari. Le prove responsive e lo scroll a fondo sono del coordinatore/reviewer B, non ripetuti da questo revisore. Nessuna chiamata Figma/backend, nessuna modifica UI.

## Esito sul perimetro degli otto scenari

Nessun errore funzionale bloccante rilevato nel codice corrente. Live mantiene Visualizza lineup attiva e distinta da edit; waiting disabilita entrambi i pulsanti con attributo disabled e il gestore click ricontrolla disabled. PreviousAbsent abilita modifica senza card precedente. NoCircuit non genera CTA/date. Error e loading non mostrano risultati fittizi: retry aggiorna esclusivamente una nota locale. Fetch legge soltanto fixtures.json.

Fixture: 36=25+10+1 e 32=25+1+6; badge distinti e coerenti. Il secondo record è esplicitamente sintetico. Lista ordinata per totale. Corretto dall'autore il solo metadato inventory: upcoming/waiting/empty 15+17, live16+17, previousAbsent15, loading/error15–17, noCircuit17. Empty conserva anche Home upcoming, quindi la mappa più precisa comprende15 oltre17.

## Routing verificato

- Mostra risultati → classifica ultimo GP della lega selezionata: `TabBarCoordinator.swift:568–576` costruisce NewStandingsViewController(layout:.lastGp). La nota di navigazione locale verso gruppo3 è coerente.
- Tap riga pilota → dettaglio risultato: `HomeViewController.swift:315–320`. Nota locale gruppo2 coerente.
- **Header Punteggi ultimo GP non ha un'azione nel sorgente:** `HomeViewController.swift:185–191` fornisce soltanto il titolo della sezione. Un'azione all-rider-results sarebbe P, non parità. Il codice locale letto ora usa un chevron decorativo aria-hidden e nessun bottone/data-action sull'header: correzione adeguata al rilievo del coordinatore sul precedente hit target da48px in36px.

`browser-qa.json` conserva ancora il bottone header vuoto48px nelle catture precedenti alla correzione. Non usarlo come prova del DOM finale di quel controllo; è sufficiente una verifica mirata post-fix, non ripetere tutta la suite senza necessità.

## Copertura da non dichiarare completa

Gli otto scenari richiesti sono coperti; non esauriscono tutti i rami Home15–17. Due casi sono necessari prima dell'handoff completo Home e consigliati come ulteriori varianti della stessa vista:

1. **Dopo ultimo GP:** nearest=null, replaced presente; card e risultati precedente rimangono, nessuna modifica al prossimo GP. Non equivale a noCircuit. Fonte LoadHomeUseCase e HomeViewController:338–339.
2. **Squadra creata durante live:** banner specifico con Visualizza sola lettura. Fonte HomeViewController:49–52,233; confronto date in secondi, strictly greater, non semplice booleano “appena creata”. Caso osservato nel tour Home live e già nell'inventario16.

Possono restare esplicitamente pendenti per una consegna limitata agli otto scenari; impediscono di chiamarla copertura completa Home. Non richiedono nuove destinazioni o sviluppo Flutter. Winter resta ramo separato con incongruenza documentata fra provider Home e onboarding; unknown è fallback ambiguo del client. Non inventare stati certi da queste incongruenze; conservarle nel contratto per chiarimento, senza bloccare il giudizio estetico sugli otto scenari.

Giudizio estetico founder sulle varianti ancora distinto dall'approvazione della Home originale. Questo report verifica contratto e ricostruzione locale, non test dell'app o certificazione server.

## Appendice finale — dieci scenari

6 novembre 2026. Dopo autorizzazione del coordinatore aggiunte le sole varianti afterLastGP e liveCreated alle fixture; UX ha integrato il banner. Esaminate direttamente `design/screenshots/afterLastGP-430.png` e `liveCreated-430.png` e i dati finali `browser-qa-final.json`.

- afterLastGP mostra soltanto precedente, CTA risultati e lista: nessuna card futuro o azione modifica. Conforme al contratto.
- liveCreated mostra il banner italiano originale (`Localizable.strings:141`) completo e leggibile, Visualizza lineup attiva e risultati precedente disponibili. La lista prosegue sotto la piega: la cattura iniziale non dimostra da sola lo scorrimento a fondo, che rientra nelle verifiche browser del coordinatore. La condizione è simulata dalla fixture, non valutata contro un account remoto.
- DOM finale dei dieci scenari: zero pulsanti nell'header risultati, nessuna immagine mancante e nessun overflow orizzontale secondo i dati acquisiti dal coordinatore. Superato il rilievo sul vecchio bottone48px. Waiting mantiene entrambe le CTA disabilitate; live/liveCreated conservano sola visualizzazione attiva.

**Review funzionale chiusa sui dieci scenari consegnati, senza rilievi bloccanti.** I due casi elencati come pendenti nella sezione storica precedente sono ora coperti. Restano distinti gli interrogativi winter/unknown già documentati e il collaudo dell'app futura. L'approvazione estetica del founder sulle varianti è ancora richiesta dopo la consegna; non è conferita da questa revisione.
