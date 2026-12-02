# Asset moto — handoff Flutter

2 dicembre 2026. Completate le quattro colorazioni rosso, verde, arancione e giallo della moto sportiva senza pilota, usando il master blu approvato. Skill imagegen, tool built-in, un edit per colore; nessuna API a pagamento o modifica app/backend eseguita da questo task.

## Mapping per ruolo

| ID stabile | Home A: pilota e moto | Creazione / editor: sola moto sportiva |
|---|---|---|
| moto-red | assets/design-proposals/home-directions-v2/rider-red.png | assets/moto-sport-v1/moto-red.png |
| moto-blue | assets/design-proposals/home-directions-v2/rider-blue.png | assets/moto-sport-v1/moto-blue.png |
| moto-green | assets/design-proposals/home-directions-v2/rider-green.png | assets/moto-sport-v1/moto-green.png |
| moto-orange | assets/design-proposals/home-directions-v2/rider-orange.png | assets/moto-sport-v1/moto-orange.png |
| moto-yellow | assets/design-proposals/home-directions-v2/rider-yellow.png | assets/moto-sport-v1/moto-yellow.png |

Il colore scelto resta uno stesso identificativo; la presentazione dipende dalla superficie. Nessuna deduzione del colore tramite filtri RGB o valori visuali. Il mapping dal percorso remoto di produzione al colore deve restare nel relativo adapter applicativo; questi file non cambiano lo schema Firebase. Assente/sconosciuto: fallback neutro, mai rosso implicito.

## Provenienza e controllo

Master originale conservato: `assets/design-proposals/moto-sport-v1/moto-blue.png`. La copia `assets/moto-sport-v1/moto-blue.png` è byte-identica; nessun originale sovrascritto. Nuove varianti generate richiedendo solo cambio della vernice blu e delle strisce sui cerchi; parti bianche, metalli, pneumatici, sedile, posa e illuminazione preservati nel riferimento. Ispezione visuale delle quattro uscite: nessun pilota, stessa composizione, tinte distinguibili, dettagli bianchi e metallici coerenti. La generazione non è una garanzia di identità pixel per pixel.

`assets/moto-sport-v1/generation-record.json` registra prompt esatti e percorsi output. `assets/moto-sport-v1/manifest.json` registra SHA-256, dimensioni, alpha minima/massima e numero pixel completamente trasparenti, misurati sul PNG originale senza editarlo. Il nero nel viewer è sfondo di anteprima; il file conserva alpha.

## Integrazione e limite

Usare contenimento proporzionale e spazio per l'asset nel widget, senza rasterizzare l'intera schermata. Non attribuire i modelli ai piloti reali. Nessun aggiornamento automatico delle preview, del codice Flutter o dei manifest generali da questo task. Restano da verificare nei primi widget: scala relativa, trasparenza sul fondo chiaro, clipping, carico memoria e coerenza dei cinque colori a dimensione d'uso. Non è approvazione estetica separata delle quattro nuove tinte da parte del founder.
