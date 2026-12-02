# Gruppo 6 — review indipendente

28 novembre 2026. Reviewer B distinto dall'autore UX. **Review tecnica locale conclusa: nessun rilievo bloccante aperto nel campione verificato; restano limiti espliciti di font, localizzazione e piattaforme native.** Nessuna UI edit, app Flutter o backend.

## Evidenze e stato

Letti skill locale, mandatoG6, COVERAGE/HANDOFF, approvazioni in DESIGN_DECISIONS e review precedenti. G2–5 risultano approvati nei successivi ingressi; Home è baseline approvata, la copertura G1 conserva testo storico in attesa delle varianti: il registro consolidato deve distinguere l'approvazione esplicita dal mero avvio del gruppo successivo. G5 approvato28novembre, G6 autorizzato senza Flutter.

Verificati23 hash del manifest storico, tutti integri. Letti tokenJSON/CSS, README di badge selezionati, proposte/flags e manifest crediti. CSS G1–5 non dichiara @font-face; font renderizzato ancora non provato. Source include molti valori colore locali fuori dai token condivisi: non è prova di incoerenza visiva, ma mapping semantico completo ancora da consolidare.

| Rilievo/limite | Stato e criterio |
|---|---|
| B6-01 font effettivo e contratto Flutter | Aperto dichiarato; computedStyle non prova font; servono evidenza renderer o scelta esplicita con confronto approvato |
| B6-02 inventario asset corrente | Manifest23 integro ma storico; attendere registro risorse effettivamente usate con provenienza e licenza nota/non documentata |
| B6-03 token famiglia | Fondazioni presenti; valori locali dei gruppi vanno mappati senza mutare look approvato |
| B6-04 bozza e crossrouting | Limite precedente G4→G2; verificare miglioramenti G6 e non dichiarare persistenza nativa |
| B6-05 Apple visuale | Placeholder testo-only noto, componente ufficiale rinviato a integrazione; non certificato |
| B6-06 adattamento | Attesa prove G6 IT/EN, nomi lunghi, keyboard, piattaforma, testo grande e scroll finale |

Handoff componenti/adattamenti in [GROUP6_PLATFORM_HANDOFF.md](../design-local/GROUP6_PLATFORM_HANDOFF.md). Nessun rilievo autorizza riprogettazione estetica automatica. Le verifiche native restano gate futuri, non ostacolo all'ispezione locale del design.

## Review indipendente integrazione G1/G3→G2

28 novembre, source iniziale letto dopo interventi A/coordinatore. ID pilota e team sono risolti nelle fixture di ingresso; totalizzazione controllata prima del dettaglio. Home mantiene casco e nome del risultato, quotazione assente resa —; G3 conserva la quotazione della propria fixture. Statistiche esterne restano vuote anziché riutilizzare Izan. Back punta a destinazioni locali e contesti enumerati; G3 ricava lega dal team riconosciuto. Nessuna persistenza app certificata.

B6-07 segnalato ad A: fallimento fetch/parse della fixture esterna collassa in risultato vuoto; deve essere distinto dall'assenza di un risultato riconosciuto. B6-08 label `fastest` chiamata Giro veloce anziché Pilota più veloce di categoria: non appare sulle fixture attuali con valore0, ma mapping da riallineare prima del riuso. Prove runtime richieste al coordinatore: HomeMarco32/Izan36, G3Pedro26/ApexIzan36, statistiche vuote, rid ignoto senza fallbackIzan e ritorni a team/lega corretti.

Adapter stress R2 letto staticamente: esecuzione condizionata a locale=en o names=long; senza opt-in nessuna fetch o mutazione. WeakMap conserva originale e rendering evitando sostituzioni cumulative. Legali, fonti, crediti e notizie esclusi; input/value, fixture e azioni non riscritti. Conteggi source/proposte/fallback esposti separatamente: è stress EN parziale, non localizzazione completa. Nessun blocker statico trovato; restano misure/rendering runtime e corrispondenza nomi/label composte da verificare.

## Verifica G6 delle prove raccolte

Letti `all-states-qa.json` (167record) e `stress-qa-final.json` (148record): nessun record con overflow, broken o small non vuoto. La seconda matrice copre37ID per4configurazioni:320grandeENlong,320grandeITlong,390normaleENlong,430grandeENlong. Non sono148 prove native né traduzioni complete.

Visionati indipendentemente35JPEG320grandeENlong, tutti gli ID salvo16/17 in attesa della correzione hero. **B6-09 aperto:** ID15 mostra titolo squadra lungo tagliato verticalmente dal contenitore hero; l'overflow esterno0 non rileva clipping interno. Segnalato UX/coordinatore per altezza fluida che mantenga baseline normale. Altri campioni mostrano crescita di righe/card e scroll: non confondere il fold iniziale con contenuto perso. Le traduzioni mancanti restano italiane dichiarate, legali e metadati non tradotti dall'adapter.

B6-07/B6-08 corretti nel source finale riletto: externalLoadError distingue catch da risultato assente; label fastest ora Pilota più veloce di categoria. Il coordinatore riferisce runtime Marco32→BackHome, Pedro26→statistiche vuote→Backfriends riusciti. Questa review verifica indipendentemente source, immagini e JSON; le interazioni restano prove del coordinatore.

Manifest consolidato `GROUP6_ARTIFACTS.json` letto:51asset osservati+31file design;82hash verificati indipendentemente e corrispondenti al momento della lettura. B6-02 chiuso come inventario osservato corrente, non garanzia di asset futuri/licenze. B6-03 censimento colori disponibile, mapping semantico Flutter resta lavoro futuro esplicito; nessuna sostituzione automatica dello stile approvato.


## Chiusura finale — 28 novembre 2026

**B6-09 chiuso:** ricatture ID15/16/17 visionate dopo correzione hero. Nome completo leggibile su più righe, illustrazione separata sotto il titolo e card successive scorrevoli. `hero-final-proof.json` attesta per upcoming/live/afterLastGP titoloBottom391,96 < heroBottom505,12 e overflow0. Visionata anche `home-default-final.jpg`: titolo corto, illustrazione e card mantengono composizione compatta; il coordinatore misura hero206 nel default430. Questa verifica completa la visione indipendente di tutti37JPEG320grandeENlong più il default430 finale. Non si pretende identità pixel tra browser e futuro Flutter.

Le righe storiche «attesa/aperto» sopra descrivono la sequenza di review; prevale questa chiusura. Stato finale:

- B6-01: font effettivo non certificato, residuo nominale dichiarato e da risolvere nel contratto tipografico prima di pretendere fedeltà Flutter.
- B6-02: inventario osservato e hash controllati; rigenerazione del manifest dopo patch CSS curata dal coordinatore.
- B6-03: token originali e censimento colori disponibili; mapping semantico completo futuro esplicito.
- B6-04: routing locale contestuale verificato nel source e runtime riferito; bozzaG4→G2 non condivisa resta limite della galleria.
- B6-05: Apple testo-only non equivalente al pulsante ufficiale finale; limite noto, niente nuova approvazione licenza necessaria per la preview.
- B6-06: prove locali167stati/148stress e37immagini completate; EN parziale, input non espansi, tastiera/safe area native e screen reader non certificati. Le prove G4 della tastiera illustrativa restano quelle dei relativi report, non nuovi test di tastiera dispositivoG6.
- B6-07/08: source corretto, errore caricamento distinto da vuoto e badge velocità denominato coerentemente.
- B6-09: clipping hero corretto e verificato visivamente/DOM.

**Esito:** pacchetto locale tecnicamente revisionato entro il perimetro dimostrato, pronto al giudizio finale founder con i residui dichiarati. L'approvazione del design non equivale ad autorizzazione Flutter, certificazione accessibilità nativa, copertura completa EN o parità backend. Nessuna UI edit del reviewer, PR remota o modifica di app/database eseguita.
