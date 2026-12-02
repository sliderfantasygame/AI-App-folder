# Gruppo 4 — review autore

19 novembre2026. UI r1 renderizzabile; QA browser e reviewer indipendenti avviati. Nessuna approvazione dichiarata.

Riferimenti realmente visionati:01-r2 con accesso editoriale chiaro/scacchi/logo e quattro campi; moto-red originale prima della copia nel workspace. Preservata distinzione fra hero illustrata Home e icona nativa del carosello scuderia.

Controlli statici:47fixture, alias crea/adesione con contesto, campi signup esattamente4, no checkbox/provider/promo/camera aggiunti. Nessuna operazione remota, clipboard o file picker effettivo. Required update senza dismiss, verifyEmailalert, form con label e reveal48, tastiera dichiarata ingombro. G2 e G3 rimangono moduli di riuso, non copie interne.

In attesa PNG e QA: layout/fondo320large, visibilità bottone Apple standard, focus con tastiera, caricamento/errori, routing contestuale e validatori. Annotare soltanto prove effettuate, senza ricavare parità runtime dalla generazione delle tavole.

## R2 — correzioni della review funzionale

Conteggio stringhe passato a grapheme cluster e digit UnicodeNd; override entry limitato all’ingresso iniziale, mentre il selettore scenari rispetta il contesto della fixture. Ripristinato messaggio bootstrapError prima soppresso; Annulla Apple riporta a login con notice proposta. Query modulo/CSS/fixture aggiornateR2. Non sono prove browser: attesa acquisizione e riesame indipendente.

## R3 — overflow decorativo

QA coordinatore47statiR2: zero asset mancanti e target sotto48, ma login/splash avevano scrollWidth oltre viewport per gli scacchi before/after. Applicato overflow:clip esclusivamente a brand-intro, wrapper non interattivo: i campi e i loro focus non sono figli e non vengono tagliati. Query aggiornateR3, da verificare DOM finale. Asset Apple non estratto per licenza non accettata; limite testo-only documentato.

## PNG realmente esaminati

Visionati a430: login, signup, createTeam, chooseLeague, createLeagueOnboarding, appleSystem, bootstrapError, updateRequired, signupKeyboard, loginKeyboard, emailUnverified, photoDenied. Accesso conserva logo/scacchi/gerarchia e label persistenti; bottone Apple visibile nel viewport normale, con limite visivo testo-only già dichiarato. Signup mostra soltanto quattro campi. Scuderia mantiene immagine distinta dal carosello moto e Procedi nel flusso.

Keyboard: campo attivo e outline visibili nella regione ridotta; lo scroll può portare parte del titolo fuori viewport senza eliminarlo. Alert update e verifica leggibili con focus sul controllo. BootstrapError mostra ora il messaggio prima assente. PhotoDenied mantiene immagine precedente e contesto; il pulsante Procedi può richiedere scroll. Non deduco fondo raggiungibile o zero overflow da questi soli PNG: fanno fede le misure finali del coordinatore dopo R3.

## R4 — esito recupero

23 novembre2026: sostituito successo inline con alert Email inviata / Controlla anche in spam e OK→login; background inert e focus sul controllo. R4 inviata al coordinatore per QA finale. Non dichiarare la prova browser prima del relativo esito.
