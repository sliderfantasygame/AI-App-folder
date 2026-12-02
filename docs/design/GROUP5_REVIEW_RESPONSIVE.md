# Gruppo 5 — review responsive, accessibilità e superfici native

25 novembre 2026. Reviewer mobile architect B distinto dall’autore UX. **Review tecnica locale R3 conclusa senza rilievi bloccanti aperti nel campione verificato.** Solo ID25–36 e relativi stati. Nessuna modifica UI/fixture, invio email, operazione distruttiva o sviluppo Flutter.

## Metodo e fonti

Applicata [skill locale](../../skills/slider-design-handoff/SKILL.md), letti [mandato](../PROMPT_DESIGN_LOCALE.md), [inventario](../context/SCREEN_COVERAGE_REVIEW.md) ed errori.md. Baseline/Home e token condivisi restano riferimento; A verifica contratti e fonti, UX realizza, coordinatore raccoglie prove browser. Distinguere source, screenshot, misure DOM e azioni native non esercitate. E015/E017: cache aggiornata e scroll terminato prima delle misure finali. E019: le nuove catture possono essere JPEG, non dedurre il formato dai soli nomi storici.

## Matrice di verifica (stato finale R3)

| Area | Criterio verificabile | Stato |
|---|---|---|
| News | Titolo e immagine/destinazione comprensibili; caricamento/errore/vuoto distinti; card/tap senza sovrapposizioni | Verificato localmente; limiti nativi sotto |
| Articolo | Contenitore separato dal contenuto editore; chiusura accessibile, consenso terzo non riscritto né accettato | Verificato localmente; limiti nativi sotto |
| Impostazioni/profilo | Gerarchia e destinazioni chiare, foto profilo distinta da squadra/pilota, cinque tab dove previste | Verificato localmente; limiti nativi sotto |
| Le mie squadre | Selezione squadra prima editor, identità propria e nomi lunghi leggibili | Verificato localmente; limiti nativi sotto |
| Editor squadra | Label persistenti, input/focus/errore associato, salvataggio distinto da esito incerto; immagine e moto componenti separati | Verificato localmente; limiti nativi sotto |
| Sheet colore | Selezione accessibile con nome/stato, non solo swatch; target48 e chiusura raggiungibile; nessun carosello creazione riusato impropriamente | Verificato localmente; limiti nativi sotto |
| Ruoli | Abilitazioni da amministratore, non dal nome Generale; azioni listaadmin diverse da mie squadre | Verificato localmente; limiti nativi sotto |
| Dialog e azioni | Oggetto esplicito, annulla/conferma distinti, focus/modalità coerenti; nessuna eliminazione reale; nuove conferme dichiarate proposte | Verificato localmente; limiti nativi sotto |
| Informazioni/crediti | Titoli/link chiari, attribuzioni reali e testo leggibile; nessuna provenienza asset inventata | Verificato localmente; limiti nativi sotto |
| Legali | Regolamento/privacy/termini distinti e contenuti originali; placeholder esplicito se fonte non disponibile, mai testo legale inventato | Verificato localmente; limiti nativi sotto |
| Feedback | Confine compositore email di sistema, annullamento e indisponibilità; nessun form proprietario o invio reale | Verificato localmente; limiti nativi sotto |
| Responsive | 320/390/430 normale/grande campionati, nomi lunghi, campi con tastiera illustrativa, footer e fondo raggiungibili | Verificato localmente; limiti nativi sotto |
| Accessibilità | Label, focus, errori testuali, target48CSS, tab selezionata, stato colore e dialog leggibili senza affidarsi al solo colore | Verificato localmente; limiti nativi sotto |

## Mappatura futura di responsabilità, senza codice

NewsFeed/NewsArticleEntry separano lista e contenitore web; SystemWebSurface mantiene le azioni di navigazione consentite e non riscrive pagine terze. SettingsMenu/InformationMenu condividono righe con destinazione e semantica coerenti. OwnTeamList è distinta da AdminTeamList: il modello di permessi guida le azioni, non il solo stile. TeamEditor riusa campi e identità senza confonderli con creazione; MotoColorSheet espone nome e scelta, separata dal carosello. ConfirmationDialog/OperationState conservano oggetto, annullamento, attesa, rifiuto ed esito incerto. SystemPhotoBoundary e SystemMailBoundary descrivono ingresso/esito/annullamento delegati al sistema. LegalDocumentSurface conserva fonte/titolo e testo reale.

La futura implementazione Flutter userà vincoli, scala testo e insetOS; nessuna conversione automatica HTML→Dart. Preservare contesto al ritorno da editor, modale e superficie sistema; provare focus/ripristino e lettura assistita in nativo dopo autorizzazione. Il mock non certifica permessi, invio email, webview, tastiere, eliminazioni, auth o enforcement server.

## Criterio di uscita

Source/fixture finali, catture identificate e misure concrete; rilievi corretti o limiti espliciti. La review tecnica non sostituisce approvazione estetica founder né il consolidamento gruppo6. Font effettivo e massimo testo nativo restano da verificare separatamente. Nessun avvio automatico gruppo6/Flutter.

## Prima review source R1 e catture430

Letti components.js/CSS e struttura fixture. Classic admin team usa div statico, mentre mie squadre usa button per editor; gestione autorizza da adminUserId. MotoSheet usa dialog con sei controlli, nomi colore e aria-pressed, fondo phone inert; focus ciclico e Escape sul primo controllo di annullamento. Conferma account ha annulla/conferma separati, nessuna nuova conferma per swipe lega/squadra o logout. Editor saving disabilita campo, foto, moto e invio. Contenuti legali inseriti da snapshot originali; articolo mostra metadati e confine esterno, Mail/foto superfici dichiarate.

Visionate settings, editTeam, myTeams, news, article a430. Prime quattro senza collisioni osservate; **B5-01 URL articolo oltre bordo** visibile e concorde con QA coordinatore: da correggere wrapping e riverificare, non occultare il contenuto. News usa illustrazioneP separata dai metadati reali, non fotografia dell’articolo.

**B5-02 azioni durante deleting:** Collections continua a mostrare row-actions attivi in status deleting, e il listener può passare nuovamente a swipe. Segnalato UX/A per bloccare il reinnesco di eliminazione durante attesa senza aggiungere conferme non previste. Nessuna operazione remota avviene nella preview, ma la specifica di stato deve restare coerente.

Esito storico R1 intermedio, superato dalla verifica R3 seguente.


## Chiusura R3 — 25 novembre 2026

Riletti source finali `design/group5/components.js` e `group5.css`. **B5-01 risolto:** il contenitore articolo consente `overflow-wrap:anywhere`; URL leggibile su più righe nella cattura article320large. **B5-02 risolto nel source:** trigger azioni/eliminazione disabilitati durante deleting, con guardie anche nei listener e nel pointerdown per swipe. Nessuna conferma aggiunta. Il coordinatore riferisce anche prova runtime della cancellazione admin simulata con trigger disabled=true, ritorno Mail→Impostazioni e scelta Moto Blu→editor; queste sono prove del coordinatore, non interazioni rieseguite dal reviewer. La prova di concorrenza/backend resta fuori da questa preview.

Letti direttamente i JSON raccolti dal coordinatore: [57 stati a430](../../design/group5/screenshots/browser-qa-final.json), [96 combinazioni responsive](../../design/group5/screenshots/responsive-qa-final.json), 16 scenari × 320/390/430 × testo normale/grande. Tutti i record riportano overflow0, broken0 e small0 (criterio target48CSS del rilevatore). Questi controlli non sono una certificazione screen reader né una misura di contrasto di ogni pixel.

Visionate indipendentemente tutte le 16 catture320large: news, article, settings, myTeams, editTeam, motoSheet, manageLeagues, adminTeams, teamDeleting, credits, rules, privacy, terms, feedback, feedbackUnavailable, deleteAccount. Nessuna collisione che impedisca lettura/azione osservata. Il dialog colore presenta cinque scelte nominate, stato selezionato e chiusura; il dialog account mantiene annulla e conferma distinte; il mail composer è esplicitamente illustrativo. Foto squadra/monogrammi restano distinti da caschi piloti. Le cinque tab restano raggiungibili a320; titoli e nomi si distribuiscono su più righe.

Letta [prova fondo](../../design/group5/screenshots/final-scroll-proof.json): credits2066/2066 e privacy5585/5585. Visionate anche `credits-final-end.jpg` e `privacy-final-end.jpg`: ultima attribuzione e ultimo paragrafo visibili sopra area inferiore, header fisso. Le immagini iniziali parzialmente tagliate al fold sono contenuto scorrevole, non prova di perdita. Il JSON attesta scroll finale, non contiene coordinate footer: la visibilità inferiore è osservazione dalle due catture.

Il contenuto legale viene caricato dagli snapshot reali: l'audit di identità testuale e parità Swift appartiene al contratto A/coordinatore. La review qui verifica resa e separazione di superfici, non approvazione dei testi legali. L'articolo mostra solo metadati e destinazione esterna; nessun consenso terzo riprodotto. I 27 crediti sono resi con icone/attribuzioni; il content-audit locale dichiara confronto esatto con Swift.

## Limiti e handoff Flutter

La scala CSS grande non certifica Dynamic Type, TalkBack, VoiceOver, tastiere o massimo font di Android. Il font stack baseline è preservato, ma la fonte realmente renderizzata non è identificata da queste prove. Target48CSS nella preview diventa requisito da misurare nuovamente in unità logiche native e con safe area/inset tastiera. Contrasto e semantica di stato richiedono la verifica nativa sui token definitivi.

Mapping suggerito: liste vincolate e scorrevoli per News/Settings/OwnTeams/AdminTeams; form con `TextFormField` e gestione focus per TeamEditor; bottom sheet con scelte semanticamente selezionabili per colore; dialog con ripristino focus per account/errore; superficie legale scorrevole con link riconoscibili. Componenti di sistema separati per foto, email e articolo: nessuna ricostruzione proprietaria delle richieste permesso o del consenso editore. Ownership e ruolo devono guidare anche il dominio e l'enforcement server, oltre alla disponibilità dei controlli.

**Esito:** handoff tecnico del solo gruppo5 pronto per valutazione founder, con limiti sopra espliciti. Nessuna modifica UI, Flutter, Firebase, pubblicazione o PR remota eseguita dal reviewer; nessun gruppo successivo avviato.
