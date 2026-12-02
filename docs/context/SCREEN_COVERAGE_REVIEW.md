# Copertura schermate per nuove immagini — revisione indipendente

31 ottobre 2026. Solo inventario e direzione delle immagini; nessun codice, Figma o database modificato. Fonti: checkout `/Users/stefano/Desktop/Slider-app`, routing LoginCoordinator/SetGameCoordinator/TabBarCoordinator e VC citati; `docs/TOUR.md`, sezione finale «Chiusura del giro ordinario». Le tabelle preliminari del tour e della matrice sono meno aggiornate: prevale la chiusura.

**Osservato** significa documentato dal tour del coordinatore, non nuovamente verificato da questo revisore. **Sorgente** significa percorso nel codice, non prova di disponibilità nel binario App Store. Non trasformare ogni stato in una nuova feature.

## Inventario per set immagini

| ID | Schermata / variante da coprire | Evidenza e limite |
|---|---|---|
| 01 | Splash e caricamento | Osservato screenshot01. Stato aggiornamento obbligatorio solo sorgente AppVersionManager. |
| 02 | Login email/password e ingresso Apple | Login/logout email osservati 29/32. Apple è entrypoint, flusso sistema non esercitato. |
| 03 | Registrazione vera | Solo sorgente SignUpViewController:76–96 (nome, cognome, email, password) e LoginCoordinator:262. **30-registration.png mostra ancora login**. Non usarla come riferimento signup. |
| 04 | Recupero password | Modulo osservato31; conferma invio/errori solo sorgente LoginCoordinator:213. |
| 05 | Verifica email / email non confermata | Alert nel sorgente LoginCoordinator:178–209, non pagina dedicata verificata. |
| 06 | Scelta campionato: generale, nuovo, esistente | Sorgente SetGameCoordinator:80–104 e ChooseChampionshipViewController. Tour entrato direttamente in creazione squadra. Includere variante tooltip stagione iniziata. |
| 07 | Nuovo campionato | Modulo osservato11, invio non eseguito; ingresso onboarding e tab Leghe. |
| 08 | Adesione campionato esistente | Modulo osservato12; credenziali errate/esito non esercitati. |
| 09 | Creazione squadra: nome/logo/moto | Osservata02/03. Procedi è ultima riga scrollabile, non pulsante fisso. Upload e validazioni non esercitati. |
| 10 | Creazione formazione: sei slot vuoti e compilati | Osservata04/05; 120 crediti, residuo1,5 della squadra test. Non rendere questi numeri invarianti globali. |
| 11 | Selezione pilota per categoria | Flusso esercitato per creare squadra, ma nessuna screenshot dedicata elencata nel tour. Sorgente RidersModalViewController `.standard`: saldo, lista, pilota corrente separato quando presente, accesso statistiche. |
| 12 | Modifica formazione | Aperta prima GP07; salvare cambi non esercitato. Distinguere slot occupato, sostituzione e riepilogo crediti/limite due. |
| 13 | Formazione durante GP, sola visualizzazione | Osservata33; nessuna azione Salva. Non illustrare una sostituzione abilitata. |
| 14 | Creazione in pausa invernale | Solo sorgente SetGameCoordinator:116, CreateTeamSecondStepViewController `.winterBreak`; impedisce scelta con alert e consente procedere senza piloti tramite quel ramo. Non inventare un editor winter attivo. |
| 15 | Home prima GP / upcoming | Osservata06. Variante apertura modifiche e variante attesa risultati precedenti da distinguere. |
| 16 | Home live | Osservata15; banner squadra creata durante GP e Visualizza formazione. |
| 17 | Home dopo GP / risultati | Risultati individuali osservati17; stati nessun GP/nessun risultato/pausa da sorgente e da pianificare. |
| 18 | Classifica generale e propria posizione | Osservata08; selettore lega presente. Non associare automaticamente tap riga a dettaglio: il codice lo abilita nel layout lastGp, non classic. |
| 19 | Classifica/risultati ultimo GP | Osservata pagina senza righe16; variante popolata è solo sorgente. Non diagnosticare il vuoto come errore. |
| 20 | Punti piloti di una squadra nell'ultimo GP | Sorgente TeamRidersResultViewController; ingresso TabBarCoordinator:578 da classifica lastGp, non osservato popolato. Variante latecomer mostra alert invece dei punti. |
| 21 | Leghe: elenco squadre e selettore | Osservata09; ingressi crea/aderisci. Cambio lega non esercitato. |
| 22 | Formazione di altra squadra popolata | Sorgente RidersModalViewController `.fromTeamsVC`, TabBarCoordinator:693. Tour ha visto solo avviso «non ha piloti»10, non lista popolata. Non confondere con punti squadra ID20. |
| 23 | Dettaglio risultato pilota | Osservato18: punti gara e bonus. |
| 24 | Statistiche pilota / selettore stagione | Osservato19/20 per 2026; menu2025 visibile ma non selezionato. Stato solo-statistiche da picker è ulteriore ingresso sorgente (TabBarCoordinator:923, SetGameCoordinator:304). |
| 25 | News feed | Osservato13, presente nella build visitata. Non eliminare per seguire vecchio DOC Drive. |
| 26 | Articolo web / caricamento / consenso editore | Osservato14. Il consenso è contenuto terzo: non riprogettarlo come funzione proprietaria Slider. |
| 27 | Impostazioni e profilo | Osservato21. Foto profilo e feedback non eseguiti. |
| 28 | Le mie squadre | Sorgente TeamsListVC con userLeagues valorizzato; TabBarCoordinator:341 apre questa lista prima dell'editor. Tour non ha screenshot distinto della lista. Non saltare la selezione squadra nel nuovo set. |
| 29 | Modifica nome/logo/moto squadra | Osservata22; invio non esercitato. |
| 30 | Sheet selezione colore moto | Sorgente EditTeamInfoViewController:159 / EditMotoColorPageSheetVC. Non confonderlo col carosello della creazione. |
| 31 | Gestione leghe: membro e amministratore | Osservata23 con Generale grigia. Il codice usa confronto adminUserId, **non il nome Generale**, per bloccare tap/swipe (UserLeaguesListVC:143–177). Variante admin solo sorgente. |
| 32 | Squadre amministrate nella lega | Sorgente TabBarCoordinator:1064 e TeamsListVC senza userLeagues: non apre editor al tap; azione swipe presente. Non rappresentarla come identica a Le mie squadre. |
| 33 | Informazioni | Osservata24; include accessi a privacy, termini, crediti, eliminazione account. |
| 34 | Crediti/attribuzioni | Osservata25; pagina nativa SwiftUI. |
| 35 | Regolamento, privacy, termini | Osservati28/26/27; contenuti web distinti con contenitore comune. Non inventare una riscrittura del testo legale. |
| 36 | Feedback / composer sistema | Entry osservato in impostazioni; invio non esercitato. SettingsViewController:88–103 usa MFMailComposeViewController, oppure alert se canSendMail=false. Nessun form proprietario da inventare. |

## Stati trasversali da includere nelle tavole di copertura

- Input vuoto/errato, password e focus tastiera; caricamento e messaggio di errore di rete come stati, non schermate di navigazione nuove.
- Crediti insufficienti, pilota duplicato, formazione incompleta, oltre due cambi: fonti CreateTeamSecondStepViewController:431–468. Evidenziare che sono regole client censite, da convalidare col backend.
- Selezione pilota già in formazione: RidersModalViewController:131 separa pilota corrente dalla lista e ricalcola il credito visualizzato includendone il valore; non interpretarlo come denaro aggiunto persistente.
- Attesa risultati precedenti: pulsante modifica con alpha/guard; proposta UX di spiegazione leggibile deve restare etichettata come proposta.
- Nessun pilota altra squadra, risultato vuoto e latecomer sono tre esiti distinti.
- Eliminazione account ha conferma nel flusso informativo; swipe eliminazione squadre/leghe nei VC letti avvia l'operazione e ripristina la riga su errore, senza conferma esplicita in quel handler. Se il redesign aggiunge conferma, dichiararla proposta da approvare, non stato attuale osservato. Nessuna eliminazione da eseguire per acquisire immagini.
- Richiesta permesso notifiche è sistema iOS, osservata e rifiutata; ricezione push non provata. Picker foto e accesso Apple sono superfici sistema da distinguere dalle immagini proprietarie.

## Winner: mantenuta per conferma founder del 31 ottobre

Il founder ha confermato il 31 ottobre che Winner va mantenuta e ridisegnata, governata da Firestore. Questa decisione supera la precedente esclusione e i riferimenti storici contrari. Aggiungere **ID37 Winner / vittoria campionato** al set principale. Rimane non osservata nel tour: la conferma prodotto non equivale a nuova prova runtime. Condizioni esatte, dati e azioni sono in `WINNER_REVIEW.md`; nessuna immagine generata costituisce prova di esecuzione.

## Indicazione per la produzione delle immagini

Usare gli ID come checklist di copertura: prima schermate base, poi varianti/stati coerenti. Le immagini non devono affermare che ogni stato sia già visto in produzione. Conservare logo, mainBlue e mainPurple secondo vincolo founder. Indicare in un indice quali immagini derivano da tour, quali da codice e quali contengono proposte UX; evitare di nascondere i percorsi mancanti dentro quattro sole home con stile diverso.

Il livello di fedeltà funzionale degli ID06/14/19 popolata/20/22 popolata/28/30/31 admin/32 richiede ancora verifica runtime o conferma prima delle tavole Figma definitive. Per le proposte di immagini è possibile illustrarli come ricostruzioni basate sul sorgente, chiaramente etichettate.
