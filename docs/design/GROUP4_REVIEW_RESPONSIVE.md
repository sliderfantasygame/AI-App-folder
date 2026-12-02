# Gruppo 4 — review responsive, accessibilità e handoff nativo

Aggiornato23novembre2026. Reviewer mobile architect B distinto dall’autore UX. Solo ID01–09 e riuso gruppo2; nessuna UI/fixture modificata, nessun Flutter. **Review tecnica locale chiusa su evidenzeR4, con identità visivaApple esplicitamente incompleta.** Le sezioni iniziali conservano lo storico; prevale la chiusura finale.

## Metodo e fonti

Applicata [skill locale](../../skills/slider-design-handoff/SKILL.md), letto [mandato gruppo4](../PROMPT_DESIGN_LOCALE.md) ed errori.md. Conservare baseline, token e limiti font dei gruppi precedenti. A possiede contratto/fixture di autenticazione, UX le tavole; coordinatore esegue browserQA. Le condizioni del server non si deducono dalla preview.

E015/E017: versione corrente dei moduli, screenshot identificabili e misure di scroll solo al termine del movimento. Non usare password reali nelle prove. La tastiera illustrata è stress di spazio disponibile, non tastiera nativa verificata.

## Apple: fonte primaria consultata il19novembre2026

[Apple HIG — Sign in with Apple](https://developer.apple.com/design/human-interface-guidelines/sign-in-with-apple.md), sezione Displaying buttons: il controllo fornito dal sistema offre aspetto approvato, proporzioni, localizzazione e descrizione accessibile. La presenza deve avere almeno pari rilievo degli altri accessi e non richiedere scroll nel caso standard. Per il futuro iOS il riferimento è ASAuthorizationAppleIDButton; nella tavola HTML usare risorse ufficiali e dichiararne la natura dimostrativa. Nero o bianco bordato sono varianti previste su fondo chiaro. La minima geometria specifica indicata è140×30pt con margine pari a un decimo dell’altezza: **non sostituisce il target48CSSpx scelto da Slider**. Per personalizzazione del pulsante restano valide le indicazioni e risorse ufficiali Apple.

[Anteprima ufficiale pulsanti web](https://appleid.apple.com/signinwithapple/button), collegata dalla HIG: riferimento per la resa, non avvio di autenticazione. Non aggiungere form password Apple, consensi o provider; mostrare il passaggio alla superficie autorizzativa del sistema come tale. La superficie illustrativa non dimostra un’integrazione reale.

## Checklist della review

| Area | Evidenza richiesta | Stato |
|---|---|---|
| Login/registrazione | Quattro campi reali per registrazione; label associate, email appropriata, password mascherata, niente credenziali reali/consensi inventati | Attesa source/A |
| Focus/validazioni | Focus visibile, ordine logico, errori associati al campo e comprensibili senza solo colore; errore generico distinto da validazione locale | Attesa DOM |
| Invio | Loading e controlli coerenti, nessun doppio invio simulato come backend reale; annullamento/errore/successo distinti | Attesa source/A |
| Recupero/verifica email | Contenuto e destinazioni da contratto, feedback annunciabile; nessuna email inviata dalla preview | Attesa source |
| Apple | Identità e pulsante conformi alla fonte, autorizzazione sistema dichiarata; nessun modulo credenziali provider ricostruito | Attesa PNG/source |
| Nome squadra/lega | Testo lungo, etichette persistenti e validazione senza clipping; non confondere creazione con modifica stile | Attesa PNG |
| Foto/moto | Picker/permessi di sistema identificati, annullamento rappresentato; asset scelto accessibile e diverso dal casco pilota | Attesa source/PNG |
| Tastiera/stress | Campo attivo e azione raggiungibili a320/390/430 e testo grande con spazio ridotto; scroll finale provato | Attesa browser |
| Target | Almeno48CSSpx per controlli della preview, senza hitarea sovrapposte; misura logica e non pixelPNG | Attesa DOM |
| Bootstrap/update | Stati caricamento/errore/aggiornamento distinti, azioni previste e nessun contenuto non disponibile promesso | Attesa A/source |
| Riusi | Formazione/picker gruppo2 collegati nel contesto corretto; moduli crea/entra condivisi con ingressi gruppo3 | Attesa routing |

## Mappatura futura, senza codice

AuthForm e FormField condividono label, errore, focus e stato di invio; secure field resta distinto dal campo email. AuthStateMessage espone errori/esiti senza confondere timeout con certezza del risultato. AppleAuthorizationEntry separa il controllo riconoscibile dalla superficieOS gestita dal provider. LeagueEntryForm conserva contesto creazione/adesione. TeamCreationScreen separa nome, immagine, scelta moto e passaggio alla rosa condivisa. SystemMediaPickerBoundary rappresenta soltanto ingresso/esito/annullamento, lasciando al sistema selezione e permessi. BootstrapScreen/UpdateRequired mantengono gli stati definiti da contratto.

Nel futuro Flutter: layout a vincoli, campi con semantica/autofill appropriati, inset tastiera e safearea runtime, focus e scroll del controllo attivo. Né screenshot né tastieraCSS certificano comportamento su iOS/Android, autofill, secure entry, VoiceOver/TalkBack o massimo ingrandimento di sistema. Il font effettivo rimane limite documentato finché verificato dal renderer. Chiusura solo su prove concrete; nessun gruppo5 o Flutter implicito.

## Review intermedia R2 — source e prime catture

Letti components.js e HANDOFF attuali. Label for/id, email inputmode e autocapitalize, password type=password con reveal48 e aria-pressed/nome aggiornato, aria-invalid/describedby per errore locale, messaggi alert/status presenti. Modali rendono sfondo inert e trattengono focus; aggiornamento richiesto non è aggirabile con Escape. Nessuna checkbox/consenso aggiunto, nessun form credenziali Apple. `autocomplete=off` è limite della preview: non va promosso a requisito nativo, dove semantica/autofill dovranno essere collaudati.

Visionate15PNG430: login, signup, loginKeyboard, signupKeyboard, createTeamKeyboard, createTeam, appleSystem, photoPermission, photoPicker, photoDenied, updateRequired, signupInvalidPassword, createLeagueOnboarding, joinLeagueFromLeagues, chooseLeague. Form e focus leggibili, identità squadra distinta dalla moto, superfici Apple/foto/tastiera esplicitamente illustrative. Il taglio di contenuto superiore dopo focus/scroll non è perdita permanente. Il fondo tastiera richiede prova dedicata a320grande.

`browser-qa-r2.json`:47casi, zero immagini rotte/target piccoli, **12casi con overflow nonzero**. Il coordinatore identifica decorazioni login/splash e assegna fixR3 a UX; non dichiarare R2 privo di overflow né chiudere prima della prova aggiornata.

### Identità Apple: limite esplicito della tavola

Fonte primaria [Apple Design Resources](https://developer.apple.com/design/resources/) collegava il pacchetto [Logo Sign in with Apple](https://devimages-cdn.apple.com/design/resources/download/Logo-Sign-in-with-Apple.dmg). Download riuscito in `/tmp/slider-apple-logo.dmg`; mount iniziale sandbox fallito, successiva apertura readonly autorizzata mostra Developer Artwork License e richiede accordo esplicito, quindi termina senza estrazione. Nessun accordo accettato, asset estratto o programma eseguito. Non è un rifiuto dell’auto-review.

Decisione coordinatore: il pacchetto non è necessario per completare questa preview; conservare bottone nero testo-only e dichiarare identità grafica incompleta, senza richiesta di accettazione licenza. Non chiamarlo bottone ufficiale o conforme HIG. Il futuro controllo nativo ufficiale fornirà la propria resa; la specifica di passaggio al sistema resta utile già ora. L’assenza di glyph non viene mascherata da emoji o logo ridisegnato. Questa appendice non approva definitivamente la resaApple.

## Ripresa23novembre — prove responsive R3

Letto `responsive-qa-r3.json`:84combinazioni, zero overflow orizzontale, asset rotti e target censiti sotto48CSSpx. Il rilievo decorazioniR2 risulta risolto in questa matrice; la verifica finale47statiR4 resta da integrare.

Ispezionate indipendentemente tutte14PNG320large: login, loginKeyboard, signup, signupKeyboard, recovery, createTeam, createTeamKeyboard, createLeagueFromLeagues, joinLeagueOnboarding, chooseLeagueStarted, verifyEmailSent, updateRequired, appleSystem, photoPicker. Non osservate collisioni orizzontali, campi attivi e label leggibili, modali con messaggio/azione accessibili visivamente. Titoli lunghi vanno a capo senza truncamento. La tastiera rimane uno schema dichiarato; la scena con campo attivo non certifica l’accessibilità dell’ultima azione prima della prova fondo.

Nei form lunghi il contenuto procede oltre la prima finestra: attesa prova finale scroll per signup/createTeam e tastiera. Non classificare l’uscita di un titolo dallo scroll dopo focus come perdita permanente. Apple mantiene limite testo-only. R4 di recoverySuccess e QA/fondi conclusivi sono ancora in corso al momento di questa nota.


## Chiusura tecnica locale R4 — 23 novembre2026

Letti e riepilogati `browser-qa-final.json` (47stati) e `responsive-qa-final.json` (84combinazioni): zero overflow, asset rotti e target censiti sotto48CSSpx. I12overflowR2 non sono più presenti nei dati finali. Le misure sono prodotte dal coordinatore e verificate in questa review; non si attribuisce ispezione visiva indipendente di tutte47PNG: i campioni visionati sono elencati nelle sezioni precedenti, oltre alle tre catture finali qui descritte.

Visionate `recoverySuccess-430.png`, `createTeamKeyboard-320-large-final-end.png`, `signupKeyboard-320-large-final-end.png`. Alert recupero leggibile con sola azioneOK e sfondo distinto; coordinatore conferma OK→login in runtime, senza email reale. Nei due fondi con tastiera illustrativa, Procedi e Registrati sono interamente visibili e raggiungibili tramite scroll. Password mascherata nella cattura signup; nessuna credenziale reale usata da questo reviewer.

Letto `final-scroll-proof.json`: createTeamKeyboard320grande536/536 e fondo/footer440,339996; signupKeyboard410/410 e fondo440,339966 prima del footer440,339996. L’arrotondamento subpixel non indica sovrapposizione. Lo schema tastiera riduce l’area disponibile ma non certifica keyboard avoidance, chiusura o insets nativi.

**Esito: nessun rilievo tecnico bloccante aperto sui layout/campi/stati campionati.** Resta aperto il limite visivoApple testo-only: asset/glyph ufficiale non integrato, nessuna conformità HIG certificata e nessuna licenza del pacchetto accettata. La review non dichiara quindi completa l’identitàApple. Font effettivo, autofill, lettura assistita, scala massima di sistema, foto/permessi e autenticazione native richiedono future prove dopo autorizzazione; nessuna operazione backend, store o email dimostrata dalla preview.

Consegna revisionabile dal founder con questi limiti espliciti. Nessun avvio gruppo5 o Flutter e nessuna approvazione estetica desunta dalla chiusura tecnica.
