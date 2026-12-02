# Gruppo 1 — verifica visiva autore UX

Esaminati realmente gli8PNG430px in `screenshots/`, prodotti dal browser del coordinatore. Questa review autore non sostituisce i reviewer indipendenti A/B né l’approvazione founder delle varianti.

## 430px

- Upcoming: hero, titolo, cardGP, bandiere/tracciati originali, righe e tab mantengono la qualità della baseline. Due badge pertinenti per riga; risultati36/32 leggibili e ordinati.
- Live: Visualizza lineup è distinta da Modifica; stato verde leggibile, risultati precedente consultabili.
- Waiting: entrambe CTA grigie con spiegazione. Il pannello inferiore continua nella regione scorrevole; il taglio al bordo iniziale del viewport non è perdita del contenuto. Il DOM misura scrollHeight820/clientHeight762; verificare anche la posizione dopo scroll.
- PreviousAbsent: nessuna card precedente, sola modifica e stato lista vuota. Nessun pulsante risultati senzaGP.
- Empty: entrambe card restano, lista vuota senza falsa diagnosi.
- Loading: skeleton senza punti0 e senza CTA calendario; hero e contesto squadra sono già noti nella fixture.
- Error: messaggio distinto da vuoto eRiprova dimostrativo; nessun calendario inventato.
- NoCircuit: nessuna card o data, squadra visibile e spiegazione dedicata.

Nessun asset mancante o sovrapposizione osservata nei PNG. DOM del coordinatore: larghezza scroll430=client430; CTA48px, chip hit48px, tab55px. Il bottone della testata risultati ha target48px ma va controllata l’eventuale sovrapposizione con righe vicine nel layout finale.

## Limiti e verifiche in corso

320/390 e testo grande sono ancora in revisione alla stesura. Font effettivo non dimostrato dallo stack CSS; preservata la resa della baseline nello stesso browser. Nessuna verifica VoiceOver/TalkBack o app nativa. Nessun esito di queste immagini approva gli altri gruppi o avvia Flutter.

## Correzione 6 novembre — testata risultati

Root ha misurato target48px nella riga36px: sovrapposizione6px. La review del sorgente non supporta una nuova azione sulla testata. Rimosso il bottone e il relativo handler, conservati titolo, chevron decorativo aria-hidden e altezza36px. Non è stato introdotto un nuovo percorso. Screenshotready da ricatturare solo per questo cambiamento.

## Adattamento verificato 6 novembre

Esaminati PNG320/390normale,320/390testo grande e320testo grande dopo scroll. Nessun testo tagliato orizzontalmente; circuito secondario va a capo, nome squadra resta leggibile, header e tab restano fissi. Nel320large il punteggio scende sulla riga inferiore della card senza comprimere il nome; le due righe complete sono visibili dopo scroll. Le dimensioni maggiori delle card sono un adattamento deliberato.

`responsive-qa.json` del coordinatore non rileva overflow orizzontale per320/390/430; regioni scorrevoli con altezze maggiori del viewport quando necessario. CTA48px normale/55pxlarge e tab55px. Il vecchio target testata risultati presente nelle misure precedenti è stato rimosso, quindi non è più parte del contratto interattivo. Font effettivo e collaudo nativo restano limiti documentati.

## Due varianti aggiuntive, 6 novembre

Implementati afterLastGP e liveCreated secondo fixture e contratto A. Banner inline con testo sorgente, senza nuovi percorsi. Acquisizione e review visiva delle due varianti ancora da completare; nessuna approvazione implicita. Versione query dei moduli e CSS aggiornata per evitare che il browser mantenga il vecchio bottone nella testata risultati.
