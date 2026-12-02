# Slider — gruppo 2: lineup e piloti

Preview locale di design, con componenti DOM, asset separati e fixture. Non è una nuova app né codice destinato a WebView. Mantiene i token del gruppo 1 senza modificarne i file o l’aspetto.

Aprire dal server del workspace:

- `/design/group2/index.html?state=edit&width=430`
- `/design/group2/index.html?state=result&width=430`
- `/design/group2/index.html?state=statsDemo&width=390`
- `/design/group2/index.html?state=pickerReplacement&width=320&text=large`

Per acquisizione aggiungere `capture=1&scale=.82`. La scala agisce sulla presentazione della cattura, non sulle dimensioni logiche. Il selettore esterno espone tutte le 27 varianti.

`components.js` assembla le viste; `group2.css` contiene stili/adattamenti; `fixtures.json` è mantenuto dal reviewer funzionale A. Le fondazioni sono importate da `../tokens.css` e le icone pure da `../icons.js`: nessun import del modulo Home con bootstrap automatico. Le versioni query r3 prevengono la cache di fixture antecedenti.

Riferimenti: [copertura](COVERAGE.md), [handoff](HANDOFF.md), [review autore](REVIEW_UX.md), contratto `docs/design-local/GROUP2_FUNCTIONAL.md`. I report indipendenti e le prove browser stabiliscono cosa è stato realmente verificato. Fermarsi al gruppo 2; nessuna approvazione dedotta dalle sole immagini precedenti.
