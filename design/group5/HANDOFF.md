# Gruppo 5 — handoff di design

25 novembre2026. Solo tavole locali, non codice Flutter/WebView. Token e font stack condivisi da ../tokens.css; logo e valori brand originali preservati. Approvazione estetica distinta dalle review tecniche.

## Componenti e layout

| Componente | Contratto |
|---|---|
| Header/Tabs | Header106 e tab88 nel campione430×956. Cinque destinazioni; target min48CSSpx. Niente tab nei percorsi focalizzati. Status/safe area illustrativi da sostituire con valori runtime. |
| Settings/MenuRow | Profilo con sola immagine modificabile; gruppi menu, logout e versione/build. Nessun editor anagrafico aggiunto. |
| News/WebView | Titoli/link/date snapshotRSS e arte illustrativa distinta. Articolo è confine esterno; testi legali locali sono snapshot originali, non nuova normativa. URL multilinea. |
| Collections | Mie squadre tappabili verso editor; squadre amministrate statiche con sola azione eliminazione. Gestione leghe autorizza tramite adminUserId==user.id, mai nome della lega. |
| EditTeam | Nome, immagine squadra e moto separati. Solo bozza locale fino a Modifica. No-change, validazione, saving, error e unknown distinti. |
| MotoSheet | Cinque colori originali; colore corrente non chiude, colore diverso torna alla bozza. Non salva sul server. Annullamento preserva stato precedente. |
| Credits |27attribuzioni e immagini originali; non è attestazione delle licenze di nuovi asset sostitutivi. |
| Alert/Photo/Feedback | Modali con inert/focus/trap; foto e compositore Mail illustrativi. Invio disabilitato, nessun servizio reale. Account ha conferma prevista, swipe team/league senza conferma aggiunta. |

Regione centrale minmax(0,1fr) realmente scorrevole, footer in riga propria. Larghezze320/390/430 e stress testo grande documentati. Nomi e testi lunghi crescono; non ricavare altezze fisse dalle immagini. Target48CSSpx è scelta Slider, distinto da44pt iOS/48dp Android. Stress CSS non certifica DynamicType.

## Navigazione e stato

Settings→Mie squadre→Editor; successo confermato è scenario che torna Settings. Settings→Gestione→AdminTeams solo per admin; membro mostra avviso. Le azioni di eliminazione simulate conservano view/teamId/leagueId; pending disabilita trigger e swipe. Back preserva stack; ingressi diretti hanno fallback contestuale per articoloNews, regoleSettings, privacy/termini/creditiInfo e fotoTeamEditor.

Tabs News/Settings collegati da Home e gruppo3; G5 torna a Home/Classifiche/Leghe con league enum validata. Nessun dato personale o token negli URL. Le preview non implementano stato globale/backend dell’app futura.

## Dati e futura implementazione

Usare insieme fixtures.json, contratto GROUP5_FUNCTIONAL, markup, CSS e screenshot. Separare ruoli autorizzativi reali dalle fixture; frontend non certifica permessi server. Foto massimo5MiB secondo encoder del sorgente, non necessariamente byte del file originale. Unknown non equivale a mancato salvataggio/eliminazione: evitare reinvio cieco. Le lacune Swift sono tracciate nel contratto, non trasformate in requisiti desiderabili.

Mappatura Flutter proposta: SettingsScreen/MenuTile, NewsScreen/ArticleWebContainer, OwnedTeamsScreen, TeamStyleEditor, MotoColorSheet, ManagedLeaguesScreen/AdminTeamsScreen, InformationScreen/CreditsScreen, LegalWebContainer, SystemFeedbackBoundary, MutationStateDialog. Sono responsabilità suggerite, nessun widget implementato o package scelto.

Asset: assets/native/credits/manifest.json con provenienza/hash, moto originali, immagine squadra demo; snapshotlegali e metadataNews in docs/design-local/group5-sources. Nessun corpo articolo copiato, nessun consenso editore ricostruito.

## Verifica e limiti

Consegna e prove esatte in docs/design-local/GROUP5_DELIVERY.md; review A/B separate dall’autore. Font effettivo, screen reader, autofill, gesture/insets e superfici native non certificati. Nessun invio, logout o eliminazione reale. Fermarsi al gruppo5: Flutter e gruppo6 richiedono mandato separato.
