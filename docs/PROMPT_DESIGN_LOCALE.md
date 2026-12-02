# Sequenza operativa: consolidare il design prima di Flutter

5 novembre2026. Il founder approva il workflow locale senza dipendenza da Figma e richiede prompt da inviare uno per volta. Questa pianificazione non avvia le sei attività. La Home attuale è riferimento estetico approvato; le sue altre varianti non sono implicitamente approvate.

## Mandato comune a ogni prompt

Per i gruppi di design leggere e applicare anche la skill locale [slider-design-handoff](../skills/slider-design-handoff/SKILL.md). È salvata nel progetto e richiamata esplicitamente da questo mandato; non è installata globalmente. La funzione della preview come riferimento dello sviluppatore è documentata in [design/HANDOFF.md](../design/HANDOFF.md).

- Workspace /Users/stefano/Desktop/Slider. Leggere README.md, errori.md, DESIGN_DECISIONS, HOME_APPROVATA_E_WORKFLOW e questo file; poi inventario SCREEN_COVERAGE_REVIEW, matrice e fonti pertinenti. Home baseline docs/figma/home-approved-v1.html e previews/home-approved-v1.png. Preservarla e creare revisioni versionate per eventuali proposte.
- Solo design locale HTML/CSS, asset, fixture, specifiche, documentazione e verifiche. Nessuna app Flutter o modifica Swift/backend/Firebase/Drive, branch cancellato, pubblicazione o abbonamento. Road2027 esclusa. Figma opzionale e non necessario; non consumare chiamate per questa sequenza.
- Logo e mainBlue/mainPurple originali. Casco=pilota senza volto, squadra=immagine propria. Badge fonteDrive https://drive.google.com/drive/folders/1pqefOxDTj1RPtDR_1tYVklGVg0u0AKDT e copie assets/badges-drive-selected. Tracciati originaliStorage circuitImages, copie assets/circuits/slider-*.png. Plugin/Drive/fontiSwift in sola lettura per contesto. Niente credenziali/log sensibili nei file.
- UX/UI realizza; architectA verifica parità/regole/contratti; architectB responsive/accessibilità/fattibilitàFlutter e revisione distinta dall'autore. Coordinatore mantiene stato e decisioni. Parallelizzare attività indipendenti su file distinti; un responsabile modifica token/componenti condivisi. Nuovi agenti/skill soltanto per un bisogno concreto, non per moltiplicare gestione.
- Fedeltà alla Home approvata prima del numero di schermate. Evitare nuovi wireframe generici. Componenti e stili semantici condivisi; misure e comportamento adattivo documentati, non coordinate rigide replicate. Distinguere raccomandazioni HIG da scelte Slider. Identificare font realmente renderizzato e fallback; contrasto e target44pt/48dp senza cambiare colori brand.
- Ogni vista: ID inventario, fonte osservata/sorgente/proposta, stato, fixture coerente, asset, azioni/destinazioni, misure/adattamenti e stato di approvazione. Non simulare backend reale. Distinguere screenshot da comportamento provato. La griglia2×3 della rosa non ordina per punteggio; liste risultati sì.
- Preview browser verificata e screenshot salvato prima della consegna. Mostrare percorsi e screenshot; registrare rilievi e correggerli prima di chiedere giudizio founder. Nessuna approvazione di tutte le viste desunta da una sola. Non trasformare difetti Swift/server in requisiti per supposizione: segnalare lacune e chiedere solo decisioni non ricavabili dalle fonti.
- Per ogni gruppo aggiornare indice/stato copertura (non iniziato/bozza/revisionato/approvato), registro decisioni e handoff. Chiudere il gruppo e fermarsi; attendere feedback o prompt successivo. Nessuna esecuzione automatica del gruppo seguente.
- PR per future modifiche applicative nel repository corretto; oggi questa cartella non è Git: review locale indipendente documentata, nessuna PR fittizia. Pubblicare solo HTML locale non è deploy.

## Ordine e dipendenze

| Prompt | Contenuto | Copertura inventario |
|---|---|---|
|1|Fondazioni condivise, galleria locale, variantiHome|15–17 e stati trasversali base|
|2|Lineup, picker, dettagli/statistiche pilota|10–14,23–24|
|3|Classifiche, leghe, altre squadre, Winner|18–22,37|
|4|Avvio/accesso/onboarding, crea/entra lega, squadra|01–09; riuso10–11 del gruppo2|
|5|News, impostazioni, gestione, informazioni|25–36|
|6|Revisione integrata, responsive/accessibilità, handoff finale|01–37 e varianti/stati associati|

ID inventario non equivalgono ai vecchi numeri delle tavoleV3 né a numero finale di pagine. Creare mappa esplicita per evitare omissioni. I gruppi riusano componenti, non duplicano flussi: crea/entra lega da tabLeghe usa lo stesso modulo del gruppo4 con contesto corretto.

## Prompt1 — Fondazioni e Home completa

> Riprendi Slider da /Users/stefano/Desktop/Slider e applica il mandato comune in docs/PROMPT_DESIGN_LOCALE.md. Autorizzo solo il gruppo1 di design. Conserva la Home approvata e ricavane token semantici, tipografia effettiva, componenti e asset condivisi senza impoverirla o cambiare il suo aspetto. Predisponi una galleria locale per revisionare viste e stati. Completa Home upcoming, live, attesa risultati precedenti, precedente assente, risultati vuoti/caricamento/errore e assenza dei circuiti quando previsti dalle fonti; documenta separatamente i casi ambigui. Rendi esplicite le condizioni dei pulsanti e prepara fixture punti/badge coerenti. UX costruisce, i due architect verificano. Consegna preview e screenshot reali, specifiche e indice aggiornato; fermati sul gruppo1, senza Flutter.

## Prompt2 — Lineup e piloti

> Riprendi Slider e applica docs/PROMPT_DESIGN_LOCALE.md. Autorizzo solo il gruppo2, riusando fondazioni e decisioni approvate. Realizza creazione formazione vuota/compilata, modifica lineup, sostituzione e picker per categoria, sola lettura durante GP, percorso inverno, dettaglio risultato pilota, statistiche e selettore stagione compreso ingresso stats-only. Mantieni rosa2×3, caschi, qualità e gerarchia della Home e direzione lineup/dettaglio già apprezzata. Copri budget, duplicati, incompleto, limite cambi rispetto alla baseline, invio/successo/rifiuto/esito incerto e errori dati. Non inventare regole temporali o metriche. Associa ID10–14/23–24 e stati a preview, fixture e specifiche; revisione indipendente e screenshot reali prima della consegna. Fermati senza Flutter e senza avviare il gruppo3.

## Prompt3 — Classifiche, leghe e Winner

> Riprendi Slider e applica docs/PROMPT_DESIGN_LOCALE.md. Autorizzo solo il gruppo3. Realizza classifica generale con propria posizione e selettore lega, risultati ultimo GP, punti piloti squadra discendenti, elenco squadre lega, rosa di altra squadra e stato senza piloti. Includi vuoto/caricamento/errore/latecomer e schermata vincitore con condizioni precise dei flag e sola chiusura prevista. Usa immagini squadre, caschi solo piloti e badge Drive originali. Mantieni la linea classifica01 adattata alla qualità della Home; non inventare tap nella classifica classic o nuovi premi/azioni. Crea/entra lega si collegheranno ai moduli condivisi del gruppo4, senza duplicarli. Copri ID18–22/37 e note routing/ruoli, con fixture coerenti, screenshot e review indipendente. Fermati senza Flutter.

## Prompt4 — Accesso e ingresso nel gioco

> Riprendi Slider e applica docs/PROMPT_DESIGN_LOCALE.md. Autorizzo solo il gruppo4. Realizza splash/bootstrap e aggiornamento richiesto, login, registrazione con i quattro campi reali, recupero/verifica email, contesto accessoApple, scelta campionato, creazione/adesione lega e creazione squadra con nome/immagine/carosello moto. Riusa formazione e picker del gruppo2 e collega gli ingressi dal gruppo3. Rappresenta tastiera, focus, validazioni, errori, caricamento, annullamento e superfici sistema senza aggiungere consensi o provider non previsti. Mantieni distinte creazione squadra e modifica stile. Copri ID01–09 con parità testi/regole e stati verificabili. Consegna screenshot, preview e flusso collegato, review indipendente e specifiche; fermati senza Flutter.

## Prompt5 — Impostazioni, contenuti e gestione

> Riprendi Slider e applica docs/PROMPT_DESIGN_LOCALE.md. Autorizzo solo il gruppo5. Realizza News e contenitore articolo esterno, impostazioni/profilo, mie squadre, modifica nome/immagine/moto, sheet colore, gestione leghe e squadre amministrate secondo ruoli, informazioni/crediti, regolamento/privacy/termini, feedback email e logout/eliminazione account. Collega percorsi e componenti già approvati. Conserva i contenuti legali reali e le superfici sistema; niente testi inventati, invio messaggi o operazioni distruttive reali. Copri autorizzazioni, vuoto/errore/caricamento, annullamento e conferme previste; nuove conferme eventuali sono proposte esplicite. Associa ID25–36 e varianti a screenshot e specifiche, esegui review indipendente e fermati senza Flutter.

## Prompt6 — Consolidamento e consegna per Flutter

> Riprendi Slider e applica docs/PROMPT_DESIGN_LOCALE.md. Autorizzo solo revisione integrata e consolidamento del design locale. Verifica copertura ID01–37 e relativi stati/ruoli/ingressi, coerenza visiva con Home approvata, navigazione e componenti; correggi discrepanze tecniche, segnalando le scelte estetiche/prodotto che richiedono giudizio founder. Verifica schermi piccoli/grandi, testo ingrandito, nomi lunghi, IT/EN, tastiera, scrolling, safe area e adattamenti iOS/Android; etichetta gli aspetti non testabili nel browser. Chiudi fixture, asset/font/token, misure, azioni, regole date/flag, mappatura schermata→componente Flutter previsto e criteri di accettazione. Consegna galleria finale, handoff, review indipendente e lista residui senza dichiarare consolidato ciò che manca. Aggiorna il prompt di avvio Flutter con riferimenti approvati. Fermati: implementazione Flutter richiede ancora il mio via libera separato.

## Design consolidato: criterio di uscita

Non basta l'esistenza delle tavole. Ogni vista/stato richiesto deve risultare coperto o avere un'esclusione concordata, revisionato, con decisione founder registrata; nessun rilievo bloccante aperto. Devono esistere asset/token/font, fixture, navigazione e regole, screenshot verificati e handoff utilizzabile. Le lacune di enforcement server o corrispondenza deploy restano tracciate: non sono risolte dall'approvazione visiva. Al termine del gruppo6 chiedere approvazione concreta del design completo, senza avviare automaticamente Flutter.
