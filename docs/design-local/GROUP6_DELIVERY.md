# Gruppo 6 — pacchetto finale in revisione

28 novembre2026. Solo consolidamento design; nessun Flutter avviato. Galleria: http://127.0.0.1:8965/design/gallery.html . L’approvazione finale del founder è ancora richiesta.

## Indice del pacchetto

- [Copertura37ID/167scenari](GROUP6_COVERAGE.md).
- [Handoff funzionale e mapping Flutter](GROUP6_FUNCTIONAL_HANDOFF.md).
- [Adattamenti iOS/Android e criteri nativi](GROUP6_PLATFORM_HANDOFF.md).
- [Specifica UX e modalità stress](GROUP6_UX.md).
- [Revisione indipendente](../design/GROUP6_REVIEW.md).
- GROUP6_ARTIFACTS.json:51asset osservati, hash dei file di design, censimento colori locali da mappare semanticamente, font e provenienza. Non equivale a certificazione delle licenze.
- GROUP6_BASELINE_AUDIT.json: snapshot Home approvata invariato nei due hash originali.
- [Prompt Flutter da inviare solo dopo approvazione](../PROMPT_SVILUPPO_FLUTTER.md).

Le specifiche dettagliate dei gruppi rimangono parte dell’handoff: design/HANDOFF.md e design/group2–5/HANDOFF.md; contratti funzionali, date/backend/Winner e tour sono fonti complementari, non sostituite dai raster. HTML è riferimento per widget nativi, non WebView dell’app.

## Prove browser

In design/group6/screenshots: all-states-qa.json contiene167stati430 con zero overflow orizzontale, immagini rotte o controlli censiti sotto48CSSpx. stress-qa-final.json contiene148campioni:37ID in320grandeEN/nomilunghi,320grandeIT/nomilunghi,390normaleEN/nomilunghi e430grandeEN/nomilunghi. Zero anomalie di queste misure dopo correzione chiplegaG2. EN è parziale e dichiarato: traduzioni fonte e proposte separate, fallbackIT elencati; legali/autori/titoliNews esclusi. Non è localizzazione finale dell’app.

Le misure non rilevano ogni collisione interna: la review visiva resta necessaria e il suo esito finale prevale. Tastiera e sistemi Mail/foto/Apple sono rappresentazioni; font effettivo, IME, DynamicType e VoiceOver/TalkBack non collaudati nel browser. Le prove di fondo dei gruppi precedenti rimangono valide per i campioni identificati, senza inferire copertura universale.

## Navigazione verificata e correzioni

Collegati Home→editor/readonly, risultati→classificaGP e tabClassifiche/Leghe/News/Settings; G3→Home. Dettagli pilota contestuali G1/G3 leggono fixture corrette: Marco32=25+1+6, Pedro26=25+1. Statistiche non disponibili restano vuote, senza riutilizzareIzan. Backpreserva HomeState o team/league di origine (prova friends). Somma breakdown deve coincidere con totale; fetch/parse fallito distinto da vuoto nel sorgente. Etichetta bonus velocità mantiene significato categoria.

Ulteriori correzioni, screenshot e chiusura della review vengono registrati nella sezione conclusiva. Nessuna chiamata mutante a servizi reali.

## Punti aperti e condizioni per Flutter

1. Approvazione estetica finale dell’intero pacchetto, incluse nuove correzioni adattive e proposte dichiarate.
2. EN parziale della galleria: completare/revisionare catalogo prodotto IT/EN nell’implementazione senza tradurre automaticamente testi legali.
3. Font effettivo non certificato; definire e verificare resa nativa e confronti screenshot su iOS/Android. Stack attuale e ruoli tipografici conservati.
4. Pulsante Apple testo-only provvisorio; futuro controllo ufficiale nativo, senza nuova licenza artwork accettata qui.
5. La galleria non è un’app continua: Home selettore lega resta destinazione descritta; stato globale e bozza G4→G2 non persistono fra documenti. Componenti/ruoli sono coperti, collegamento ai modelli reali richiesto in Flutter.
6. Ambiente test/system/buildflavors ed enforcement server da decidere prima di integrazioni mutanti; produzione protetta. Le lacune date/ownership/budget/cambi/rollback non sono corrette dal design. Verificare corrispondenza codice/deploy.
7. Sorgenti legali e News sono snapshot datati23novembre; aggiornamento e attribuzioni dei nuovi asset vanno verificati al rilascio, non dedotti dai crediti storici.

Questi limiti impediscono di chiamare già collaudata la nuova app o di certificare parità distribuita. Non autorizzano modifiche Swift/backend o pubblicazione. Dopo revisione e approvazione, il prompt separato avvierà lo sviluppo; termine rilascio2febbraio2027 invariato.


## Chiusura della revisione28novembre

B ha visionato37JPEG EN320grande/nomi lunghi e il defaultHome430. Rilievo clippingHome corretto: titolo nel flusso e spazio illustrato riservato, titoloBottom391,96 prima del heroBottom505,12 per ID15/16/17; overflow0. Defaulthero430 resta206px. Prove hero-final-proof.json e ricatture; snapshotapprovato invariato. Galleria filtrataID37 restituisce i due scenari Winner, apertura corretta nell’iframe; indice e link separato verificati.

Review indipendente finale chiusa senza blocker locali. Le modifiche integrative di A sono state revisionate da B, non autocertificate. Manifest rigenerato dopo il fixCSS; i punti aperti sopra restano condizioni dichiarate, non prove superate. Il pacchetto è pronto per approvazione finale del founder, senza chiamare già completata localizzazione o verifica nativa.


## Aggiornamento 30 novembre — grafica moto in revisione

Home deve visualizzare la moto scelta per la squadra, coerente con creazione e modifica. La prova con gli asset nativi schematici è stata rifiutata esteticamente; è in preparazione una proposta separata `design/proposals/moto-sport-v1.html`. Consultare l’ultima decisione in `docs/DESIGN_DECISIONS.md` (dalla radice workspace). Nessuna nuova baseline o approvazione Flutter dedotta. Gli hash/screenshot G6 del 28 novembre descrivono la revisione di quella data, non le modifiche successive. Per i prerequisiti tecnici vedere `docs/PREFLIGHT_FLUTTER.md`.


### 1 dicembre: scelta finale della hero Home

Founder approva A: pista e pilota/moto nel colore della squadra. Default Home aggiornato; galleria colori `design/proposals/home-approved-colors.html` dalla radice. Regole di persistenza, mapping dei cinque colori e limite della preview nell’ultima decisione di docs/DESIGN_DECISIONS.md. Questa approvazione estetica non autorizza Flutter. Manifest/hash del28novembre descrive la revisione storica: per gli asset della Home usare manifest in assets/design-proposals/home-directions-v2.
