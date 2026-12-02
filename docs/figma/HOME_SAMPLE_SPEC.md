# Home campione — mandato 5 novembre

**Aggiornamento fonti vincolante:** usarePNG originaliFirebaseStorage dei circuiti (`assets/circuits/slider-sepang.png`, `slider-mandalika.png`) e badge Drive cartella `1pqefOxDTj1RPtDR_1tYVklGVg0u0AKDT` (`assets/badges-drive-selected`). Queste fonti sostituiscono ogni riferimento sotto ai vecchibadge e ai circuitiCommons. Logo/mainBlue/mainPurple invariati.

Il founder ha giudicato troppo semplici le prime tavole. Il lavoro corrente è limitato a **una Home campione fedele a06-r4**, con tre stati del boxGP e relativi componenti. Le29 bozze esistenti restano archiviate; nessuna estensione alle altre viste prima del giudizio founder sul campione.

## Stato di esecuzione

5 novembre: unica lettura Figma richiesta per verificare quota; il server restituisce ancora limite MCP Starter. Nessun nodo nuovo o modifica eseguiti. Script locale preparatorio, non risultato Figma. Necessari asset hero separati, hash importati e successivo controllo visivo effettivo.

## Perché la prima Home non basta

La moto nativa piatta non riproduce l’illustrazione sportiva del concept. Le card hanno troppo spazio interno, le gerarchie sono uniformi, manca la profondità del fondale pista e le icone testuali provvisorie impoveriscono la navigazione. Il nuovo campione va costruito direttamente sulle proporzioni di06-r4: hero integrata, circuito compatto, righe punteggio dense, titoli forti, piccoli dettagli di pista, badgeoriginali colorati.

## Composizione prevista

Canvas430×956pt, scala di lavoro corrispondente al riferimento, senza disegnare la cornice hardware. Scorrimento del contenuto distinto da tabbar fissa; quote inFigma sono di progetto, non imposizioni HIG. TargetiOS44pt/Android48dp, icone24pt. Safearea44top/24bottom come esempio statico, da ricavare dinamicamente in app.

| Blocco | Scelta di progetto |
|---|---|
|Status/brand|44+52pt; logo originale40pt; wordmark testuale forte30pt. Nessun trattino usato come batteria.|
|Hero|200pt; fondo pista chiaro; nomePordenone38/42Bold; etichettaCampionato13/18, chipGenerale16/20; moto illustrata separata sovrapposta al fondale senza coprire testo.|
|Contenuto|Inset16pt, gap8pt fraGP; card398pt, bordi1pt delicati, raggio14pt.|
|GP prossimo|riga identità76pt: silhouette circuito72×56, bandiera40circolare, paese24/28Bold, sottotitolo13/18; stato28pt; azione48pt. Totale168–180pt secondo testo.|
|GP precedente|stessa gerarchia, azione48ptverde scuro accessibile; disabled mantiene spiegazione.|
|Punti|titolo18/24Bold; righe68pt con rank20pt, casco56pt, nome16/20Semibold, score24/28Bold allineato a destra; badgeoriginali20pt. Ordine36,0→32,0.|
|Tabbar|5item, icone24pt vettoriali, etichette11/14; superficie bianca con bordo superiore e safearea. Home attiva blu come segnale decorativo; etichetta scura leggibile.|

## Asset e fedeltà

- Logo e6 badge originali rimangono invariati. Caschi illustrati demo distinti dai veri equipaggiamenti dei piloti; nessun volto.
- Hero richiesta al coordinatore: moto sportiva rosso/bianco/nero in piega, fondopista chiaro, niente testo/logo. Non usare screenshotintero né flatmoto nativo come equivalente.
- BandiereSVG originali `assets/flags/{my,id,pt}.svg`, MIT, importate vettorialmente e ritagliate circolari.
- TracciatoPortimao originale disponibile. Non usarlo perSepang/Mandalika. Hashsilhouette corretti richiesti per il campioneMalaysia/Indonesia; se non disponibili, decisione esplicita di presentazione da registrare.
- SF Pro resta font prodotto; previewInter solo limite rendererE014, da dichiarare. Niente testo invisibile.
- MainBlue/mainPurple esatti. Testo piccolo sulle superfici brand scuro per contrasto; è deviazione motivata dal bianco dei raster, non modifica colori originali.

## Stati

Upcoming/modificabile: nearest upcoming e previous assente/calcolato. Live: Visualizza lineup, sola lettura. Attesa: prossimoGP può esistere ma Modifica disabilitata, precedente Mostra risultati disabilitato, lista risultati con spiegazione attesa. Nessun countdown fittizio riferito alla data odierna; data/stato nei mock sono dimostrativi e annotati fuori dall’interfaccia.

## Accettazione prima di estendere

Preview HTML disponibile in `home-sample.html`; parametro `?capture=1` nasconde il pannello di contesto e scala soltanto la presentazione a0,82 per catturare l’interoartboard nel viewport. Non modifica misure di progetto430×956. Controllo dei15 percorsi immagine: tutti esistenti. Il coordinatore ha visto il compositing hero su bianco e confermato che l’alpha è effettivo, senza rettangolo scuro. Screenshotlocale completo ancora da ispezionare in questa revisione.

Tracciati arrivati da ricercaB: `sepang-original.svg` e `mandalika-original.svg`, fonte Commons e licenza in `assets/circuits/SOURCES.md`; non asset ufficialiMotoGP. Preview collegata agli originali in attesa di derivazione solo-path verificata. Non sostituire un tracciato con quello di un altro circuito.

Testi e vettori editabili, componenti riusabiliGP/score/tab, variabili eAutoLayout; immagini solo asset discreti. Screenshot effettivo confrontato con06-r4, no campi vuoti/clipping, tabnav corretta, nessun circuito/paese falso, asset hero della qualità richiesta. Revisione indipendente più giudizio founder sulla solaHome. Il file attuale non soddisfa ancora questi criteri.
