# Contesto UX e fonti — Slider

Raccolta fonti: 29 ottobre 2026. Aggiornamento visivo: 30 ottobre 2026, tramite screenshot 04–14 del tour condotto dall'agente principale. Attività solo documentale; nessuna immagine o tavola Figma prodotta. Questo agente ha ispezionato le immagini, non ha interagito direttamente con l'app.

## Fonti

- [Scheda App Store italiana](https://apps.apple.com/it/app/slider-lalba-del-fantamoto/id6739732806). Il collegamento /cm fornito non è stato accessibile via web; stessa app, stesso ID, consultata nella vetrina italiana.
- [Road 2027](https://app.notion.com/p/b3c41ee0977483dfa55301ba6e2d1dd1).
- [Database Tasks](https://app.notion.com/p/3a241ee097748284a772814831553180); data source collection://a8e41ee0-9774-83d6-b8cd-0772ddd8cb1d.

## Dichiarazioni pubbliche da verificare nell'app

La scheda indica versione 2.0.6, iOS 15.6 o successivo e lingue italiano/inglese. Descrive composizione e personalizzazione del team, piloti delle tre categorie, budget in crediti, leghe private e pubbliche, classifiche, punti dipendenti dai risultati reali, fino a due cambi tra GP, valori dinamici e statistiche stagionali. La cronologia menziona News e gestione di più profili. Queste sono dichiarazioni della scheda, non una verifica del comportamento attuale o un inventario completo. Le osservazioni visive del tour sono registrate separatamente sotto.

## Roadmap: separazione dal perimetro iniziale

Il database restituisce 23 righe, tutte “Not started”, senza ulteriori pagine. Priorità sotto riportate sono quelle salvate in Notion, non le priorità del progetto concordate oggi. La richiesta del founder rende restyling e migrazione Flutter i primi due macro-task; tutte le altre voci restano successive. Nessuna nuova funzione va introdotta nella parità Flutter solo perché compare qui.

| Priorità Notion | Task | Area | Stato |
|---|---|---|---|
| 1 | [Aggiungere modalità campionato a scontri diretti](https://app.notion.com/43141ee097748215903e018af8fc7360) | Generale | Not started |
| 1 | [Aggiungere possibilità di nascondere le formazioni](https://app.notion.com/ee841ee0977482f1904c010273364ca8) | Generale | Not started |
| 1 | [Notifiche automatiche pre gp e su ogni news che viene pubblicata](https://app.notion.com/fce41ee0977482969bc2816e6bbd330a) | Frontend | Not started |
| 1 | [Possibilità di creare squadre “uniche” all’interno di una lega privata](https://app.notion.com/48341ee097748330976001667804bcf3) | Generale | Not started |
| 2 | [Aggiornamento stagione + pulizia utenti](https://app.notion.com/4b741ee097748352821181073aeee733) | Backend | Not started |
| 2 | [Info per traccia notifiche aperte](https://app.notion.com/26f41ee097748379810d8198027772ee) | Frontend | Not started |
| 3 | [Aggiungere logica per fare in modo che se un pilota si infortuna nel corso del weekend ottiene il punteggio medio](https://app.notion.com/11d41ee0977483b591f2813dfcec7c51) | Backend | Not started |
| 3 | [Aggiungere moltiplicatore punteggio x2 da usare 2 volte durante l’intera stagione + struttura lato DB + modifica al calcolo nelle classifiche](https://app.notion.com/3ba41ee0977482bdacdc81f6449ab012) | Generale | Not started |
| 3 | [Bug se pilota fa la pole e poi cade non viene aggiornata la valutazione](https://app.notion.com/0e141ee09774820c900001309c09ddf6) | Backend | Not started |
| 3 | [Limitare il numero di chiamate effettuate in lettura (cache + AI?!)](https://app.notion.com/5aa41ee0977483879752010b39b1deb0) | Generale | Not started |
| 3 | [Tenere traccia del team posseduto in ogni giornata e avere la possibilità di vedere quanti punti si sono stati fatti in ogni giornata di campionata](https://app.notion.com/79b41ee09774827fa591812c7946fac7) | Frontend | Not started |
| 4 | [Aggiungere capitano del team che dà un moltiplicatore di 1.5x del suo punteggio](https://app.notion.com/6c741ee0977483db974901b642580136) | Generale | Not started |
| 4 | [Calcolo variazione crediti pilota](https://app.notion.com/e4a41ee097748225836301e4bd078111) | Backend | Not started |
| 4 | [Trofei in stile PS](https://app.notion.com/1da41ee0977483f09e2401eae7d9b3f0) | Generale | Not started |
| 5 | [Aggiungere Ad-Mob e piano premium](https://app.notion.com/16e41ee0977483c29cc981e98888ed7f) | Frontend | Not started |
| 5 | [Creazione agenti AI: sviluppo, social, ecc](https://app.notion.com/6e641ee0977482ddbfe8813c28b748e8) | Generale | Not started |
| 5 | [Gestione funzionalità utenti premium](https://app.notion.com/6cd41ee097748243be5c01db40c706ee) | Generale | Not started |
| 5 | [GP Virtuali nei weekend dove non si corre](https://app.notion.com/e9041ee097748387a700814a26b8d6e5) | Generale | Not started |
| 5 | [Personalizzazione della home (garage, motoretta, ecc)](https://app.notion.com/edd41ee09774827dbc7e010179d73ce7) | Generale | Not started |
| 5 | [Premi basati su numero di streak: esempio a 10 una skin particolare a 50 un credito extra o uno slot in più di modifica piloti ecc](https://app.notion.com/73d41ee09774836f83a281b6a86e8613) | Generale | Not started |
| 5 | [Quiz giornaliero con streak di accesso](https://app.notion.com/09441ee097748332905e01ce917459dd) | Generale | Not started |
| 5 | [Restyling design](https://app.notion.com/f3d41ee0977482dbaf168124dd4271cc) | Frontend | Not started |
| 5 | [Trasformare l’app in Flutter o creare la versione per Android](https://app.notion.com/c3a41ee097748396978a811eac546aa9) | Frontend | Not started |

## Sezione Done nella pagina Road 2027

La pagina riporta completati dati e avatar 2026, rimozione schermata vincitore, modifiche backend e migrazione DB, Cloud Functions, modifiche di punteggio per cadute, gestione not_started come infortunati, News, controlli sui nomi e storico delta crediti. Una sotto-voce superadmin per il calcolo da app è ancora non selezionata. Questi segni di completamento sono evidenze documentali da confrontare con codice e build distribuita; non dimostrano il rilascio in produzione.

## Domande UX da discutere prima delle proposte

1. Vincolo acquisito: logo e colori mainBlue/Purple restano invariati; gli avatar possono essere valutati. Resta da definire il tono visivo entro questi vincoli.
2. Chi è il pubblico prioritario e quali difficoltà segnalano oggi gli utenti?
3. Ci sono app di riferimento o stili da evitare? Quanto può cambiare la navigazione mantenendo le funzioni?
4. Il redesign deve includere subito entrambe le piattaforme? Quali telefoni, lingue e modalità chiara/scura devono essere coperti?
5. Quali asset originali sono approvati per il riuso e dove si trovano?
6. Quali schermate o funzioni sono riservate a ruoli speciali e devono rientrare nella migrazione?

## Inventario da completare con il giro reale

Per ogni schermata: nome, ingresso/uscita, screenshot, ruolo, ambiente, dati di esempio, azioni, feedback, stato vuoto/caricamento/errore, regole e vincoli verificati, fonte e dubbi. Registrare build/versione/commit e distinguere il simulatore dalla versione App Store.

La squadra Pordenone e i piloti scelti vanno documentati solo dopo creazione effettiva. Nessuna credenziale va salvata nel contesto.

Flussi candidati da verificare, non assunti come completi: accesso/recupero, profili, creazione team e vincoli budget, selezione e cambi piloti, leghe e inviti, classifiche, statistiche, calendario, News, impostazioni e uscita. Eventi stagionali e ruoli non raggiungibili in una sessione vanno marcati non verificati, con piano di verifica.

## Passaggi successivi, solo dopo via libera

Brief visivo → proposte di stili comparabili sulle stesse schermate → scelta del founder → tavole Figma con componenti e stati → revisione UX/accessibilità → handoff → implementazione Flutter fedele alle funzioni confermate.

## Osservazioni visive del tour — 30 ottobre 2026

Consultato errori.md prima dell'aggiornamento. Fonti: immagini locali 04–14; per sequenza delle azioni, ambiente e verifiche effettuate fare riferimento a [TOUR.md](TOUR.md). Il telaio e la barra del simulatore identificano iPhone 17 / iOS 26.4: non sono elementi dell'interfaccia Slider. Queste immagini non certificano la build App Store e non documentano tutti gli stati dell'app.

| Fonte | Elementi effettivamente visibili |
|---|---|
| [04 — rosa vuota](screenshots/04-roster-empty.png) | Titolo Pordenone, sottotitolo di creazione, budget 120 crediti. Pista verticale scura con traguardo a scacchi e bordi rossi/bianchi; tre righe MotoGP, Moto2, Moto3, ciascuna con due pulsanti “+”. Azione Avanti in basso a destra. |
| [05 — rosa selezionata](screenshots/05-roster-selected.png) | Budget 1.5 crediti. Sei cerchi colorati con numero e nome: Pedro Acosta, Ai Ogura, Barry Baltus, Tony Arbolino, Marco Morelli, Alvaro Carpe. La selezione riempie gli stessi sei posti della pista; nell'immagine non sono mostrati ritratti dei piloti. |
| [06 — home](screenshots/06-home.png) | Intestazione blu con Slider; illustrazione ampia di garage e moto rossa. Pannello bianco arrotondato con selettore Generale e nome Pordenone. Card Prossimo GP con sagoma circuito, azione arancione Modifica la tua lineup e conto alla rovescia; card Ultimo GP con azione verde Mostra risultati. Navigazione inferiore con cinque icone. |
| [07 — modifica lineup](screenshots/07-lineup.png) | Stessa pista e stessa rosa di 05; titolo Pordenone, sottotitolo Modifica la tua squadra, budget 1.5. Pulsante Salva in basso a destra e Indietro in alto. La presenza di questi pulsanti non prova l'esito di un salvataggio. |
| [08 — classifiche](screenshots/08-standings.png) | Intestazione blu, selettore Generale e sezione La tua posizione. Riga Pordenone evidenziata con contorno blu, posizione 937 e 0 punti nel campione. Classifica Generale con card bianche su sfondo azzurro chiaro; posizione a sinistra, nome al centro, punti a destra. Tab Classifiche selezionata. |
| [09 — leghe](screenshots/09-leagues.png) | Due azioni estese: Crea una nuova lega in blu e Vai ad una lega esistente in viola. Selettore Generale; elenco di team con avatar circolare, nome e chevron. Presenti sia illustrazione casco sia immagine personalizzata. Tab Leghe selezionata. |
| [10 — messaggio team](screenshots/10-team-empty-alert.png) | Alert sopra la lista oscurata: titolo Errore, testo che informa dell'assenza di piloti nel team selezionato, pulsante OK. È uno stato da inventariare; l'immagine non dimostra la causa né un bug. |
| [11 — nuova lega](screenshots/11-new-league-form.png) | Parte superiore blu con scritta Slider e ingranaggi bianchi; parte inferiore bianca con angoli superiori arrotondati. Campi Nome del campionato e Password di accesso con sottolineatura; icona visibilità password, azione Copia credenziali e pulsante Crea. Nessuna credenziale inserita nell'immagine. |
| [12 — ingresso lega](screenshots/12-join-league-form.png) | Struttura analoga a 11, con icona gruppo. Campi nome e password; pulsante Let's go; testo e pulsante viola per entrare nella lega Generale. L'immagine documenta il modulo, non l'avvenuta adesione. |
| [13 — News](screenshots/13-news.png) | Elenco verticale di card bianche su azzurro chiaro, ciascuna con miniatura fotografica a sinistra e titolo multilinea a destra. Intestazione Slider blu e tab News selezionata. |
| [14 — contenuto esterno](screenshots/14-news-webview.png) | Pagina Motorsport aperta sopra l'app; dialogo dell'editore relativo a pubblicità o abbonamento. È contenuto di terzi, non una schermata di consenso progettata da Slider. L'immagine non prova accettazione del consenso né acquisto. |

### Elementi ricorrenti da preservare nell'inventario

- Gerarchia: intestazione, eventuale selettore lega, contenuto e navigazione inferiore nelle viste principali; Indietro e azione finale nelle viste dedicate.
- Informazioni operative: nome team, categoria dei piloti, numero/nome pilota, budget residuo, classifica e punti, GP e tempo residuo. Nessun vincolo di gioco ulteriore è dedotto dalla sola disposizione grafica.
- Stato e azioni: posto libero/selezionato, creazione/modifica, selezione della tab, alert informativo, moduli vuoti e apertura articolo esterno.
- Lessico osservato: “team”, “squadra”, “lineup”, “campionato”, “lega” e “Let's go”. Da censire nei futuri testi; non viene decisa ora una normalizzazione.
- Forma attuale: superfici prevalentemente chiare, azzurro di sfondo per gli elenchi, card arrotondate, pulsanti arrotondati, illustrazioni e fotografie. Queste osservazioni non impongono di conservare l'attuale composizione.

### Vincoli per il lavoro di design successivo

Logo e colori di marca mainBlue/Purple devono rimanere invariati. I valori esatti dei colori dovranno provenire dagli asset/token originali: non sono ricavati a occhio dalle immagini. Gli avatar sono valutabili, senza una decisione di sostituzione già presa. La pista, il garage, la struttura delle card e le icone sono elementi dell'interfaccia attuale osservata; non sono automaticamente vincoli di conservazione.

Le future tavole dovranno rendere verificabili la leggibilità dei nomi e dei valori, le azioni principali, i sei posti mostrati nella rosa e le relative categorie, gli stati vuoti/selezionati e i messaggi. Dimensioni dei bersagli, contrasto, ridimensionamento del testo, scorrimento e comportamento della tastiera richiedono misure o prove: non risultano verificati da questi screenshot. Le date, i punteggi e il countdown del campione non sono usati per dedurre anomalie dei dati.

Nessuno stile è proposto o scelto in questa fase. L'accessibilità e le varianti Android restano requisiti da definire e verificare nel successivo lavoro autorizzato.

