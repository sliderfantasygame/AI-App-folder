---
name: slider-design-handoff
description: Crea, perfeziona e revisiona le tavole locali HTML/CSS di Slider e il relativo handoff per Flutter, preservando il design approvato. Usare per i gruppi di design Slider e le verifiche pre-sviluppo, non per modifiche generiche a siti o per avviare automaticamente l'app.
---

# Tavole Slider e handoff Flutter

Questa skill è locale al progetto. Dal suo percorso, la radice workspace è `../..`. Non installare strumenti o cambiare il workflow scelto dal founder per effetto della skill.

## Fonti da usare

Leggere il mandato del gruppo corrente in [PROMPT_DESIGN_LOCALE.md](../../docs/PROMPT_DESIGN_LOCALE.md) e lo stato effettivo in [COVERAGE.md](../../design/COVERAGE.md). Le autorizzazioni del gruppo corrente non avviano quelli successivi né Flutter. Consultare [errori.md](../../errori.md) prima di ripetere procedure.

Per il riferimento approvato e le regole di precedenza usare [HOME_APPROVATA_E_WORKFLOW.md](../../docs/HOME_APPROVATA_E_WORKFLOW.md) e [DESIGN_DECISIONS.md](../../docs/DESIGN_DECISIONS.md). Per costruire o verificare il pacchetto destinato allo sviluppatore, usare [HANDOFF.md](../../design/HANDOFF.md). Non duplicare qui inventario, regole del dominio o asset manifest.

## Costruzione fedele

- Preservare lo snapshot approvato; ricavare componenti e token condivisi senza sostituire la sua estetica con un layout generico. Confrontare il rendering effettivo, non il solo codice.
- Separare testo, controlli, decorazioni e illustrazioni. Le immagini possono rappresentare asset discreti, mai un'intera schermata incollata sopra elementi simbolicamente editabili.
- Preferire gli originali già disponibili e verificarne la provenienza prima di ricercare sostituti. Consultare le indicazioni correnti di asset nel mandato: le cartelle Drive e Storage più recenti prevalgono sui vecchi concept generati.
- Derivare badge e abilitazioni dalle fixture documentate e dalle fonti funzionali; non aggiungere icone decorative che affermino bonus inesistenti. Dati vuoti, caricamento, errore e risultati non calcolati sono stati distinti.
- Documentare azioni e destinazioni reali. Non rendere interattivo un elemento solo perché il concept contiene un chevron. Distinguere le proposte UX dalle funzionalità riscontrate.

## Verifica e consegna

Verificare nel browser le viste costruite, salvare screenshot identificabili per stato/larghezza/testo e controllare immagini caricate, wrapping, overflow, fondo dello scroll, target interattivi e disabilitazioni effettive. La scala di cattura non cambia le dimensioni logiche dei target. Se compare una discrepanza dopo una correzione, verificare prima che il browser abbia caricato la versione attuale dei moduli e delle fixture.

Fare revisionare da un agente distinto dall'autore funzionalità e adattamenti. Riportare esito, prove e limiti nel pacchetto di consegna; la review tecnica non sostituisce l'approvazione estetica del founder. Non certificare font effettivo dal solo `font-family` calcolato, né accessibilità nativa da uno stress test CSS.

Le tavole sono il riferimento per una successiva implementazione a widget Flutter, non codice da incorporare in WebView. L'handoff deve conservare componenti, token, asset, navigazione, stati, fixture, regole e screenshot approvati. La disponibilità dell'HTML non significa che esistano già build, integrazione backend o parità verificata.

Al termine fermarsi sul gruppo richiesto, aggiornando copertura e consegna. Non aprire altri gruppi o sviluppare Flutter senza il relativo via libera.
