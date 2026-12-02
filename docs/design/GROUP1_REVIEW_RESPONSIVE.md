# Gruppo 1 — review responsive, accessibilità e handoff Flutter

Aggiornata il 6 novembre 2026. Reviewer mobile architect B, distinto dall’autore UI. **Review locale completata sulle evidenze elencate sotto; non certifica accessibilità nativa né approvazione del founder.** Solo gruppo 1, nessuna modifica all’interfaccia o codice applicativo. Nessuna PR: cartella di design locale. Le sezioni iniziali conservano lo storico delle verifiche; l’esito corrente è nella sezione finale.

## Evidenze disponibili al primo controllo

Letti PROMPT_DESIGN_LOCALE, HOME_APPROVATA_E_WORKFLOW, HOME_SAMPLE_SPEC, FLUTTER_HANDOFF e file `design/index.html`, `tokens.json`, `tokens.css`, `home.css`, `gallery.css`. La Home approvata rimane snapshot separato. Alla lettura iniziale `components.js`, importato da index, non era ancora presente: source in costruzione, non errore finale attribuito al designer. Le fixture sono responsabilità architect A.

## Controlli statici e prove ancora necessarie

| Controllo | Evidenza statica | Esito / verifica da completare |
|---|---|---|
| 320 / 390 / 430 | Selettore dimensioni, variabili larghezza/altezza e container query a 400/350 | Screenshot e misure overflow necessari alle tre larghezze |
| Header / scroll / tab | Grid con header 106, corpo minmax(0,1fr), tab 88; overflow-y auto sul corpo | Struttura adatta a scroll separato; verificare fondo lista raggiungibile e barre ferme |
| CTA | min-height 48, altezza auto e padding | Verificare bbox reali e testo su due righe, senza collisione chevron |
| Chip lega | button .chip min-height 32; wrapper .league-hit min-height 48 | Aggiornamento JS/CSS: wrapper ora button con data-action, min-height/min-width 48 e focus; chip interno span. Risolto staticamente, bbox runtime da verificare |
| Tab | 20% larghezza, min-height 48; etichette 9–12 | A 320 devono restare leggibili e senza collisione; controllare DOM semantico e aria-current quando JS pronto |
| Testo grande | Classe .large-text aumenta alcuni stili, flessibilità righe e wrapping | È stress test personalizzato, non prova Dynamic Type o massimo Android 200%. Annotare tale limite |
| Hero / nome lungo | Hero 206/230, nome assoluto e overflow hidden | Verificare nome lungo a 320 testo grande: altezza rigida e testo assoluto possono richiedere variante; non dichiarare clipping senza screenshot |
| Safe area | Header e fondo sono quote statiche del mock | Documentare sostituzione futura con inset OS e tastiera dinamici; non sono misure native certificate |
| Token | Brand RGBA originali e semantici separati | Coerente con handoff; CSS derivato conserva molte misure letterali, distinguere token già consumati da inventario JSON |

## Contrasto di coppie specifiche

Calcolo locale sRGB sui token solidi. Le coppie arrotondate mainBlue `#0091f7` / ink `#0b1220` e mainPurple `#ac8aff` / ink sono circa 5,70:1 e 6,98:1. Sono approssimazioni dei brand frazionari conservati nel CSS, non una conversione autorizzata dei token. Bianco / success `#087a35`: 5,46:1; muted `#53617e` / surface `#fcfdff`: 6,11:1; muted / disabled `#e8edf4`: 5,28:1. Verificare combinazioni effettive con trasparenze, gradienti, focus e asset nelle catture; questi numeri non approvano automaticamente l'interfaccia.

## Tipografia

Stack preservato: Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif. Non presente @font-face nei CSS letti. Inventario per nomi file nelle cartelle font standard trova SFNS.ttf e varianti; nessun file con nome Inter, dato insufficiente per escludere una famiglia registrata con nome file diverso. `system_profiler SPFontsDataType -json`, filtrato per famiglia Inter e famiglie SF, non restituisce famiglia Inter e conferma varie famiglie SF di sistema. Questo è un riscontro sull’inventario installato, non una lettura del font scelto dal renderer. Il computed font-family è soltanto lo stack richiesto: **font effettivamente renderizzato non ancora certificato**. Non cambiare lo stile della baseline per risolvere l'incertezza; registrare l'esito reale di Rendered Fonts se il browser lo espone. L'incertezza non impedisce le altre verifiche.

## Mappatura Flutter proposta

Shell → header + area scrollabile + bottom navigation con inset dinamici; GPCard → identità/stato/azione con variante; ResultsSection → loading/empty/error/data; RiderPointsRow → identità, badge e punti; LeagueSelector → azione con target 48. I widget dovranno usare layout a vincoli e stili semantici, non trascrivere ogni coordinata CSS. Le misure CSS restano unità della preview; font renderer, testo di sistema e superfici OS richiedono collaudo Flutter separato dopo autorizzazione.

## Prove richieste al coordinatore

1. Upcoming 430 normale, confronto con baseline approvata.
2. Upcoming 320/390 normale e 320/430 testo grande, includendo fondo lista dopo scroll.
3. Live, attesa, precedente assente, circuiti assenti, risultati loading/vuoti/errore: almeno catture rappresentative e controllo azioni coerente con fixture A.
4. Misure DOM dei target chip/CTA/tab e bounding/scrollWidth degli elementi critici; screenshot del nome lungo se previsto dalla fixture.
5. Font effettivo se accessibile; altrimenti limite esplicito senza bloccare indefinitamente il gruppo.

Questa review verrà aggiornata sulle prove concrete; nessuna vista successiva al gruppo 1 è stata avviata.

## Aggiornamento dopo consegna source JS

`components.js` presente e letto. Navigazione usa button e aria-current sulla Home; decorazioni principali aria-hidden/alt vuoto. Rilievo comunicato a UX: `RiderScoreRow` imposta aria-label con solo nome e punti, sovrascrivendo il nome accessibile derivato dai figli, compresi rank e alt dei badge. Integrare posizione/significati nel nome o in descrizione accessibile senza modificare il layout. Verifica visuale resta in attesa delle catture del coordinatore.

## Verifica indipendente delle otto catture 430

Ispezionate visivamente `design/screenshots/{upcoming,live,waiting,previousAbsent,empty,loading,error,noCircuit}-430.png` e lette le misure del coordinatore in `design/screenshots/browser-qa.json`. Nessun clipping orizzontale visibile nelle otto catture; identità, asset e gerarchia restano coerenti con il campione. Il contenuto dello stato waiting prosegue sotto il bordo dell'area scrollabile: non è classificato come difetto senza prova dell'impossibilità di raggiungerlo.

Dati browser forniti dal coordinatore: tutte le otto varianti hanno `missing=[]` e `scrollWidth=clientWidth=430`. Tutti i bottoni censiti raggiungono almeno 48×48 unità CSS: chip 90×48, CTA 380×48 (attesa 380×68), tab 82×55; risultato 398×68. Waiting ha scrollHeight 820 contro clientHeight 762. Queste misure riguardano la superficie di progetto non scalata, mentre i PNG sono catture ridotte per presentazione: non misurare i target dai pixel PNG.

Rilievo aria-label risultati chiuso staticamente: il source aggiornato include posizione, nome, punti e descrizioni badge. Non è ancora una prova su screen reader. Letto `design/HANDOFF.md`: mappatura componenti e limiti font/Dynamic Type/safe area dichiarati correttamente. Restano da verificare catture 320/390, testo grande e posizione del fondo dopo scroll; nessuna approvazione finale del gruppo in questa revisione intermedia.


## Esito finale delle prove responsive — 6 novembre

Ispezionate direttamente le cinque catture `upcoming-320-normal.png`, `upcoming-390-normal.png`, `upcoming-320-large.png`, `upcoming-390-large.png`, `upcoming-430-large.png` e la cattura dopo scroll `upcoming-320-large-bottom.png`, in [design/screenshots](../../design/screenshots). Letto il [resoconto DOM](../../design/screenshots/responsive-qa.json) prodotto dal coordinatore. Queste si aggiungono alle otto varianti a 430 normale già ispezionate: non rappresentano il prodotto cartesiano di tutti gli stati e tutte le dimensioni.

| Prova upcoming | Area scrollabile / contenuto, CSS px | Righe pilota | Esito osservato |
|---|---|---|---|
| 320 normale | 546 / 752 | 296×68 | Nessun overflow orizzontale censito o visibile; tab distinti |
| 390 normale | 650 / 762 | 358×68 | Nessun overflow orizzontale censito o visibile |
| 320 testo grande | 546 / 978 | 296×120 | Circuito su più righe, totale pilota sulla riga successiva; nessuna collisione visibile |
| 390 testo grande | 650 / 852 | 358×80 | Identità e CTA leggibili, nessun overflow orizzontale |
| 430 testo grande | 762 / 852 | 398×80 | Identità e CTA leggibili, nessun overflow orizzontale |

Per tutti i cinque casi il JSON riporta `overflow=[]` e `scrollWidth=clientWidth`. Chip lega 90×48; CTA almeno 278×48, altezza 55 nel testo grande; tab almeno 62×55. I target censiti raggiungono quindi 48×48 **unità CSS della superficie non scalata**. Le catture possono essere scalate e non dimostrano direttamente misure in pt/dp sui dispositivi.

Nella cattura 320 grande dopo scroll il fondo della seconda riga pilota è completamente visibile sopra la tabbar; header e tab restano visivamente fermi. Il coordinatore riporta inoltre `scrollTop=432/max=432`, fondo ultima riga 604, inizio navigazione 619, header top 0. Queste coordinate sono prova comunicata dal coordinatore; la verifica indipendente qui effettuata riguarda la PNG e il JSON disponibile. Il taglio parziale di una scheda al bordo dell’area scrollabile nelle catture iniziali non è perdita di contenuto.

### Rilievi e stato

- **Chip lega:** risolto nel source e verificato nelle misure: button reale 90×48, con indicazione focus. Lo span visivo interno non è il target.
- **Nome accessibile della riga pilota:** risolto staticamente includendo posizione, nome, punti e badge. Nessuna prova VoiceOver/TalkBack eseguita.
- **Sovrapposizione target testata risultati:** le misure precedenti censivano un button 48×48 in una testata normale alta 36, con sovrapposizione di circa 6px alla prima riga segnalata dal coordinatore. Il source attuale di `components.js` contiene soltanto h3 e chevron decorativo; `HANDOFF.md` conferma che questa testata non ha azione documentata. **Risolto nel source e nel controllo DOM finale:** `browser-qa-final.json` censisce `headerButtons=0` in tutti i dieci stati. I JSON precedenti conservano evidenza storica e non descrivono i target finali. La verifica della parità delle azioni appartiene alla review funzionale di architect A.
- **Font:** inventario senza famiglia Inter e stack preservato; font effettivo non certificato dal renderer. Limite documentato, non blocco della consegna delle tavole locali.

### Limiti e passaggio futuro a Flutter

Le prove coprono Pordenone e i nomi fixture: nomi squadra più lunghi, localizzazioni, massimo testo di sistema, orientamento, tastiera e superfici Android native non sono stati collaudati. Il selettore testo grande è uno stress test locale, non Dynamic Type né ingrandimento uniforme al 200%. Le etichette tab a 320 normale sono compatte; non mostrano collisioni nelle catture, ma leggibilità e scala dovranno essere verificate sul dispositivo. Non estendere l’esito a stati non rappresentati alle larghezze minori.

Per Flutter conservare il contratto componenti di [HANDOFF](../../design/HANDOFF.md): header e navigazione fuori dallo scroll centrale, inset OS dinamici, identità GP e CTA ad altezza adattiva, punteggio non compresso e riga pilota capace di andare a capo. Non replicare statusbar/home indicator illustrativi e non fissare il layout alle dimensioni del mock. Applicare la scala di sistema al testo e verificare separatamente iOS/Android, semantica e navigazione assistiva; i token solidi verificati sopra non certificano ogni gradiente o asset.

**Conclusione:** nessun difetto visivo bloccante osservato nelle catture responsive esaminate. Anche il controllo runtime sulla rimozione del vecchio target testata risultati è concluso; i limiti font e nativi restano dichiarati. Il gruppo può essere presentato al founder con queste evidenze, senza dichiararlo già approvato e senza avviare Flutter o gruppi successivi.


### Chiusura DOM e due varianti aggiuntive

Letto e verificato [browser-qa-final.json](../../design/screenshots/browser-qa-final.json): dieci stati, tutti con `headerButtons=0`, `missing=[]`, `scrollWidth=clientWidth=430` e ogni azione censita almeno 48×48 CSS px. Questo è il riferimento finale per i target; i precedenti JSON non sono autoritativi sul DOM aggiornato. Il coordinatore ha ricaricato la pagina con query distinta per evitare cache del source precedente: nessun difetto UI aggiuntivo viene inferito da quella discrepanza.

Ispezionate indipendentemente anche [afterLastGP-430.png](../../design/screenshots/afterLastGP-430.png) e [liveCreated-430.png](../../design/screenshots/liveCreated-430.png). Nessun clipping orizzontale o collisione visiva osservata; dopo l’ultimo GP rimangono scheda precedente e risultati, mentre liveCreated mostra il messaggio contestuale sopra le schede. La verifica funzionale dei testi e delle condizioni rimane nella review di architect A. Totale copertura visiva: dieci stati a 430 normale, cinque prove responsive upcoming e una cattura del fondo 320 grande. Nessun rilievo bloccante aperto su questa copertura locale.
