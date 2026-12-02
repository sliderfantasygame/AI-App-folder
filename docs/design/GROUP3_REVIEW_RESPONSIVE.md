# Gruppo 3 — review responsive, accessibilità e handoff

Aggiornato il19novembre2026. Reviewer mobile architect B, distinto dall’autore UX. Solo ID18–22/37, design locale. **Review locale chiusa sulle evidenze R2 elencate in fondo.** Le sezioni preparatorie/storiche non prevalgono sull’esito finale. Nessuna modifica UI/fixture, nessun codice Flutter, nessuna PR remota.

## Fonti e vincoli

Applicata [skill locale](../../skills/slider-design-handoff/SKILL.md), letti [mandato gruppo3](../PROMPT_DESIGN_LOCALE.md), [inventario](../context/SCREEN_COVERAGE_REVIEW.md), [Winner](../context/WINNER_REVIEW.md), COVERAGE e HANDOFF comuni, errori.md. Decisioni estetiche e workflow già esaminati nei gruppi precedenti restano riferimento. La parità delle condizioni, flag e routing viene revisionata da architect A.

E015/E017: leggere moduli e fixture aggiornati; una vecchia cache non dimostra un difetto del source corrente. Dopo scroll attendere lo stato finale: le misure durante animazione non sono prova del fondo. La scala delle PNG non modifica le dimensioni CSS dei target.

## Criteri verificabili

| Area | Prova richiesta | Stato |
|---|---|---|
| Classifica generale | Propria posizione riconoscibile anche senza colore, rank/nome/punti accessibili; nessuna azione di riga non prevista in classic | Attesa source/DOM |
| Risultati GP e punti squadra | Azioni e ingressi distinti, punti discendenti; badge originali con significato testuale | Attesa source/A |
| Immagini | Squadre con immagini proprie; caschi solo piloti; fallback squadra privo di casco | Attesa source/PNG |
| Leghe | Selettore con nome accessibile e stato scelto, target separati; crea/entra come destinazioni al gruppo4 senza moduli duplicati | Attesa source/DOM |
| Rosa altrui | Identità squadra e piloti distinte, sola consultazione; stato senza piloti non mascherato come successo | Attesa source/A |
| Winner | Solo X prevista, nome accessibile e target48; testo e immagine squadra, nessuna ricompensa/azione nuova | Attesa source/PNG |
| Stati | Vuoto/caricamento/errore/latecomer distinti e annunciabili; nessuna causa inventata per dati mancanti | Attesa fixture/source |
| Responsive | 320/390/430, stress testo grande e nomi lunghi rappresentativi; niente collisioni nome/rank/punti | Attesa PNG/DOM |
| Navigazione | Cinque tab con selezione accessibile dove presenti, target almeno48CSS; tab assenti nelle superfici focalizzate dove previsto | Attesa DOM |
| Scroll | Ultimo contenuto raggiungibile sopra footer, header stabile, WinnerX raggiungibile anche con testo grande | Attesa prove finali |

## Mappatura futura a widget, senza sviluppo

- **StandingsScreen / TeamStandingRow:** identità, posizione e punteggio separati, layout a vincoli; variante informativa classic distinta dalla riga con destinazione lastGP. Il solo stile non abilita una navigazione.
- **OwnStandingSummary:** presenza e identificazione della propria posizione con testo e semantica; rispettare lo spazio scrollabile se il riepilogo è fissato.
- **LeagueSelector / LeagueTeamList:** contesto lega condiviso e selezione esplicita; scelta e chiusura accessibili, senza duplicare l’implementazione dei moduli di ingresso.
- **TeamRoster / TeamRiderResults:** immagine squadra nell’intestazione e caschi nei piloti; ordine per categoria o per punti secondo la rispettiva vista, non interscambiabili.
- **WinnerScreen:** superficie dedicata con azione di chiusura separata dalla decorazione; testo e identità persistono indipendentemente dall’animazione. In Flutter provare riduzione movimento e lettura assistita; il mock non certifica animazioni native.
- **ScreenState / BottomNavigation:** stati dati distinti, target e focus coerenti, inset OS dinamici. Non copiare statusbar/home indicator illustrativi nell’app.

I nomi indicano responsabilità suggerite, non widget già implementati né scelta di package. I flag Winner non si deducono da posizione1 o data: consultare contratto A/fonti.

## Limiti e criterio di chiusura

La review richiede source finale, prove browser e screenshot identificati. Font effettivo non certificato dal solo stack; stress CSS non equivale a Dynamic Type, TalkBack/VoiceOver o Android al massimo ingrandimento. La review tecnica non approva il design per il founder. Restare sul gruppo3; nessun avvio automatico di gruppi successivi o Flutter.

## Review source e 26 catture430 — revisione R1

Letti integralmente `design/group3/components.js` e `group3.css`, controllate fixture squadre/Winner/stati e `screenshots/browser-qa-r1.json`. Visionate indipendentemente tutte26PNG430: classic, lastGp, classicEmpty/Loading/Error, lastGpEmpty/Loading/Error, classicOtherLeague, leaguePicker, latecomer, teamPoints e variantiEmpty/Loading/Error, teams e variantiEmpty/Loading/Error, roster e variantiEmpty/Loading/Error, emptyTeam, winner, winnerNotEligible.

Nessun clipping orizzontale o collisione visibile a430. JSON del coordinatore:26casi, zero broken/overflow/small. Classic usa article, lastGP button; cinque tab e selezione aria-current dove previsto. Le superfici focalizzate hanno Back e fondo semplice. Immagini squadra/monogrammi distinti dai caschi piloti, confermati source e PNG. Winner ha sola X48 con nome Chiudi, immagine squadra e testo badge senza azioni aggiunte. Coriandoli statici decorativi non certificano animazione nativa.

Modal latecomer/emptyTeam: ruolo alertdialog, titolo/descrizione, sfondo phone inert, focus iniziale OK, gestione Tab/Escape nel source. Screenshot confermano messaggi e azione distinta; lettura assistita e ripristino focus runtime restano da verificare. Le selezioni lega sono button separati con indicazione visiva/testuale; roster altrui è lista statica ordinata per costo nel source, distinta dalla rosa editor2×3. La parità di questo ordine è responsabilità A.

**B3-01, circoscritto:** aria-label della riga interattiva lastGP contiene rank/nome/punti ma sovrascrive il testo figlio «La tua squadra» quando isOwn. Comunicato a UX di integrare l’indicazione nel nome accessibile. Own-card la espone già altrove; non è una perdita totale d’identità. Nessun cambio layout richiesto.

Esito intermedio: nessun blocker visivo430, attendere correzione semantica mirata, matrice responsive320/390/430 e prove definitive fondo/azioneX. Non attribuire ancora copertura schermi piccoli alla sola verifica430.


## Chiusura R2 — 19 novembre 2026

Letti `design/group3/screenshots/browser-qa-final.json` (26stati) e `responsive-qa-final.json` (54combinazioni). Riepilogo verificato: zero asset rotti, zero overflow orizzontale, zero target censiti inferiori48CSSpx. Le misure provengono dal coordinatore; sono unità logiche della preview, non pixel delle PNG scalate e non prove44pt/48dp su dispositivi nativi. La matrice campionata non equivale a26stati moltiplicati per tutte le configurazioni.

Ispezionate indipendentemente le nove PNG320large aggiornate: classic, lastGp, teams, leaguePicker, roster, teamPoints, emptyTeam, latecomer, winner. Testi multilinea e punteggi rimangono leggibili senza collisioni o clipping orizzontale osservato. Classifica e roster possono portare il valore su riga successiva; i modali mantengono il testo e OK visibili. Il selettore lega mantiene scelta distinta, le cinque tab restano separate dove previste. Winner presenta solo chiusura, con contenuto che scorre sotto l’intestazione fissa.

Visionate anche `winner-320-large-final-end.png` e `teamPoints-320-large-final-end.png`; letto `final-scroll-proof.json`. Winner raggiunge98/98 con fondo582,200031 e footer582,200012; teamPoints176/176 con fondo582,200039 e footer582,200012. Differenze minime da arrotondamento subpixel: contenuto finale visibile, nessuna occultazione conclusiva. In Winner il testo iniziale esce naturalmente dalla finestra durante scroll; non è clipping permanente.

**B3-01 chiuso nel source R2:** etichetta della riga lastGP propria include «La tua squadra». OwnPosition espone rank/nome/punti nel nome accessibile e distingue section/button secondo l’interazione; la parità dell’azione è chiusa dalla review funzionale A, non dedotta dall’aspetto. Il coordinatore conferma review funzionaleR2 conclusa. Non attribuire prova VoiceOver/TalkBack a questa lettura statica.

**Esito finale: nessun rilievo bloccante aperto nella copertura locale verificata.** Font effettivo, scala massima nativa, lettura assistita, insetOS e animazione/riduzione movimento restano limiti espliciti per la successiva implementazione autorizzata. Mapping componenti già documentato, nessun codice Flutter prodotto. La consegna può essere mostrata al founder per giudizio estetico; non implica approvazione delle tavole né avvio del gruppo4.
