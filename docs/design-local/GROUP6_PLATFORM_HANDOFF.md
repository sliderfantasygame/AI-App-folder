# Gruppo 6 — handoff piattaforme e componenti

28 novembre 2026. Solo specifica: nessun codice Flutter o nuova integrazione. La Home e i gruppi approvati restano riferimento; le prove G6 e il giudizio finale del founder sono separati. Applicata skill locale slider-design-handoff.

## Fondazioni

`design/tokens.json` e `tokens.css` conservano brand originale, ruoli semantici e scala Slider. Spaziature4/8/12/16/20/24/32, raggi14/13 e campione430×956 sono scelte Slider, non prescrizioni Apple. Header106/tabbar88 comprendono rappresentazione del sistema nel browser: non diventano altezza fissa dell'app. Il corpo deve crescere/scorrere; non scalare tutta la schermata per farla entrare.

Lo stack Inter/-apple-system/BlinkMacSystemFont/Segoe UI/sans-serif è preservato, ma nessun @font-face è dichiarato nei CSS G1–5 e nessun woff è presente in design. Non è dimostrato quale font abbia disegnato ogni glyph della baseline. Prima di fissare la tipografia Flutter scegliere/documentare font, pesi e fallback con confronto visuale approvato; non imporre Inter sulla base del nome nello stack. Differenze di metriche, accenti, apostrofi e nomi lunghi sono parte della prova. Nessun font viene scaricato o licenziato da questa review.

Il manifest storico `docs/figma/ASSET_MANIFEST.json` contiene23 file: esistenza e hash verificati il28novembre, tutti corrispondenti. È inventario storico, non copertura completa delle risorse G1–5 né prova di licenza. Badge Drive selezionati prevalgono sul set precedente; PNG Storage dei circuiti prevalgono sulle silhouette esterne. Bandiere hanno fonte lipis/flag-icons e MIT locale. Caschi/montagna e hero sono proposte illustrative con provenienza generativa; non foto dei piloti o dell'account. Le icone crediti hanno manifest distinto e attribuzioni originali. Il pacchetto finale deve collegare ogni asset effettivamente consumato alla sua fonte e indicare ciò che non ha una licenza esplicita nel registro, senza dedurne illiceità o aggiungere asset esterni.

## Mappatura proposta per widget e responsabilità

| Famiglia | Composizione futura | Invarianti |
|---|---|---|
| Shell e cinque tab | Scaffold, SafeArea, corpo vincolato e lista scorrevole, navigazione persistente | Selezione semantica; header e footer non coprono ultimo contenuto; niente statusbar disegnata duplicata |
| Home e risultati | CardGP, TeamHero, ListView/SliverList, RiderScoreRow | CTA da stato, non dal countdown; chevron testata decorativo; badge da dominio |
| Formazione e picker | Griglia2col con altezza fluida, card pilota e lista filtrata | Rosa2×3, selezione distinta da info; readonly senza salvataggio; budget/stato non dedotti dal colore |
| Classifiche e leghe | Liste con righe statiche o azionabili secondo contratto, selettore modale | Classic inerte; own/lastGP/latecomer e ruoli conservati; squadra immagine, pilota casco |
| Dettagli e statistiche | Serie dati + grafico + equivalente testuale accessibile | Nulla non diventa zero; demo distinta da dato reale; anno mantiene pilota/ingresso |
| Auth e moduli | Form, TextFormField, focus e validazioni associate | Campi/signup originali; errore/cancel/saving/unknown distinti; reveal password etichettato |
| Editor squadra | Form e sheet colore con selezione semantica | Nome/immagine/moto nella stessa bozza; niente perdita nel passaggioG4→G2 |
| News/legali/crediti | Lista, superficie contenuto scorrevole, link descrittivi | Metadati e testo originali; illustrazione distinta da foto articolo; attribuzioni mantenute |
| Foto/email/Apple/web | Adapter di sistema separato dal dominio | Annullamento/errore/ritorno espliciti; nessuna replica delle credenziali provider o dei consensi terzi |
| Winner/dialog | Superficie modale e gestione focus/Back | Winner sola chiusura prevista; decisioni distruttive e stato pending secondo fonte |

Questa mappatura è una proposta di responsabilità, non scelta definitiva di package o architettura state management.

## Adattamenti e criteri

- iOS e Android: usare inset runtime per notch/status/navigation/keyboard. SafeArea e MediaQuery forniscono dati del dispositivo; un layout può estendersi sotto decorazioni mantenendo protetti controlli e testo. [Fonte Flutter, consultata28nov2026](https://docs.flutter.dev/ui/adaptive-responsive/safearea-mediaquery).
- Target comune progetto48 unità logiche, già48CSS nella preview; ricontrollare area reale e sovrapposizioni native, senza confondere px CSS, pt e dp. Cinque tab devono restare leggibili e azionabili con testo grande e traduzioni.
- IT/EN: traduzioni source dove disponibili, stress artificiale dichiarato altrove; niente modifica automatica dei legali. Nomi di squadra/lega/pilota lunghi, accenti e parole senza spazi devono poter crescere senza nascondere azioni/punti.
- Tastiera: campo focalizzato, errore e azione finale raggiungibili; scroll dopo comparsa/scomparsa e ritorno da picker. L'adapter HTML simula riduzione spazio, non certifica tastiera nativa o autofill.
- iOS: VoiceOver, dimensioni testo di sistema, swipe/Back e sheet; Android: TalkBack, scala testo/display, Back di sistema e ritorno dalle superfici esterne. Nessuno di questi è già verificato dal browser. Flutter richiede prove screen reader, contrasto e grandi scale come parte della verifica di accessibilità. [Fonte Flutter, consultata28nov2026](https://docs.flutter.dev/ui/accessibility).
- Apple resta pulsante testo-only nella preview G4: non conforme visualmente al componente finale certificato. La futura integrazione userà componente ufficiale/provider e superficie di autorizzazione di sistema; nessun artwork estratto o licenza aggiuntiva accettata nel consolidamento.

## Gate ancora necessari prima di chiamare pronta l'app

1. Approvazione finale del pacchetto design e via libera Flutter separato.
2. Contratto font e manifest effettivamente consumato chiusi, oppure residui nominali accettati e tracciati; token semantici collegati ai valori locali specifici delle famiglie.
3. Stato condiviso per bozzaG4→G2, lega/ritorno e tab: la galleria finora trasferisce contesto, non tutta la bozza; crossrouting dimostrativo non è navigazione app verificata.
4. Implementazione autorizzata: confronto screenshot a320/390/430 e testo di sistema, tastiera e dispositivi iOS/Android, semantic tree e lettura assistita; contrasto di ogni stato e focus.
5. Parità funzionale/integrativa separata: regole, permessi, auth, backend, errori incerti e persistenza; nessuna fixture prova questi aspetti in produzione.

## Inventario consolidato osservato G6

`GROUP6_ARTIFACTS.json` censisce51asset renderizzati e31file design con SHA256, classificazione, sorgenti brand, limite font e censimento colori locali. Controllo indipendente28novembre: tutti82hash corrispondenti al momento della lettura. Le modifiche successive richiedono aggiornamento del manifest; non promette esaustività rispetto a scenari/asset futuri. Il censimento colori permette il futuro mapping a ruoli Flutter, senza supporre che ogni hex locale debba essere sostituito ora. Le note di licenza restano circoscritte alle fonti disponibili.
