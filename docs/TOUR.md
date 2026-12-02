# Tour dell'app — stato effettivo

Aggiornato il 30 ottobre 2026. **Giro ordinario concluso; collaudo funzionale completo ancora da svolgere.**

## Ambiente e autorizzazioni

Checkout `/Users/stefano/Desktop/Slider-app`, HEAD `c7a244614c9a689081f02d0a52923a43abb0de0d`, versione configurata 2.0.6 build 1. Modifiche locali preesistenti al progetto/Pods preservate. Simulatore iPhone 17, iOS 26.4. La corrispondenza esatta con il binario App Store non è certificata.

Founder ha autorizzato esplicitamente il percorso dell'account test già registrato sul database attuale, incluse scritture automatiche e creazione della squadra Pordenone. Nessuna modifica amministrativa al database. Credenziali solo nella conversazione, non nel rapporto.

## Evidenze osservate

- 29 ottobre: Xcode apre il progetto; Run avvia il tentativo, ma il debugger fallisce con `attach failed — Not allowed to attach to process`.
- L'app è installata e mostra splash con logo Slider su fondo bianco. Screenshot `screenshots/01-launch.png`.
- Avvio manuale dall'icona tentato il 29 ottobre; sessione interrotta prima di osservare il seguito.
- 30 ottobre: simulatore riaperto, avvio iOS completato; app trovata tramite ricerca Spotlight e aperta dall'icona. Dopo splash raggiunta direttamente creazione scuderia con sessione persistente, poi confermata dal founder come account test prima delle mutazioni.
- Modulo scuderia: header blu con Slider e bandiera, nome, logo predefinito modificabile, carosello moto con rossa selezionata e pulsante Procedi in fondo. Screenshot `screenshots/02-create-team.png`. Scroll tramite azione accessibile Scroll Down funziona; tentativi con drag/scroll coordinate non hanno cambiato la vista.
- 30 ottobre, aggiornamento riferito dal coordinatore: il founder ha confermato che la sessione persistente appartiene all'account di test. Non è stato necessario un nuovo login.
- Compilato il percorso di creazione con nome Pordenone e selezionati sei piloti. Budget iniziale osservato: 120 crediti; costo totale selezione: 118,5; residuo: 1,5. Screenshot della selezione vuota: `screenshots/04-roster-empty.png`; formazione selezionata: `screenshots/05-roster-selected.png`.

| Pilota selezionato | Crediti |
|---|---:|
| Pedro Acosta | 22,6 |
| Ai Ogura | 22,3 |
| Barry Baltus | 16,5 |
| Tony Arbolino | 15,4 |
| Marco Morelli | 18,1 |
| Alvaro Carpe | 23,6 |

Il coordinatore ha premuto Avanti per inviare il salvataggio. Dopo lo spinner è stata raggiunta la home, che mostra **Pordenone nella lega Generale con 1,5 crediti residui**: creazione riuscita confermata nell'app, screenshot `screenshots/06-home.png`. La formazione è stata riaperta e mostra i sei nomi selezionati e lo stesso residuo, screenshot `screenshots/07-lineup.png`. Non è stata effettuata una verifica amministrativa diretta del database.

La classifica mostra Pordenone in posizione 937 con zero punti, screenshot `screenshots/08-standings.png`. Sono dati osservati in questa sessione, non valori attesi invarianti. È comparsa la richiesta di permesso notifiche, rifiutata per il tour: funzionamento push non verificato.

Nella sezione leghe è stata osservata la lista Generale con accessi a nuova lega e adesione, screenshot `screenshots/09-leagues.png`. Aprendo i primi due team, giannelli e Pass Factory Gp, è apparso l'avviso «non ha piloti», screenshot `screenshots/10-team-empty-alert.png`: la causa non è determinata e non è stata attribuita a un difetto o ai dati senza verifica. I moduli nuova lega e adesione sono stati aperti senza inviarli, screenshot `screenshots/11-new-league-form.png` e `screenshots/12-join-league-form.png`.

Il feed News è stato caricato, screenshot `screenshots/13-news.png`: la sezione è quindi presente nella build visitata, contrariamente all'indicazione del vecchio DOC Drive di ometterla. È stato aperto un articolo; all'ultimo aggiornamento la webview è ancora in attesa e il caricamento dell'articolo non è confermato. La corrispondenza della build visitata con la versione App Store resta da certificare.

Questi aggiornamenti documentano le osservazioni riferite dal coordinatore; nessuna interazione UI svolta dall'agente che aggiorna il rapporto.

## Copertura da completare

| Percorso | Stato |
|---|---|
| Splash/avvio | Superato con avvio normale dall'icona |
| Login account esistente | Nuovo login non eseguito; sessione persistente confermata dal founder come account test |
| Adesione/creazione lega | Generale osservata; moduli nuova lega e adesione aperti senza invio |
| Squadra Pordenone e scelta piloti | Creazione riuscita confermata dalla home Generale e dalla formazione riaperta; sei piloti e 1,5 crediti residui |
| Home e selezione lega | Home con Pordenone in Generale osservata; cambio lega non verificato |
| Formazione e mercato | Formazione riaperta e sei piloti confermati; modifiche e mercato non verificati |
| Classifiche e dettagli squadra | Classifica osservata: posizione 937, zero punti; apertura di due team dalla lista Generale mostra «non ha piloti», causa non determinata |
| Notifiche | Richiesta permesso mostrata e rifiutata per il tour; push non verificato |
| Risultati/statistiche piloti | Non osservati |
| News | Feed caricato; articolo aperto ma caricamento webview ancora da confermare |
| Impostazioni e pagine informative | Non osservate |
| Stati stagionali/errore/vuoto | Da pianificare su ambiente dedicato |
| Eliminazione account/leghe | Non eseguire nel tour ordinario sul database attuale |

Per ogni schermata raggiunta salvare ingresso/uscita, azioni, screenshot, regole osservate, dati necessari e limiti. Non confondere i riferimenti Drive o l'analisi statica con prove runtime.


## Chiusura del giro ordinario — 30 ottobre 2026

Giro delle cinque sezioni principali concluso. Non equivale a collaudo completo di tutte le funzioni: i casi non esercitati sono elencati sotto. Nuovo login con account test riuscito; home Pordenone ripristinata (32-login-restored-home.png). App lasciata sulla home. Nessun dato amministrativo modificato.

### Evidenze aggiuntive

- 14-news-webview.png: articolo Motorsport caricato con consenso editore, non accettato. Dismissione non esposta dall'automazione; app chiusa tramite selettore app e riaperta. Persistenza Pordenone confermata.
- 15-home-live.png: GP Malaysia/Sepang in corso, pulsante Visualizza la tua lineup; diverso dalla home iniziale con countdown e modifica. 33-lineup-live.png mostra la stessa formazione senza pulsante Salva.
- 16-last-gp-empty.png: pagina Risultati ultimo GP senza righe visibili; causa non determinata. 17-home-rider-results.png contiene invece risultati individuali caricati.
- 18-rider-result.png: Izan Guevara, dettaglio 36 punti = 25 gara +10 pole +1 traguardo. 19-rider-statistics.png: statistiche 2026 caricate, medie e grafici nell'albero accessibilità. 20-season-selector.png: opzioni 2026/2025; 2025 non selezionato.
- 21-settings.png: profilo, modifica stile team, gestione leghe, regolamento, feedback, informazioni, logout; versione dichiarata 2.0.6 (1).
- 22-edit-team.png: nome, logo, moto e pulsante Modifica, nessun invio. 23-manage-leagues.png: Generale grigia; nessuna eliminazione.
- 24-information.png e 25-credits.png: menu e attribuzioni risorse. 26-privacy.png, 27-terms.png e 28-rules.png: pagine web caricate; nessun consenso/contratto accettato.
- 29-login.png: email/password, Apple, registrazione, recupero. Logout verificato. Tap Registrati non ha cambiato schermata nel tentativo osservato; 30-registration.png è ancora la login e NON è prova del modulo registrazione.
- 31-password-recovery.png: modulo recupero ispezionato, nessuna email inviata.
- Primo tentativo di nuovo login fallito per errato focus nell'automazione: credenziali finite nel campo sbagliato. Corretti i campi tramite coordinate, nuovo login riuscito; non attribuire il tentativo all'app o all'account. Nessuna schermata con campi compilati salvata nei file.

### Copertura residua

Non esercitati: registrazione completa e verifica email, login Apple, upload foto, creazione/adesione di nuove leghe, salvataggio cambi formazione, cambio stagione statistica, invio feedback, notifiche push, ruoli admin, eliminazioni, stati di rete/errore e tutte le combinazioni stagionali. Per i team esistenti senza piloti e i risultati GP senza righe manca diagnosi: conservare gli esiti come osservazioni. Queste lacune entrano nella futura matrice di collaudo, non sono automaticamente nuove funzionalità.

Il giro fornisce contesto sufficiente per proporre direzioni visive; parità completa e identità esatta del binario App Store restano da validare prima della migrazione.
