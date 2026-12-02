# Review funzionale immagini V3

31 ottobre 2026. Revisore mobile_architect_a. Batch esaminato visivamente: **01.png, 02.png, 03.png**. Altri file presenti non ancora esaminati in questa review. Confronto con sorgente locale `/Users/stefano/Desktop/Slider-app` e inventario; immagini trattate come ricostruzioni/proposte, non prove della produzione. Nessuna generazione, modifica codice o interazione database.

| File | Esito funzionale | Correzioni / limiti |
|---|---|---|
| 01.png | Da correggere | Hint signup «almeno 8 caratteri ... lettere e numeri» non corrisponde al validator corrente: 6–20 caratteri, almeno un numero e uno speciale per registrazione; nessun requisito lettera esplicito. I quattro campi Nome/Cognome/Email/Password sono corretti. |
| 02.png | Da correggere | Signup sullo sfondo omette Cognome e aggiunge checkbox accettazione termini/privacy non riscontrata nel flusso corrente: rimuoverla o presentarla esplicitamente come nuova proposta da approvare, senza farla passare per parità. Alert verifica email è coerente; superficie Apple è illustrativa di sistema, non ricostruzione certificata del relativo dialogo. |
| 03.png | Da correggere | Struttura scelta/crea/entra coerente, ma copia credenziali e informativa stagione alterano il significato del sorgente: dettagli sotto. |

## 03 — copia credenziali

Il testo dell'immagine «Dopo la creazione potrai copiarle» introduce una condizione temporale assente dal codice. `NewChampionshipViewController.swift:146` gestisce il tap della riga copia direttamente sui valori attuali nome/password, **prima dell'invio Crea**, e mostra toast «Credenziali copiate negli appunti». Non è legato all'esito di creazione.

Correzione proposta del testo: «Copia nome e password per condividerli con i tuoi amici». Mantenere la funzione copia nel modulo e rappresentare separatamente il toast, senza promettere che una lega non ancora creata sia già accessibile. La tavola mostra correttamente un'azione copia, ma il testo «dopo» deve essere rimosso.

## 03 — stagione in corso

Il banner raffigurato dice che si può creare/unirsi a una lega e modificare la composizione in base ai prossimi GP. Questa informazione generica **non sostituisce** il messaggio specifico corrente: `Localizable.strings:128` comunica che il Campionato Generale è iniziato e assegna un punteggio pari al più basso degli utenti attivi. `ChooseChampionshipViewController.swift:47` mostra l'accesso info solo quando isTooltipVisible, passato da isSeasonStarted nel coordinator.

Per fedeltà al sorgente, mostrare una variante condizionale con questo significato: «Il Campionato Generale è già iniziato. Ti verrà assegnato un punteggio pari al più basso tra quelli degli utenti attivi». L'effettiva regola backend e il comportamento distribuito rimangono da convalidare: il testo è evidenza client, non nuova verifica dei punti assegnati. Una formulazione alternativa richiede decisione prodotto esplicita; non eliminarne silenziosamente la conseguenza sui punti.

## 03 — ingresso Generale e contesti

Il pulsante Generale nella pagina adesione è presente nel sorgente ExistingChampionshipViewController, quindi non è una funzione inventata. Il relativo handler ha un guard sul contesto teamsViewController: per la copertura distinguere ingresso onboarding e ingresso da tab Leghe, senza dichiarare entrambi equivalenti sulla base dell'immagine. I campi nome/password e la separazione Crea/Entra sono coerenti.

## Fonti puntuali

- `Slider/Sources/Extensions/Extensions+.swift:98`: validator password; speciale richiesto quando loginPassword=true, usato dalla registrazione.
- `Slider/Sources/Login/SignUpViewController.swift:76–96,149`: quattro campi e validator.
- `Slider/Sources/Login/LoginCoordinator.swift:178–209`: verifica email via alert.
- `Slider/Sources/SetGame/NewChampionshipViewController.swift:127–150`: riga copia e relativo handler.
- `Slider/Resources/it.lproj/Localizable.strings:123–128`: copia/toast e informativa stagione.
- `Slider/Sources/SetGame/ExistingChampionshipViewController.swift:117–185`: ingressi adesione/Generale.

Stato approvazione founder: non assegnato da questa review. Le correzioni di contenuto vanno verificate sulle immagini rigenerate prima delle tavole Figma.
