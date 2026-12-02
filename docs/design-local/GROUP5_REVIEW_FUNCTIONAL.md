# Gruppo5 — review funzionale indipendente

23 novembre2026. ArchitectA autore fixture/contratto, reviewer distinto dall'autore UI UX. Solo design locale ID25–36; nessuna autenticazione, invio, mutazione o Flutter. Review aperta R1 in attesa correzioni e prove browser.

## Evidenze lette

Letto interamente components.js R1, fixture57stati, fonti Swift citate GROUP5_FUNCTIONAL. Letti news-metadata.json e audit contenuti salvati dal coordinatore. Tutti27 testi crediti e imageName uguali Swift secondo content-audit; legali tre estratti con testo corrispondente e senza script. Provenienza URL/hash disponibile; non certificazione legale o distribuzione backend.

News renderer usa effettivamente tre metadata reali RSS acquisiti23novembre (titolo,link,pubDate), NON il titolo demo iniziale della fixture. Questo supera la previsione demo del contratto iniziale. La data in UI è P di presentazione da dato reale, non campo del modello Swift letto. Illustrazione editoriale generica proposta; nessun corpo articolo copiato. Contenitore articolo è schematico e non carica pagina editore o consenso reale. Legali invece mostrano testo reale acquisito.

Verificato staticamente: adminUserId governa ingresso/azioni lega; membro tap negato, adminTeams righe inerti, myTeams tap editor. Nessuna nuova conferma logout/eliminazione team/lega; account ha due azioni reali. Moto uguale resta, diverso chiude e aggiorna bozza. Nome valida solo se modificato, noChanges gestito; save valido non simula automaticamente un backend riuscito. Feedback destinatario/oggetto corretti e Invia disabilitato.

## Rilievi R1 inviati a UX

1. delete-team da adminTeams entra in teamDeleting con view myTeams: cambia elenco e contesto. Preservare adminTeams/leagueId durante esito.
2. Back senza stack: articolo e regolamento diretti vanno Info invece News e Settings; annulla foto squadra diretta va Settings invece editor. Correggere fallback contestuale senza inventare destinazioni.
3. Settings omette versione/build presente Swift: rappresentare valore non disponibile nella preview, senza spacciare una versione demo per build reale.
4. Crediti mostrano imageName tecnico al posto dell'icona sorgente. Suggerita risorsa originale o etichetta leggibile, senza inventare attribuzione degli asset sostitutivi.
5. ReviewerB rileva row-actions/delete ancora attivi durante deleting, permettendo ripetere azione: attendere fix; nessuna conferma aggiunta necessaria.

Nessuna chiusura anticipata: screenshot completi e QA runtime ancora in acquisizione dal coordinatore. Le prove statiche non equivalgono a57 viste visualmente ispezionate né autenticazione/backend verificati.

## Ispezione campione visuale R1

Aperte direttamente12 JPG430: editTeam, manageLeagues, adminTeams, myTeams, motoSheet, deleteAccount, news, article, settings, feedback, feedbackUnavailable, privacy. Distinzioni ruoli/liste, colori e conferma account leggibili. Moto sheet mostra5opzioni e chiusura. Privacy contiene il testo reale. Article ha overflow URL visibile, già rilevato nel QA root. Non affermo ispezione visuale individuale delle altre45immagini.

Ulteriore rilievo: feedbackUnavailable mostra generico Dati non disponibili/Riprova, mentre source presenta alert «Impossibile inviare email» + messaggio configurazioneMail + OK. Richiesto ripristino semantica e chiusura, evitando di presentarlo come errore dati risolvibile con retry. Campione e rilievi restano R1 fino a rilettura versione aggiornata.

## Rilettura statica R3 — 25 novembre2026

Riletto components.js con cache key r3: contesto view adminTeams mantenuto nell'eliminazione; pulsanti e handler actions/delete più pointerdown swipe protetti durante deleting. Fallback Back distingue articolo→News, regolamento→Settings, legali→Info, foto squadra→editor e adminTeams→gestione leghe. Settings mostra versione/build non disponibili, senza valori inventati. Crediti ora usa immagini native: manifest27voci, nessun imageName della fixture mancante. Mail non disponibile viene intercettato nel renderer e mostra alert con titolo corretto sopra Settings, contenuto inert, OK; il vecchio ramo generico della funzione Feedback non viene usato in questo stato.

Sei rilievi funzionali R1 chiusi nel sorgenteR3. Nessun nuovo rilievo bloccante statico. QA browser finale e screenshot corretti ancora attesi al momento di questa annotazione; non confondere browser-qa-r1.json con provaR3. Valori legali/news mantengono provenienza23novembre, non sono aggiornati al25 per supposizione.

## Chiusura R3 — 25 novembre2026

Letti artefatti finali del coordinatore: browser-qa-final.json57scenari e responsive-qa-final.json96campioni, tutti con broken/overflow/small pari a zero. final-scroll-proof.json documenta fondo crediti2066/2066 e privacy5585/5585. Esecuzione browser del coordinatore, non del reviewerA. Ispezionate direttamente tre JPG430 aggiornate: feedbackUnavailable ora alert corretto con OK sopra Settings, credits con icone originali e attribuzioni leggibili, article con URL contenuto senza overflow. Le altre viste sono coperte dal campioneR1 e dal QA finale coordinatore; non si dichiara ispezione individuale di tutte57immagini da questo reviewer.

Prove runtime riferite dal coordinatore: membroGenerale→alert→OK ritorna gestione; adminAmici→adminTeams con righe statiche; azioniApex/elimina→stato in corso preservando lista amministrata e azioni disabilitate, senza eliminare nulla; motoBlu→bozza editor; feedbackUnavailableOK→Settings. Coerenti con il sorgenteR3 letto. Nessuna richiesta mail/autenticazione o mutazione applicativa eseguita.

**Review funzionale R3 chiusa senza rilievi bloccanti nel perimetro design locale concordato.** Restano espliciti: sistema foto/Mail e articolo esterno schematici, esiti mutanti simulati, dati/news snapshot23novembre, lacune di enforcement/rollback del codice originario non risolte dal design. Approvazione estetica founder e successiva autorizzazione Flutter sono separate; nessun avvio automatico gruppo6 o Flutter.
