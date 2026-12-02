# Gruppo 1 — consegna del 6 novembre2026

**Completato e revisionato come design locale.** Il founder ha approvato la Home di riferimento; le varianti e gli adattamenti ora consegnati richiedono il suo giudizio estetico. Non equivale ad approvazione dell'intero design o avvio Flutter. Nessun gruppo2, Figma, backend o dato remoto modificato.

## Artefatti

- Galleria: /Users/stefano/Desktop/Slider/design/index.html; server locale http://127.0.0.1:8965/design/index.html?state=upcoming&width=430&review=final .
- Token e componenti: design/tokens.json, tokens.css, home.css, gallery.css, components.js, icons.js.
- Dati dimostrativi espliciti: design/fixtures.json; bonus e punteggi coerenti, badge scelti dai record. PNG originaliDrive e circuitiStorage preservati; asset illustrativi distinti.
- Specifiche: design/README.md, design/HANDOFF.md, design/COVERAGE.md; contratto docs/design-local/GROUP1_FUNCTIONAL.md.
- Screenshot: design/screenshots/ per10stati430, dimensioni320/390/430 e testo grande, più fondolista320large/attesa430.
- Review indipendenti: GROUP1_REVIEW_FUNCTIONAL.md in questa cartella; docs/design/GROUP1_REVIEW_RESPONSIVE.md. Revisione autoreUI: design/REVIEW_UX.md.

## Copertura

Upcoming, live, attesa risultati, primoGP/precedente assente, risultati vuoti, caricamento, errore, nessun circuito, finecalendario con precedente consultabile, squadra creata duranteGP con banner originale. Nessuna deduzione Winner/pausa invernale/unknown da calendario vuoto. Questi ultimi casi non ricevono nuove regole per supposizione.

## Verifiche effettive

- Dieci stati nel browser: asset tutti caricati; nessun overflow orizzontale censito. DOM finale in design/screenshots/browser-qa-final.json. Le precedenti misure browser-qa.json sono archivio pre-fix.
- CTA48pxmin, tabs48pxmin, righe risultato almeno68px. Attesa: entrambi i pulsanti disabilitati; live: Visualizza abilitato, non Modifica. PrimoGP: precedente assente non blocca edit. Finecalendario: precedente ancora consultabile.
- Rimossa azione non supportata dalla fonte sul titolo risultati: chevron decorativo, click sulle righe pilota conservato. DOMfinale headerButtons=0 in tutti10scenari; nessuna sovrapposizione del vecchio target48 in heading36.
- Catture320/390 normali e320/390/430 testo grande: nessun overflow orizzontale nei dati raccolti; testo/carte crescono. A320large, fondo raggiunto scrollTop432=max432, ultima riga termina604,2 prima della tabbar619,4. Attesa430: scrollTop58=max58, messaggio termina701,92 prima tabbar711,76. Header e tab restano fissi.
- Riprova mostra una nota di destinazione mock; nessuna chiamata backend. Altre destinazioni sono annotate, senza creare viste dei gruppi successivi.
- Contrasti delle coppie solide verificati dal reviewerB; fontstack baseline preservato. Inventariofont non dimostra famiglia effettiva per singolo glifo: niente falsa certificazioneInter/SF. Non è un blocco della revisione locale, ma rimane verifica futura tipografica sul renderer Flutter.
- Snapshot approvato preservato byte-identico: HTML SHA256 d122dbea28075947b2bca90ccace04ec530b27d95c611dc433b8597493011ca9; PNG bcda119fa3ccbd906916c51454f69f65bbc5c4bb528d5917f6f1af0f71f47c33.

## Limiti dichiarati

PreviewHTML e stress test testo non sostituiscono DynamicType/TalkBack/VoiceOver, safearea native o collaudo Flutter. Fixture non sono payload API né dati correnti. Font effettivo, regole server distribuite e casi ambigui mantengono i limiti già documentati. Nessuna PR fittizia: cartella locale nonGit, review indipendente registrata.

Il gruppo1 si ferma qui; attendere il founder prima del gruppo2.
