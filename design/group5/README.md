# Slider — gruppo 5: contenuti e gestione

Preview locale, nessuna email, autenticazione, upload o eliminazione reali. Riferimento per una futura app nativa, non WebView applicativa. Riusa tokens.css/icons.js puri e gli stili base della shell G3 senza modificare i gruppi approvati.

URL sul server workspace:

- `/design/group5/index.html?state=news&width=430`
- `/design/group5/index.html?state=settings&width=430`
- `/design/group5/index.html?state=editTeam&width=390`
- `/design/group5/index.html?state=motoSheet&width=320&text=large`
- `/design/group5/index.html?state=privacy&width=430`

Capture: `capture=1&scale=.82`, scala solo presentazione. `league=general|friends` conserva il contesto delle tab, non è autorizzazione. Root possiede le patch tab G1/G3 e non ne ha cambiato estetica. G5 Home→G1; Classifiche/Leghe→G3; News/Impostazioni locali.

Fonte notizie: docs/design-local/group5-sources/news-metadata.json, snapshot23novembre2026. Titoli/date/link originali, corpo articolo non copiato. Hero News riusa illustrazione generica Slider, non foto dell’editore o del protagonista. Fonti legali e SHA/provenienza nella stessa directory; contenuti .content.html originali, non riscritti. Crediti27voci dal sorgente, non certificazione delle licenze degli asset nuovi.

File: components.js, group5.css e galleria; fixtures.json ownerA; screenshot/QA ownerroot. [Copertura](COVERAGE.md), [handoff](HANDOFF.md), [review UX](REVIEW_UX.md). Contratto indipendente: [GROUP5_FUNCTIONAL.md](../../docs/design-local/GROUP5_FUNCTIONAL.md).

Font effettivo e servizi sistema non certificati. Fermarsi al gruppo5 dopo review e consegna; nessun gruppo successivo automatico.
