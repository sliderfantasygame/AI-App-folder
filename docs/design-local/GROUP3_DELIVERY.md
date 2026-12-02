# Gruppo 3 — consegna

19 novembre 2026. Tavole locali R2 per ID18–22/37:26scenari. Approvazione estetica founder ancora richiesta; nessun Flutter o gruppo4 avviato.

Preview: http://127.0.0.1:8965/design/group3/index.html?state=classic&width=430&review=final

## Materiale e perimetro

- [Copertura](../../design/group3/COVERAGE.md): classifica generale/propria posizione, risultati ultimoGP, punti piloti della squadra, squadre della lega, altra formazione, Winner; loading/vuoto/errore, latecomer e no-riders.
- [Handoff](../../design/group3/HANDOFF.md): componenti, misure, navigazione, asset, adattamenti e mapping futuro.
- [Contratto funzionale](GROUP3_FUNCTIONAL.md) e fixture separate; numeri demo non dati correnti.
- Revisioni indipendenti: [funzionale A](GROUP3_REVIEW_FUNCTIONAL.md), [responsive B](../design/GROUP3_REVIEW_RESPONSIVE.md). Leggere le sezioni finali R2 per gli esiti aggiornati.
- Screenshot `design/group3/screenshots/{stato}-430.png`, nove campioni320grande e due prove definitive fondo.

## Verifiche eseguite dal coordinatore

`browser-qa-final.json`:26stati430, zero immagini non caricate, overflow orizzontale o controlli censiti sotto48CSSpx. `responsive-qa-final.json`:9stati ×3larghezze320/390/430 ×2testi =54combinazioni, stessi esiti. Non equivale a26stati a tutte le larghezze né certifica accessibilità nativa.

Fondo320grande (`final-scroll-proof.json`): Winner98/98, punti squadra176/176; contenuto finale allineato prima del footer entro arrotondamento subpixel. PNG winner-320-large-final-end e teamPoints-320-large-final-end. Header/controlli di chiusura restano distinti dallo scroll.

Routing provato: selezione Generale→Lega amici in classic isola Pordenone amici210; tabLeghe preserva lega. In lastGp conserva layout, contestoIndonesia e Pordenone amici101. Propria cardlastGp→punti26/21/17/14/12/11; Backritorna. Classic non contiene azioni su card o righe. LatecomerRimonta101 mostra testo reale del punteggio minimo; focusOK ed Escapechiude. Teamvuoto mostra avviso; Apex apre rosa prezzi33,5/23,6/22,3/18,1/16,5/15,4senza controlli di modifica/info. TapPedro dichiara ID23/26punti senza aprire Izan36. Winner solaXChiudi ritorna classic nel suo ingresso diretto.

`fixture-audit.json`: totaliGP111/101 coerenti con somma risultati; sei casi della truth table Winner verificati, positivo e cinque negativi. Il renderer richiede userScore presente + flag fine stagione della prima riga + flagWinner della riga utente + flagWinner della squadra riletta. WinnerNotEligible resta classifica; non si deduce vittoria da rank1 o data.

## Correzioni e limiti

R1: propria posizione lastGp era statica; corretta inR2 senza cambiare classic. Conservata asimmetria Swift del flaglatecomer fra riepilogo proprio e lista. Integrata dicitura accessibile «La tua squadra» nella riga interattiva.

Crea/entra lega resta destinazione ID07/08 del gruppo4; dettaglio pilota è destinazione dichiarata al gruppo2. Nessun modulo duplicato, richiesta remota, mutazione flag o assegnazione premio. Monogramma per immagine squadra assente e distinzione errore/vuoto sono proposte esplicite. Coriandoli statici nella tavola: durata/riduzione movimento saranno verificate nel nativo. Font effettivo, VoiceOver/TalkBack, safe area e scalatura nativa restano limiti dichiarati.

Il giudizio estetico del founder e il successivo mandato sono separati dalla revisione tecnica. Fermarsi al gruppo3.


Chiusura19novembre: revisioni A e B completate senza rilievi bloccanti sul perimetro locale, con limiti dichiarati.


19 novembre2026: il founder approva il gruppo3 («ottimo, mi piace molto») e autorizza soltanto il gruppo4. Nessun avvio Flutter.
