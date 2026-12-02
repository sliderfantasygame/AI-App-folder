# Ricerca UX — Leghe Fantacalcio, FantaLab e Apple HIG

Raccolta: 30 ottobre 2026. Richiesta: ispirazione prima dei prossimi concept. Consultato errori.md. Solo fonti ufficiali; nessun accesso agli account dei prodotti di riferimento, nessuna copia di asset, nessuna modifica all'app o a Figma.

## Direzione ricevuta dal founder

Base concept 01 chiara/editoriale; caschi del concept 02, senza volti; box circuito del concept 02 adattati al tema chiaro. Logo e mainBlue/Purple rimangono invariati. Le proposte sotto affinano la presentazione delle funzioni attuali; non autorizzano nuove regole di gioco né feature Road 2027.

## Evidenze ufficiali e limiti

### Leghe Fantacalcio

La presentazione ufficiale descrive nello stesso prodotto formazione, classifiche, calendari, statistiche e gestione di più leghe. La scheda dell'editore sull'App Store descrive ricerca e filtri dei calciatori per nome, ruolo, squadra, disponibilità e quotazione; grafici/statistiche per calciatore; informazioni contestuali alla formazione fra i contenuti premium. Questo dimostra un'impostazione funzionale che porta i dati vicino alla scelta della formazione; non dimostra che ogni dettaglio dell'interazione sia appropriato a Slider. Fonti: [pagina prodotto](https://www.fantacalcio.it/app-leghe-fantacalcio-serie-a-enilive), [scheda ufficiale App Store](https://apps.apple.com/it/app/leghe-fantacalcio-serie-a/id977629806).

**Interpretazione per Slider:** rendere leggibile il contesto di lega e GP prima delle azioni; avvicinare i dati del pilota alla selezione, conservando la separazione fra consultare e sostituire. Le funzioni calcistiche di mercato/asta, moduli, panchina, switch e premium non entrano nel perimetro Slider.

### FantaLab

La descrizione ufficiale App Store presenta preparazione per fasce e slot, budget, una dashboard per controllare selezioni e crediti e una scheda informativa ricca per atleta. Descrive grafici e rendimento stagionale, oltre a strumenti di confronto e consigli. È una dichiarazione del produttore: non è stata effettuata una prova del prodotto. Fonte: [FantaLab Manager — App Store](https://apps.apple.com/it/app/fantalab-manager-fantacalcio/id6450352620).

**Interpretazione per Slider:** dare priorità a numeri decisionali e stato della rosa; ordinare il dettaglio pilota dal riepilogo agli approfondimenti, usando soltanto campi già supportati da Slider. Non importare indici predittivi, comparatori, consigli AI, fasce di asta o metriche calcistiche.

**Limite delle fonti:** il sito [fantalab.it](https://www.fantalab.it/) restituisce al lettore web una pagina che richiede JavaScript. Per la verifica visiva sono state poi aperte entrambe le schede App Store in Chrome e ispezionate realmente le prime cinque anteprime, parte superiore e inferiore. Non sono stati provati i flussi dentro le app. Non si usano recensioni degli utenti come evidenza ufficiale.

### Verifica visiva delle anteprime ufficiali

**Leghe Fantacalcio — visto:** nelle anteprime 1–2, formazione disposta sul campo verde, ritratti e nomi vicini, intestazione blu e area azioni chiara sottostante; nella 3, selettore di contesto in alto, controllo a segmenti e grafico in card scura; nelle 4–5, righe chiare con risultati allineati e griglia di video. Sono composizioni promozionali, alcune inclinate, non screenshot di una sessione controllata. Fonte: [galleria App Store Leghe](https://apps.apple.com/it/app/leghe-fantacalcio-serie-a/id977629806).

**FantaLab — visto:** galleria viola con accenti luminosi; anteprima 3 con lista compatta, identità a sinistra e prezzo/budget allineati a destra; anteprima 4 con identità atleta dominante in alto, sezioni, valore in evidenza e metriche in piccoli riquadri vicino a una heatmap; anteprime 1–2 più illustrative. Fonte: [galleria App Store FantaLab](https://apps.apple.com/it/app/fantalab-manager-fantacalcio/id6450352620).

**Deduzione progettuale, non osservazione di Slider:** separare identità, riepilogo e approfondimento; usare allineamenti per confrontare i numeri. Per Slider questo si traduce nel tema chiaro scelto, con caschi originali e griglia 2 × 3, non in campo da calcio, volti, verde/viola dei competitor, heatmap o moduli calcistici. La densità informativa osservata va ridotta ai soli dati attuali. Le anteprime non permettono di dedurre gesture, dimensioni dei target o accessibilità delle app concorrenti.

### Apple HIG e indicazioni di design

- **Navigazione:** la tab bar serve a passare tra sezioni principali e preserva lo stato di navigazione di ciascuna. Apple distingue queste destinazioni dalle azioni sul contenuto, raccomanda stabilità delle voci e invita a evitare destinazioni nascoste nell'overflow. Fonte: [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars?changes=l_1__4&language=objc).
- **Azioni:** rendere riconoscibile l'azione principale, limitare le azioni ad alta enfasi, usare etichette comprensibili e prevedere stato premuto e feedback di caricamento. Target generale di almeno 44 × 44 pt per i controlli su piattaforme Apple; la prominenza non richiede pulsanti di dimensioni incoerenti fra loro. Fonte: [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons?changes=la_11).
- **Colore:** significati coerenti, contrasto sufficiente, nessuna informazione essenziale affidata solo al colore. Le varianti d'aspetto/accessibilità vanno considerate anche usando colori personalizzati. Fonte: [Color](https://developer.apple.com/design/human-interface-guidelines/color?changes=latest_major%2Clatest_major).
- **Composizione:** contenuto principale leggibile senza zoom o scorrimento orizzontale; controlli vicini a ciò che modificano; allineamenti e spaziatura per chiarire le relazioni; immagini senza deformazioni. Fonte: [UI Design Dos and Don'ts](https://developer.apple.com/design/tips/).

Le HIG sono indicazioni per le piattaforme Apple. Il futuro Flutter Android richiederà un controllo specifico dei comportamenti Android: non si assume che una copia della navigazione iOS basti. Nessuna scelta di framework o implementazione deriva da questa ricerca.

## Proposte per i prossimi concept — da validare, non feature approvate

### Modifica lineup

1. Intestazione breve con squadra, lega e GP; riepilogo dei crediti sempre facilmente reperibile. Se mostrato, il limite cambi deve provenire dalla regola effettiva, non dalla memoria della scheda pubblica.
2. Sei posizioni, due per MotoGP/Moto2/Moto3, raggruppate con titoli espliciti. Caschi originali senza volto affiancati a numero e nome: il casco non deve essere l'unico identificatore.
3. Informazioni necessarie alla scelta vicino al pilota, usando solo dati attuali verificati: nome, numero, categoria, valore e statistiche disponibili. Prima di aggiungere filtri ulteriori, censire quelli già presenti; quelli osservati nei competitor non sono automaticamente requisiti.
4. Distinguere ingresso nel dettaglio pilota dall'azione di sostituzione. L'azione “Salva” è il riferimento finale del flusso attuale; prevedere visivamente stati di modifica, invio, conferma ed errore, poi validarli contro il comportamento concordato.
5. Trattare finestra chiusa/in gara come uno stato esplicito, con motivo leggibile. Non basta desaturare un pulsante. Il tour già distingue formazione modificabile e sola lettura, ma non certifica tutti i casi limite.

### Dettaglio pilota

1. Identità compatta: casco, numero, nome e categoria. Nessun ritratto e nessun marchio copiato dal prodotto di riferimento.
2. Riepilogo in cima con pochi valori, denominazioni e unità chiare; sotto, risultati e statistiche già presenti nella baseline Slider. Verificare i campi effettivi prima di disegnare ogni metrica.
3. Separare selezione della stagione, risultati GP e bonus/malus con gerarchie coerenti. Il menu stagione e il dettaglio punti sono già censiti; non aggiungere cronologie o confronti non disponibili.
4. Se un grafico rappresenta dati esistenti, prevedere anche valori testuali e periodo esplicito. Non inserire una curva decorativa come se fosse una statistica reale.

### Classifiche e navigazione

1. Contesto della lega in alto e voce selezionata sempre leggibile. Conservare le cinque tab confermate Home, Classifiche, Leghe, News e Impostazioni nei concept.
2. Posizione personale riconoscibile nella classifica tramite nome/etichetta e trattamento visivo; posizione, squadra e punti allineati e confrontabili. Non introdurre frecce di variazione se manca il relativo dato storico.
3. Le righe devono tollerare nomi lunghi e testo ingrandito. I caschi/avatar non devono far perdere spazio ai punti o rendere ambiguo il tap di dettaglio.
4. Stati separati per caricamento, classifica vuota e errore. Una classifica vuota non significa automaticamente zero punti per tutti; evitare dati dimostrativi presentati come reali.
5. “Salva”, “Sostituisci” o altre azioni contestuali restano nel flusso, non diventano tab. Badge e colori non devono introdurre una gerarchia di navigazione diversa fra schermate.

### Box circuito nel linguaggio chiaro scelto

Usare il circuito come contesto del GP: sagoma leggibile, nome e luogo, stato temporale e azione relativa già prevista. Fondo chiaro, tipografia scura e accenti di marca preservano la direzione editoriale. Il disegno del circuito è subordinato a data/stato/azione, senza una grande scena decorativa che spinga il contenuto fuori vista. I box non devono inventare dati tecnici come lunghezza, giri o meteo se non già nel perimetro confermato.

## Controllo dei concept prima della consegna

- Confrontare le stesse schermate e gli stessi dati, mantenendo la direzione 01 + caschi/box 02.
- Associare ogni campo alla baseline o al tour; contrassegnare gli esempi illustrativi.
- Verificare leggibilità dei nomi, numeri e budget; primarietà delle azioni; etichette di tab e stati; assenza di volti.
- Preservare logo e valori di marca originali, verificando il contrasto delle combinazioni senza inventare nuovi valori del brand.
- Preparare stati di errore/vuoto/sola lettura oltre allo stato ideale. Le immagini di concept non certificano contrasto, accessibilità o correttezza funzionale: tali verifiche restano successive.
- Nessuna feature Road 2027 viene promossa nel primo rilascio per effetto dell'ispirazione ai competitor.

## Fonti locali di controllo del perimetro

[Matrice parità](../MATRICE_PARITA.md), [tour](../TOUR.md), [baseline Swift](BASELINE_SWIFT.md), [inventario UX](../ux-sources.md). Le proposte qui sono raccomandazioni di presentazione da discutere, non nuove evidenze di funzionalità implementate.
