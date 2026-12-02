# Gruppo 4 — consegna delle tavole locali

23 novembre 2026. R4, ID01–09 con collegamenti alla formazioneG2 e ingressiLegheG3. **47scenari consegnati e revisionati localmente; giudizio estetico founder pendente.** Nessun Flutter o gruppo5 avviato.

Preview: http://127.0.0.1:8965/design/group4/index.html?state=login&width=430&review=final

## Materiali

- [Copertura](../../design/group4/COVERAGE.md) e [specifiche/handoff](../../design/group4/HANDOFF.md).
- [Regole e fonti Swift](GROUP4_FUNCTIONAL.md), fixture separate con campi vuoti eccetto nome squadra dimostrativo.
- [Collegamenti fra gruppi](GROUP4_LINKS.md).
- Revisioni indipendenti [funzionale A](GROUP4_REVIEW_FUNCTIONAL.md) e [responsive B](../design/GROUP4_REVIEW_RESPONSIVE.md): prevalgono le chiusure R4 sulle note storiche.
- Screenshot in design/group4/screenshots; assetmoto originali verificati con SHA256 (asset-audit.json).

## Prove effettive del coordinatore

browser-qa-final.json:47scenari a430px, nessun overflow orizzontale, asset rotto o target censito sotto48CSSpx. Password vuote in tutte le fixture. responsive-qa-final.json:14scenari ×320/390/430 ×testo normale/grande =84campioni con gli stessi esiti. Questa copertura campionata non certifica tutte le combinazioni possibili.

Fondo320grande con tastiera illustrativa: creazione squadra536/536, registrazione410/410. Il fondo del contenuto coincide con l’inizio del footer entro arrotondamento subpixel; azioni raggiungibili. Prove final-scroll-proof.json e catture *-final-end.

Interazioni provate: registrazione vuota valida solo password e sposta focus; password dimostrativa con cifreUnicode viene accettata senza introdurre requisiti lettere/maiuscole. Creazionelega rifiuta password senza numero, accetta campione numerico senza speciale; login non applica policy di registrazione. Nessun invio reale. Apple Annulla→login con avviso. MotoBlu selezionata e nome bozza restano dopo annullamento scelta foto. Recupero confermato mostra alertEmailinviata/Controllaspam, sfondo inert, OK→login.

G3Legaamici Crea/Entra aprono i due moduli FromLeagues preservando friends; Indietro torna alle squadre della stessa lega. Creazione squadra→G2createEmpty con entry/league/return validati; Indietro torna aG4createTeam. Nessun nome/email/password/token viene inserito negli URL. Le azioni remote restano note o scenari dimostrativi.

## Correzioni di revisione

R2: conteggio grapheme e cifra UnicodeNd, contesto fixture non sovrascritto dall’ingresso iniziale, spiegazione errorebootstrap visibile, annullamentoApple torna al login. R3: decorazioni scacchi confinate, eliminato overflow iniziale. R4: conferma recupero via alert e ritorno invece di successo inline con nuovo invio immediato.

## Punti aperti e limiti

1. **Pulsante Apple testo-only provvisorio.** Non è una risorsa ufficiale o conformitàHIG certificata. La specifica nativa usa ASAuthorizationAppleIDButton, che fornisce identità e resa ufficiali. Non accettata la licenza aggiuntiva del pacchetto artwork; nessun asset estratto o logo inventato.
2. **Collegamento fra tavole, non bozza condivisa:** G4→G2 mantiene il contesto di navigazione, ma nome/immagine/moto non vengono propagati; G2 usa la propria fixture. Il ritorno ricostruisce il campione. Lo stato condiviso dovrà esistere nell’app futura.
3. Tastiere, foto e autorizzazioneApple sono superfici illustrative; niente auth, email, clipboard, upload, permessi o store reali. Font effettivo, DynamicType, VoiceOver/TalkBack, autofill e insets nativi restano da verificare nel nativo.

Le catture storiche con suffisso.png contengono byteJPEG restituiti dal browser; non sono immagini convertite. Le catture di consegna.jpg usano estensione corretta. I report descrivono prove locali e non collaudo del backend.

Attendere feedback estetico; nessuna prosecuzione automatica ai gruppi5/6 o Flutter.


Chiusura23novembre: review funzionaleA e responsiveB chiuse sulle evidenzeR4, senza rilievi tecnici bloccanti locali. Limiti Apple e trasferimento bozza non risolti dalla review; mantenuti espliciti. Screenshot di consegna: design/group4/screenshots/createTeam-delivery.jpg.


23 novembre2026: il founder approva il risultato del gruppo4 («ok va bene come risultato») e autorizza soltanto il gruppo5. I limiti dichiarati restano registrati; nessun Flutter.
