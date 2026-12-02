# Gruppo 3 — specifica di design

18 novembre 2026. ID18–22/37. Riferimento per futura implementazione a widget nativi, non codice da incorporare in WebView. Nessun avvio Flutter; approvazione delle nuove tavole ancora richiesta. Regole/evidenze nel [contratto funzionale](../../docs/design-local/GROUP3_FUNCTIONAL.md) e in [WINNER_REVIEW.md](../../docs/context/WINNER_REVIEW.md).

## Componenti e misure

| Componente | Responsabilità | Adattamento |
|---|---|---|
| BrandHeader / BottomNavigation | Marchio e cinque destinazioni della shell | Header106; tab88 inclusa safe area illustrativa. Tab min48; nessuna tab nei percorsi focalizzati. |
| LeagueButton / LeaguePicker | Contesto di lega e selezione | Bottone min48, nomi multilinea. Scelta preserva layout e vista di origine, non riporta sempre alla classifica generale. |
| OwnPosition | La propria squadra nella classifica | Card lavanda min190, nome25/30, posizione49/54. Cresce col testo; trofeo decorativo e scacchi non sono azioni. |
| StandingRow | Rank, immagine squadra, nome, punti | Riga min92, immagine48, rank34, punti23/28. Separatore sottile; classic articolo statico, lastGp bottone. Score può scendere su riga distinta con testo grande, senza troncamento. |
| Teams / TeamImage | Elenco squadre e identità | Card min86, immagine52. Asset mancante → monogramma fallback proposto. Nome sempre testo, non contenuto nell’immagine. |
| TeamPoints / rider-result | Punteggi pilota nell’ultimo GP | Risultati filtrati su lastRidersIDs e ordinati punti decrescenti; casco58, badge22, totale26. Target card intera. Nome accessibile include posizione/punti/bonus. |
| OtherRoster / roster-row | Formazione attuale di altra squadra | Lista con ridersIDs correnti, quotazione discendente; casco70 e prezzo21. Nessun tap o info aggiunti. Non impone la griglia dell’editor. |
| StateMessage / Alert | Vuoto, loading, errore, latecomer, no-riders | Empty/loading/error distinti. Latecomer e no-riders sono avvisi modali sulla lista, non falsi punteggi zero. |
| Winner | Vittoria condizionata | Team image132 con bordo oro, podio nativo, coriandoli statici decorativi. Unica azione X48; corpo scorrevole. Nessun premio o condivisione aggiunti. |

Contenitore grid: header, regione centrale `minmax(0,1fr)` con scroll vero, footer/tab in riga dedicata. Riferimento 430×956, prove 390×844 e 320×740. Tutti gli ultimi contenuti sono raggiungibili senza passare sotto un footer sovrapposto. Safe area e status bar sono illustrazioni del campione: in Flutter usare superfici e insets runtime.

## Navigazione e stati

Classic mostra propria posizione e righe non interattive: nessun dettaglio derivato da un chevron generato. LastGP è una vista focalizzata, raggiunta dal contesto risultati. Anche il riepilogo della propria posizione è un bottone in questo layout; classic resta statico. Per il riepilogo proprio, solo isLatecomerTeam esattamente false apre teamPoints; true o nil mostrano l’avviso. Nelle righe della lista, soltanto true mostra l’avviso, false o nil aprono teamPoints. Questa asimmetria segue il sorgente e va riconfermata nell’integrazione. Il messaggio riguarda il punteggio del peggior team della lega. La classifica non confonde questo caso con dati vuoti.

TeamPoints usa i risultati dei piloti della precedente formazione. La rosa da Leghe usa invece quelli attuali, in ordine di prezzo: i due percorsi restano distinti. La riga risultato dichiara destinazione al dettaglio ID23 con nome e punti coerenti; la preview non apre la fixture statica di un altro pilota. Le righe della rosa altra squadra non hanno interazione, secondo il callback nullo nel sorgente.

Il selettore lega conserva classic/lastGp/teams e torna con leagueId aggiornato. Le fixture sono filtrate per leagueId. Crea/entra lega dichiara i moduli condivisi ID07/08 da sviluppare nel gruppo 4, senza duplicazioni. I tab fuori gruppo dichiarano la destinazione nel pannello review; non simulano navigazioni inesistenti.

Gli alert disabilitano lo sfondo con inert, spostano il focus su OK e trattengono Tab nel dialogo a singolo controllo; Escape chiude. Chiusura/Back ripristina la vista di ingresso. Il layout e la gestione focus sono design locale da ricreare con componenti nativi accessibili, non una certificazione screen reader.

## Winner

Non dipende dalla posizione1. Richiede tutti veri: userScore presente, firstRowIsSeasonEnded, ownScoreIsWinnerTeam e refetchedTeamIsWinnerTeam. Il caso positivo è uno snapshot dimostrativo separato dalla classifica ordinaria; i dati normali non vengono falsificati per far apparire Winner. Se i guard non passano, il renderer conserva la classifica. La truth table A deve rimanere parte dei criteri di accettazione.

Testo del badge dorato proviene dal sorgente e non dimostra persistenza del premio nella stagione seguente. Niente nuovi premi, riscatto o share. Coriandoli qui statici: nel sorgente si interrompono dopo8 secondi; il futuro nativo dovrà rispettare riduzione movimento e durata, senza inferire una nuova meccanica.

## Asset, dati e accessibilità

Token mainBlue/mainPurple invariati importati da gruppo1. Il testo scuro su brand preserva le scelte di contrasto del campione approvato; la scala spaziature rimane scelta Slider. Font stack condiviso e font effettivo non certificato dal solo computedStyle.

Identità squadre: `team-mountain-demo.png` è asset generico dichiarato; monogrammi per immagini assenti sono fallback P, mai caschi. Piloti: caschi demo senza volti, nomi/numero distinguono l’identità. Badge dalla cartella Drive scelta dal founder, non dai vecchi concept. Circuito/flag originali del contesto Indonesia; podio nativo con provenienza nel README.

Tutti i totali derivano dalle fixture A, non da screenshot generati; record sintetici esplicitamente dichiarati nel pannello. Empty/error distinct sono proposte dove il client sorgente mostra entrambi come vuoto. Il Retry locale non invia richieste.

Target48px preview, separato da44pt iOS/48dp Android. Testo grande è stress personalizzato; non certifica Dynamic Type,200%, TalkBack/VoiceOver o font nativo. Nomi multilinea, punteggi non compressi, squadre con immagine non usano solo il colore per identificarle. Trofeo, scacchi e coriandoli decorativi sono esclusi dall’albero accessibile.

## Criterio di consegna

Screenshot identificabili per 26stati, prova routing selettore/tap/alert/Winner, assenza overflow/missingasset e controllo fondo a scroll terminato. Review A funzionale e B responsive separate dall’autore. La matrice e i report stabiliscono i controlli effettivamente svolti; non dedurre approvazione founder da tali test. Al termine fermarsi al gruppo3.
