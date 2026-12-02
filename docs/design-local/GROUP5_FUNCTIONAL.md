# Gruppo5 — contratto funzionale

23 novembre2026. Gruppo4 approvato con limiti dichiarati; autorizzato soltanto design gruppo5 ID25–36. Fixture `design/group5/fixtures.json`, autore architectA; UI UX; review indipendente successiva. Applicata skill locale slider-design-handoff e consultato errori.md. Nessuna esecuzione auth/mail/eliminazione, nessuna modifica Swift/backend/DB. Livelli R=riscontrato tour, C=codice, P=proposta o dato dimostrativo.

## Fonti e routing

Root sorgente `/Users/stefano/Desktop/Slider-app/Slider/Sources`; riferimenti seguenti relativi. Il checkout non certifica il servizio distribuito.

| ID | Superficie | Contratto e fonte |
|---|---|---|
|25|News|NewsViewController:30–100; TabBarCoordinator:720–751. Feed Motorsport RSS MotoGP, titolo/link/enclosure. Pull oltre -200 con guard isDataLoading svuota lista e ricarica. Errore parsing solo log nel codice; errore/retry leggibile P. Nessuna data/autore salvati nel modello letto.|
|26|Articolo|NewsViewController:73–87 presenta UIHostingController WebViewer modale; URL article.link. Consenso/contenuto editore non UI Slider. SwiftUIWebViewer WKWebView carica URL senza gestione errore esplicita. Toolbar/retry locale P.|
|27|Settings/profilo|SettingsViewController:88–103,115–229. Foto, modifica stile, gestisci leghe, regolamento, feedback, info, logout, versione/build runtime. Nessun editor nome/email/account in questa schermata. TabBarCoordinator:298–339 aggiorna foto immediatamente e rilegge user; non c'è Salva profilo.|
|28|Mie squadre|TabBarCoordinator:341–373 e TeamsListVC:157–235. userLeagues valorizzato: nome lega, chevron, tap editor; swipe elimina. Fonte dati homeConfiguration.userTeams.|
|29|Editor squadra|EditTeamInfoViewController:22–235. Immagine squadra e moto separati; nome precompilato, pulsante Modifica. Solo campi cambiati inviati; no cambi→alert. Valida nome solo se cambiato (regola G4), immagine max se nuova. Successo TabBarCoordinator:964–1004 aggiorna userTeams e pop due livelli→Settings. Non introdurre salva automatico.|
|30|Sheet moto|EditTeamInfoViewController:159–181, EditMotoColorPageSheetVC:85–98. Cinque colori red/blue/green/orange/yellow. Stesso colore non chiude; diverso→delegate+chiusura, applicazione locale editor finché Modifica. Nessun pulsante Salva nel sheet. Detent20% iOS16+, medium precedenti.|
|31|Gestione leghe|UserLeaguesListVC:31–40,143–207. Admin prima; ruolo confronto adminUserId==uid. Nonadmin grigio ma tap mostra alert, swipe assente. Non è una regola sul nome Generale. Admin tap→squadre, swipe elimina senza conferma. Ingresso da settings no-op se leghe vuote (Coordinator375); tavola vuota proposta esplicita.|
|32|Squadre amministrate|TeamsListVC senza userLeagues: nessun tap/editor/chevron; swipe elimina anche propria. Coordinator1064–1109 recupera squadre. Non importare comportamento della listaG3 né quello Mie squadre.|
|33|Informazioni/account|InformationsViewController:64–147 contiene privacy/termini/crediti/deleteAccount. Account conferma reale Coordinator1137–1184, Alert.swift47–74: Cancella e Sono sicuro; successo→Login, errore alert.|
|34|Crediti|CreditsView.swift12–47: 27 attribuzioni originali, tutte conservate in fixture. I crediti di un asset storico non certificano attribuzione/licenza dei badge Drive sostitutivi.|
|35|Legali|Coordinator385–391,1115–1129 URL reali regolamento/privacy/termini. Contenitore web pushed, non un nuovo regolamento scritto dal designer.|
|36|Feedback|SettingsViewController88–103,243–251. Mail sistema, destinatario sliderfantasygame@gmail.com, oggetto Feedback Slider, body vuoto. canSendMail false→alert esatto. Delegate per tutti gli esiti dismette; non afferma consegna email.|

Logout Coordinator399–418 avvia servizio direttamente senza conferma, successo Login, errore generico. Eventuale conferma introdotta sarebbe P, non parità.

## Foto, permessi e validazione

Riutilizzare semantica G4: photoLibrary readWrite, authorized/limited ammessi; denied/restricted alert, cancel senza modifica. DoubleImageViewTableViewCell:122–202 controlla dimensione già in picker e editor la ricontrolla all'invio. UIImage.isTooLarge misura JPEG qualità1 (PNG fallback) oltre 5×1024×1024, non necessariamente byte file originario. Copy originale dice 5 MB; fixture preserva copy. Profilo usa EditPhotoTableViewCell. Preview sistema illustrativa, nessun upload o permesso browser reale. Immagine profilo distinta da squadra; non inventare campi anagrafici.

## Eliminazioni e lacune da conservare come note

Swipe team/league rimuove localmente subito, attende delegate; su throw reinserisce alla posizione. Coordinator1009–1025 e1046–1061 mostrano errore su status non-ok ma ritornano normalmente: la view può considerarlo completato senza rollback. Questa è una lacuna, non requisito desiderabile. Preview può esporre stato errore/ripristino P e unknown senza affermare che la mutazione sia fallita o riuscita. Nessun click deve chiamare API o eliminare file/dati reali. Nuova conferma team/league sarebbe P; account già richiede conferma C. Unknown/retry di operazioni mutanti non ripetere automaticamente.

AdminTeams: Coordinator1096 usa teams.map leagueId per trovare userTeamId invece di teamId, e sort non è ordinamento totale coerente. Non certificare evidenziazione o ordinamento propria squadra; confronto corretto eventuale P. Nessun ruolo amministratore è dedotto dal nome lega. Fixture include amici admin e Generale/Moto Club nonadmin.

## Contenuti reali e demo

Tre pagine legali recuperate in sola lettura dal coordinatore HTTP200; raw, estratti .content.html/.txt e URL/SHA256 in `docs/design-local/group5-sources/provenance.json`. Mostrare estratti reali senza riscrittura. Le date23/01/2025 sono dichiarazioni delle pagine, non data di verifica legale. Recupero non equivale a consulenza o certificazione conformità.

Regolamento letto:120 crediti,2 piloti per categoria,2 sostituzioni fra GP; punteggio gara +10pole/+5veloce/+1posizione guadagnata/+1finita/-10crash, no Sprint. Coerente con esempi ordinari dei gruppi precedenti. Non esplicita le eccezioni baseline assente/inverno, i limiti temporali/calculatedResults o credito125 promo disattivata, né prova enforcement server; non correggere automaticamente testo pubblicato per colmare queste differenze. La descrizione lega generale automatica non annulla routing contestuale dei gruppi precedenti.

News usa titolo illustrativo dichiarato e nessun corpo articolo o URL pubblicato inventato. Se root aggiunge un articolo reale servono fonte/link verificati; nessun falso articolo di Motorsport. Credits conserva testo sorgente e identità asset, senza inventare licenze attuali. Stato corrente57scenari comprende varianti trasversali e sistema; numero non equivale a57schermate app.

## Handoff e verifiche richieste

La preview deve distinguere view/status/context e preservare teamId/leagueId al ritorno. Save confermato deve avere transizione verso Settings; stato success dichiarato solo simulato. Liste admin/mie diverse, no ruolo basato sul nome. Password/credenziali assenti. Foto e Mail schematici etichettati fuori dal prodotto, azioni locali cancel/chiudi; invio mai reale. Collegare5tab ai gruppi precedenti. Review funzionale e browser screenshot devono precedere consegna; l'estetica resta del founder. Flutter non avviato.
