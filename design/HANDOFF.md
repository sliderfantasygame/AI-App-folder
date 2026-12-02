# Handoff gruppo 1 — Home locale

Versione 6 novembre 2026. Solo design. Nessuna autorizzazione allo sviluppo Flutter e nessun contratto API definitivo derivato dalle fixture.

## Ruolo dell'anteprima per lo sviluppatore Flutter

La galleria web locale è il riferimento di design utilizzabile dall'agente sviluppatore Flutter. Non è soltanto un'immagine: HTML/CSS e componenti descrivono struttura, misure, spaziature, ruoli tipografici, adattamenti e stati; token, fixture e asset separati completano il materiale di handoff. Usare insieme tutti questi elementi, non dedurre il comportamento dal solo screenshot.

| Materiale persistente | Uso nella futura implementazione |
|---|---|
| tokens.json / tokens.css e stili condivisi | Ricavare tema, colori, tipografia, spaziature e misure semantiche Flutter. Verificare quali valori sono già consumati dal CSS e quali sono specifiche documentate. |
| components.js / home.css / gallery.css | Ricostruire responsabilità dei componenti e layout adattivo mediante widget Flutter; non tradurre meccanicamente ogni proprietà CSS. |
| fixtures.json e contratto funzionale | Riprodurre scenari di verifica; distinguere dati dimostrativi dai modelli e dalle regole del backend reale. |
| Asset originali e manifest | Riutilizzare logo, badge e tracciati corretti senza ridisegno; mantenere separate le illustrazioni demo e la loro provenienza. |
| Screenshot verificati e stato approvazioni | Confrontare il rendering Flutter con le tavole approvate, alle dimensioni e condizioni documentate. |

L'app dovrà essere implementata con widget Flutter: l'HTML non diventa una WebView e nessun convertitore automatico sostituisce ricostruzione e verifica. Font effettivi, gesture, scrolling, accessibilità, safe area e comportamenti iOS/Android richiedono collaudo nel futuro ambiente nativo. Le limitazioni riportate sotto restano valide anche dopo approvazione estetica.

Tutti i materiali sono salvati nel workspace. Chiudere la scheda o arrestare il server locale non elimina le tavole: per consultarle si riavvia la galleria dalla cartella del progetto. Nessuna dipendenza dalla sessione browser o da un file Figma remoto.

Questa funzione dell'anteprima è confermata dal founder nella conversazione del6novembre2026; non costituisce ancora autorizzazione ad avviare Flutter.

## Componenti

| Componente DOM | Responsabilità | Contratto adattivo |
|---|---|---|
| BrandHeader | Logo originale e status illustrativo. |106px nel campione; statusbar nativa futura non va duplicata. |
| TeamHero | Nome squadra/lega e illustrazione moto su pista. |206px riferimento; nome rimane testo, arte separata. Variante testo grande da collaudare. |
| GrandPrixCard | Identità circuito, stato e CTA. |Minimo74px riga identità, altezza cresce con testo; nessuna riga secondaria forzata a una sola linea. |
| ActionButton | Azione primaria/risultati/disabilitata. |Minimo48px; descrizione attesa può aumentare altezza. Disabled vero. |
| RiderScoreRow | Rank della lista, casco, nome, badge pertinenti, totale. |Minimo68px; testo può andare a capo, punteggio non si comprime. Nome accessibile include rank e badge. |
| ResultSection / StateMessage |Ready, waiting, empty, loading, error. |Non trasforma un errore in lista vuota. Loading non mostra0punti o azioni abilitate. |
| BottomNavigation |Cinque destinazioni, Home selezionata. |Riga fissa inferiore88px incluso margine illustrativo;5target almeno48px. |
| HomeScreen |Assembla il contesto stato/squadra/circuiti/risultati. |Grid header/scrollarea/tabbar; vero overflow verticale centrale. |

## Dati

`team.id` serve a identificare il contesto, non il nome. `circuits` separa paese/nome/flag/outline. Ogni risultato mantiene ID, totalevisualizzato, quota gara, breakdown, flag e badge. Le immagini dei caschi sono illustrazioni generiche; il testo distingue i piloti. Il componente non usa un casco come immagine squadra.

`next.status` e `next.editable` non sono sinonimi: live ha editablefalse e Visualizza abilitato. Il precedente può restare non calcolato dopo la fineGP. Countdown è testo demo, mai autorizzazione. Per le regole esatte e i limiti consultare `docs/design-local/GROUP1_FUNCTIONAL.md`.

## Routing dimostrativo

Le azioni scrivono una spiegazione nel pannello esterno, non simulano salvataggi o aprono altreviste. Modifica/visualizza → gruppo2; dettagli pilota → gruppo2; risultatiGP → gruppo3; tab e selettore lega restano destinazioni dichiarate. La testata “Punteggi ultimo GP” ha un chevron decorativo e non è interattiva: il sorgente non documenta una sua azione. Solo le righe pilota aprono il dettaglio.

## Font, contrasto e accessibilità

Non imporre Inter perché appariva nel vecchio Figma. Lo stack browser approvato è preservato e il font effettivo resta da confermare con uno strumento che esponga il font renderizzato. Ricreare i ruoli tipografici nel futuro Flutter, verificando iOS/Android mediante screenshot e testo lungo, non copiando soltanto fontSizeCSS.

MainBlue e mainPurple originali sono immutati. Il testo scuro sopra i colori di marca e bianco sopra verde semantico scuro deriva dalla baseline approvata e dal controllo contrasto precedente. Verificare tutte le combinazioni effettive nella reviewB; i badge colorati hanno testo alternativo, non sono l’unico canale informativo.

Target48px condiviso nella preview, distinto dalla raccomandazione44pt iOS/48dpAndroid. La scala spaziature è scelta Slider. Il controllo “testo ingrandito” non certifica DynamicType,200% uniforme, TalkBack/VoiceOver o contrasto aumentato. Safearea e keyboardinsets saranno valori runtime, non costanti430×956.

## Criterio di consegna

Chiudere screenshot/verifica dei 10 stati,320/390/430 e stress test; registrare font/evidenze e rilievi indipendenti. Presentare al founder le varianti concrete. Nessuna approvazione globale da screenshot esistente e nessun avvio automatico del gruppo2.

## Varianti aggiuntive della stessa Home

`afterLastGP` mostra solo il precedente calcolato e i risultati, senza inventare un prossimo GP. `liveCreated` aggiunge un avviso inline tra hero e card: testo da Localizable.strings riga 141, condizione documentata da A (creationDate successiva allo scheduled del GP). La fixture usa dati temporali dimostrativi, non la data odierna. Il testo aumenta naturalmente l’altezza scorrevole; non blocca Visualizza.


## Correzione Home — 30 novembre 2026

Il founder richiede che la Home mostri la moto scelta per la squadra, coerente con creazione e modifica stile. La grafica degli asset nativi schematici, provata nella revisione del 30 novembre, non è approvata: il founder ha interrotto il controllo e richiesto un’alternativa. Non trattare quella revisione né i relativi screenshot come nuova baseline estetica. La logica è confermata, la nuova famiglia grafica è in proposta.

Fonte Swift verificata da architect A: GetUserTeamsUseCase legge teamMotoImagePath; LoadHomeUseCase carica teamMotoImagePath e produce teamMotoImage; HomeViewController/HeaderHomeTableViewCell la mostrano. Il fallback Home è UIImage vuota, distinto dal fallback rosso dell’editor. La fixture locale team.moto è un identificatore di presentazione, non un nuovo campo Firestore. Valori colore esistenti: moto-red/blue/green/orange/yellow; mantenere compatibilità con path e identificatori esistenti usando un resolver asset condiviso, senza migrazioni silenziose.

La proposta alternativa separata usa una moto sportiva dettagliata senza pilota. Il master blu generato è in assets/design-proposals/moto-sport-v1/moto-blue.png, non sostituisce gli originali e non è ancora approvato. La board design/proposals/moto-sport-v1.html mostrerà lo stesso asset in Home, creazione e modifica squadra. Si valuta prima questo stile; le altre quattro tinte coerenti saranno prodotte dopo approvazione. La preview non trasferisce né salva una scelta di squadra reale. SVG neutro della precedente prova è proposta UX, non comportamento Swift certificato. Gli hash G6 del 28 novembre restano un’istantanea storica precedente a queste revisioni.


30 novembre, ultimo feedback: direzione moto sportiva approvata; sfondo Home richiesto = garage/box, sostituisce la pista decorativa. Il tracciato nelle card GP rimane invece l’asset del circuito. Garage comune separato dalla moto della squadra; nessuna modifica al modello dati. Proposal aggiornata in design/proposals/moto-sport-v1.html; altre quattro tinte da completare, Flutter non avviato.


Ultimo riscontro, 30 novembre: Home con garage fotografico rifiutata. Lo stile della moto resta valido per creazione/modifica; Home in confronto con tre direzioni in `design/proposals/home-directions-v2.html`. Un solo colore squadra deve coordinare tutti gli asset; se si sceglie la direzione dinamica, include anche tuta/casco del pilota illustrativo. Non adottare il precedente garage come requisito finale.


## Approvazione Home A — 1 dicembre 2026

Il founder sceglie esplicitamente la proposta A, con il vincolo che segua il colore scelto nella creazione squadra. Il default Home locale torna quindi alla scena dinamica su pista; moto, tuta e casco condividono la tinta squadra. Mapping esplicito: moto-red→rider-red.png, moto-blue→rider-blue.png, moto-green→rider-green.png, moto-orange→rider-orange.png, moto-yellow→rider-yellow.png, cartella assets/design-proposals/home-directions-v2. Non usare filtri globali che ricolorino bianco/nero, pelle, metalli o UI. Colore assente/non valido: fallback neutro distinto, nessuna scelta rossa implicita.

La Home Flutter dovrà leggere la squadra attualmente selezionata e il valore persistito teamMotoImagePath (oppure il corrispondente modello normalizzato), non il colore dell’ultima schermata aperta o una costante. Creazione salva la scelta esistente; una successiva modifica stile confermata aggiorna la stessa scelta; al riavvio/cambio lega-squadra la Home rilegge quella squadra. Moto sportiva senza pilota in creazione/modifica, illustrazione dinamica in Home: rappresentazioni diverse dello stesso colore, senza nuove preferenze per pilota o casco e senza nuovi campi backend.

Nelle tavole team.moto è solo un viewmodel demo, query moto è un override di review esterno; non dimostrano persistenza G4→Home né lettura Firebase. Le altre quattro tinte della moto sportiva senza pilota restano un’attività asset distinta: non sostituirle con quelle dinamiche dentro l’editor. La scelta A non avvia Flutter. Baseline storica docs/figma immutata; nuova approvazione prevale per la hero Home. Le alternative B/C e il garage fotografico rimangono archiviati, non requisiti finali.
