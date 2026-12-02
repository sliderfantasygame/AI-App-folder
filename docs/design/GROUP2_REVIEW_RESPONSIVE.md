# Gruppo 2 — review responsive, accessibilità e handoff Flutter

Aggiornato il 17 novembre 2026. Reviewer mobile architect B, distinto dall’autore UX. **Review locale eseguita su27catture430, campioni320grande e dati DOM; esito corrente nelle sezioni finali.** Le sezioni precedenti conservano lo storico e non prevalgono sugli aggiornamenti. Solo design locale, ID10–14/23–24; nessuna modifica all’app, alle fixture o all’interfaccia da questo reviewer. Nessuna PR: revisione documentale locale.

## Fonti e metodo

Letti [skill locale](../../skills/slider-design-handoff/SKILL.md), [mandato](../PROMPT_DESIGN_LOCALE.md), [decisioni](../DESIGN_DECISIONS.md), [workflow](../HOME_APPROVATA_E_WORKFLOW.md), [inventario](../context/SCREEN_COVERAGE_REVIEW.md), README, COVERAGE e errori.md. La baseline Home e i limiti font già registrati restano validi. Il contratto funzionale e le condizioni esatte sono responsabilità della review A; qui si verificano rappresentazione, semantica e adattabilità.

Le prove seguiranno source finale → DOM con versione attuale → screenshot identificati → eventuale correzione → controllo mirato. E015: non diagnosticare la nuova UI sulla base di una pagina in cache. Screenshot scalati non misurano target logici; il font-family non certifica il font renderizzato.

## Matrice di verifica prevista

| Area | Criterio concreto | Stato |
|---|---|---|
| Rosa creazione/modifica | Due colonne e tre categorie; ordine non basato sui punti; nomi a capo senza nascondere categoria, costo o azione | Attesa source |
| Larghezze | 320/390/430 normale; stress testo grande rappresentativo, soprattutto 320; nessun overflow orizzontale | Attesa DOM/PNG |
| Campi e nomi | Etichetta persistente se campo presente; nome lungo non troncato senza alternativa; campo non inventato nel flusso lineup | Attesa source |
| Sola lettura | Nessun Salva, sostituzione disabilitata/assente e semantica coerente; consultazione solo dove documentata | Attesa source |
| Picker | Azione scelta separata da info/statistiche; niente button annidati o target sovrapposti; stato selezionato accessibile | Attesa source/DOM |
| Budget/cambi | Numero e motivo dello stato non affidati al colore; incompletezza, duplicati, budget e limite rispetto baseline distinguibili | Attesa fixture A |
| Invio/esiti | Saving impedisce doppio invio; rifiuto e risultato incerto distinti dal successo, nessun retry che suggerisca esito confermato | Attesa fixture/source |
| Inverno/unknown | Non presentare editor attivo o regola temporale inventata; mantenere significato del ramo documentato | Attesa fixture A |
| Scroll/footer | Header e azioni accessibili, ultima riga raggiungibile sopra footer; spazio verticale sufficiente e crescita testo | Attesa DOM/fondo PNG |
| Target/focus | Azioni almeno48 CSS px nella preview, focus visibile e ordine logico; target44pt/48dp nativi da provare successivamente | Attesa DOM |
| Dettaglio/badge | Casco pilota, valori e bonus coerenti, asset originali con significato accessibile; nessun bonus dedotto dal colore | Attesa source/A |
| Statistiche | Grafico da fixture dichiarata o placeholder esplicito, assenza non uguale zero; dati equivalenti accessibili senza leggere solo il grafico | Attesa source/A |
| Stagioni/stats-only | Stagione scelta esplicita, caricamento/errore/vuoto distinguibili, ingresso stats-only senza risultati GP inventati | Attesa source/A |

## Mappatura widget proposta, senza implementazione

- **LineupScreen / LineupSlotCard:** layout a due colonne con altezza guidata dal contenuto, categorie stabili e semantica slot/occupante; non imporre rapporto fisso che tronchi nomi ingranditi.
- **LineupSummary / SubmissionFooter:** riepilogo budget e modifiche con stato testuale; azioni separate dall’area scrollabile e inset dinamici del sistema. La tastiera, se pertinente al flusso, non deve occultare il controllo attivo.
- **RiderPicker / RiderChoiceRow:** lista categoria, identità/costo e due controlli distinti selezione/statistiche; stato scelto e indisponibilità espliciti. Evitare un’intera riga tappabile che inglobi un secondo button ambiguo.
- **RiderResultDetail / BonusBreakdown:** totale e componenti da contratto fixture, badge originali e descrizioni; non calcolare regole dal disegno.
- **RiderStats / SeasonSelector / StatsChart:** selezione stagione e stati dati separati; grafico e alternativa testuale condividono la stessa serie, con ordine comprensibile alla lettura assistita.
- **LoadState / SubmissionState:** rendere distinte attesa, dati assenti, errore, successo e incertezza; gli eventi di salvataggio resteranno da integrare/testare solo dopo autorizzazione Flutter.

Sono responsabilità di componenti proposti, non scelte definitive di package né codice applicativo. Il futuro layout nativo userà vincoli, scala testo e safe area reali; nessuna conversione automatica CSS→Dart o incorporamento WebView.

## Criterio di chiusura

Fonte e fixture finali identificate, screenshot reali verificati, misure e fondo scroll registrati, rilievi corretti o limiti dichiarati. Nessuna approvazione del gruppo desunta dalla Home; la review tecnica non sostituisce il giudizio estetico founder. La prova CSS non certifica Dynamic Type, TalkBack/VoiceOver, tastiera o comportamento Android/iOS.

## Prima lettura fixture — prima del rendering

Letti `design/group2/index.html` e `fixtures.json`; il modulo UI è ancora in costruzione. La fixture distingue 2026 con cinque metriche osservate e tre serie con `data=null`, da stagione2025 non osservata e scenario di caricamento. Non inventare un grafico a partire dalle sole medie: la preview deve segnalare che la serie non è disponibile nel riferimento. Le metriche testuali possono offrire contenuto accessibile, ma non costituiscono dati equivalenti di una curva mancante. Segnalato a UX.

Il messaggio tecnico di `noBaseline` («client esaminato») appartiene alle note di evidenza nel pannello di review, non al copy del prodotto. Segnalato prima del rendering; nessun difetto finale attribuito a source incompleto. Fixture, abilitazioni e correttezza dei conteggi sono verificate separatamente da architect A.

## Ripresa e review statica — 17 novembre 2026

`components.js` e `group2.css` ora presenti e letti integralmente. Questa sezione aggiorna il precedente stato «modulo in costruzione»; le prove browser restano in attesa.

| Rilievo / controllo | Evidenza | Esito corrente |
|---|---|---|
| B2-01 Rosa a 320 con testo grande | Container max360 cambia `.phone.large-text .roster-grid` in `grid-template-columns:1fr` | Aperto: contraddice disposizione2×3 richiesta; comunicato a UX. Preferire crescita verticale delle celle conservando2colonne, oppure registrare proposta adattiva da approvare |
| B2-02 Slot vuoto readonly | `RiderTile` disabilita empty-slot per winter/busy, non readonly | Aperto statico difensivo; fixture readonly attuale è piena. Il fallback di dati mancanti non deve rendere disponibile una sostituzione. Segnalato UX/A |
| B2-03 Creazione vuota | `LineupFooter` usa validation per disabled; createEmpty non ha validation | Da chiarire con A: Avanti attivo può essere coerente con validazione al tap, ma il listener corrente mostra soltanto nota invio. Non chiamarlo blocco reale della validazione senza review funzionale |
| Azioni picker | Button selezione e info sono fratelli nella griglia1fr/48, label info con nome pilota | Corretto staticamente; assenza sovrapposizioni e misure da DOM |
| Readonly e invio | Footer readonly privo di Salva; saving disabilita slot occupati e CTA; unknown usa Verifica formazione e blocca slot | Corretto staticamente sui casi rappresentati; comportamento backend escluso |
| Font/testo | Stack condiviso, line-height e wrapping espliciti; stress selettivo | Limite gruppo1 invariato, non certificazione scala nativa o fonte renderizzata |
| Statistiche | Tre placeholder testuali, nessuna curva inventata; cinque metriche visibili da fixture | Chiuso rilievo preventivo sui dati; non dimostra il futuro grafico popolato/accessibile |
| Badge | Immagini decorative alt vuoto affiancate a significato testuale e valore nei breakdown/metriche | Equivalenza testuale statica presente; semantica dei bonus è verificata da A |
| Copy noBaseline | Phone «Non ci sono piloti nella formazione precedente»; testo tecnico solo pannello esterno | Rilievo preventivo risolto |
| Footer e scroll | Grid header106 / area minmax0,1fr / footerauto, area overflow-y auto | Struttura adatta; servono ultime righe sopra footer e header fermo nelle PNG/DOM |

Il componente non introduce un campo modifica nome squadra: mostra il nome nel sottotitolo. Non chiedere una textbox in questa famiglia se la fonte la assegna al gruppo4/5. Il test di nome lungo riguarda la capacità del testo di crescere.

Per la consegna servono almeno rosa editor/picker/dettaglio/stats a430, stress320/390/430 mirato, fondo scorrimento editor320grande e stats, misure target e assenza collisioni. Gli stati saving/unknown/winter/readonly devono inoltre essere verificati nei controlli effettivi, non soltanto nel testo visibile. Nessuna approvazione visuale ancora attribuita a questa review.

### Prime catture e correzioni

Visionate indipendentemente `design/group2/screenshots/edit-430.png`, `pickerReplacement-430.png`, `result-430.png`: nessun clipping orizzontale visibile, azioni picker distinte, risultato e breakdown leggibili. La formazione prosegue sotto il footer; la prova del fondo resta necessaria. Le righe picker indisponibili sono attenuate e mantengono la motivazione testuale; il controllo statistiche rimane separato.

B2-01 e B2-02 corretti nel source aggiornato: tolto reflow a1colonna, slot vuoti readonly disabilitati. Chiusura visuale320grande/DOM da integrare. Il nuovo StatsChart usa serie sintetiche dichiarate per la variante dedicata, grafico decorativo e tabella equivalente apribile con caption, intestazioni colonna e riga; i grafici mancanti del riferimento2026 restano placeholder. Questa verifica è statica, non lettura assistita. La tabella condivide i valori della serie e non deriva numeri dai pixel.

## Review visiva e misure ricevute — 17 novembre

Ispezionate indipendentemente tutte le 27 catture430 iniziali: createEmpty, createSelected, edit, readonly, winter, pickerCreate, pickerReplacement, pickerLoading, pickerError, pickerEmpty, incomplete, duplicate, overBudget, twoChanges, tooManyChanges, noBaseline, saving, saved, rejected, unknown, result, stats2026, stats2025, statsOnly, statsError, statsEmpty, statsDemo. Nessun clipping orizzontale o collisione visiva osservato. Stati vuoto, errore, invio e incertezza hanno testi distinti; sola lettura non presenta Salva. Il campione grafici demo resta distinto dalle metriche osservate2026 e dai relativi placeholder.

Letti e riepilogati `design/group2/screenshots/browser-qa.json` (27stati430) e `responsive-qa.json` (42combinazioni): nessun asset rotto, overflow orizzontale o target censito inferiore48CSSpx. Le misure sono del coordinatore, non misurazioni dai pixel delle PNG scalate. Le colonne scrollTop/lastBottom della prima matrice responsive possono essere state rilevate durante animazione: **non costituiscono prova conclusiva del fondo**.

Visionate inoltre le catture320large `edit-320-large-end.png`, `statsDemo-320-large-end.png`, `pickerReplacement-320-large-end.png`, `result-320-large-end.png`: nomi multilinea e controlli distinti rimangono leggibili; griglia roster a2colonne confermata, quindi B2-01 chiuso anche visivamente. Le immagini sono uno stato reale dello scroll, senza inferire dal suffisso end che la posizione sia definitiva. Visionata separatamente `edit-320-large-final-end.png`: riepilogo totale/residuo completamente visibile sopra footer; header e azione Salva presenti.

B2-03 chiuso staticamente: listener save corrente intercetta meno di6piloti, mostra incomplete e non simula invio. La verifica funzionale/runtime rimane registrata dal coordinatore e da A. B2-02 resta corretto nel source; la fixture readonly piena non è una prova runtime di slot vuoto.

Esito sulle evidenze viste: **nessun rilievo visivo bloccante aperto**. Restano da integrare prova numerica finale del fondo e conferma funzionale; font effettivo, lettura assistita, scala nativa massima, tastiera e comportamento dispositivo non sono certificati dal browser. La copertura42combinazioni non significa27stati a tutte le larghezze. Il mapping widget precedente rimane una specifica proposta, senza sviluppo Flutter.

### Chiusura delle prove definitive

Letto `design/group2/screenshots/final-scroll-proof.json` e visionate entrambe le PNG `edit-320-large-final-end.png` / `statsDemo-320-large-final-end.png`. Editor320grande raggiunge scroll644/max644; fondo514,140045 e footer514,140015 coincidono entro l’arrotondamento subpixel. Statistiche demo320grande raggiunge1294/max1294; fondo574,819946 prima del footer574,820007. Nessun contenuto finale occultato rilevato; header e azioni restano distinti dallo scroll.

Il coordinatore conferma inoltre prova runtime createEmpty→Avanti→validazione incompleto/inibizione; sostituzione e ripristino; infoPedro→stats-only senza UltimoGP né datiIzan; stagione2025 conserva Pedro/stats-only in caricamento e Back ritorna al picker con24,1crediti. Questi sono esiti runtime comunicati dal coordinatore; la review indipendente qui svolta riguarda source, JSON e screenshot. Parità dettagliata nella review A.

**Review gruppo2 chiusa senza rilievi bloccanti sulle evidenze elencate.** Rimangono i limiti dichiarati di font effettivo, accessibilità nativa e copertura campionata; non sono presentati come prove superate. La consegna può essere sottoposta al founder per giudizio estetico. Nessuna approvazione automatica di gruppi successivi o avvio Flutter.

## Micro-review R4 — risultati gara a linea, 18 novembre 2026

Richiesta founder: grafico risultati gara a linea come crediti, marker1°oro/2°argento/3°bronzo,0 o n.d.rosso, altre posizioni blu. Verificato staticamente il ramo `StatsChart` per position: linea, coordinate con1°in alto e0/null in basso oltre la posizione massima, marker e label coerenti; serie demo contiene anche0. Legenda testuale e tabella condividono la serie, con ordinali/n.d., senza affidare il significato solo al colore. Nessuna modifica UI del reviewer.

Visionata [results-line-r4-430.png](../../design/group2/screenshots/results-line-r4-430.png): entrambi i grafici a linea, sette marker risultati e rispettive etichette leggibili, legenda e controllo dati visibili, nessuna collisione o clipping osservato. Il coordinatore conferma markerfill/labels7 e overflow0 nel DOM. **Micro-review chiusa senza rilievi bloccanti a430.** Non estendere questa singola prova a nuove verifiche320/native; limiti della review precedente invariati.
