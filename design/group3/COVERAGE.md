# Gruppo 3 — copertura

18 novembre 2026. Autorizzato soltanto gruppo 3. I gruppi 1/2 sono preservati; non avviati gruppo 4 o Flutter. 26 fixture per ID18–22/37, senza equiparare fixture a nuove destinazioni.

| Stato / query | ID | Vista / stato | Review |
|---|---|---|---|
| classic | 18 | standings / ready | Revisionato localmente; attesa founder |
| lastGp | 19 | standings / ready | Revisionato localmente; attesa founder |
| classicEmpty | 18 | standings / empty | Revisionato localmente; attesa founder |
| classicLoading | 18 | standings / loading | Revisionato localmente; attesa founder |
| classicError | 18 | standings / error | Revisionato localmente; attesa founder |
| lastGpEmpty | 19 | standings / empty | Revisionato localmente; attesa founder |
| lastGpLoading | 19 | standings / loading | Revisionato localmente; attesa founder |
| lastGpError | 19 | standings / error | Revisionato localmente; attesa founder |
| classicOtherLeague | 18 | standings / ready | Revisionato localmente; attesa founder |
| leaguePicker | 18,19,21 | leaguePicker / ready | Revisionato localmente; attesa founder |
| latecomer | 19 | standings / latecomer | Revisionato localmente; attesa founder |
| teamPoints | 20 | teamPoints / ready | Revisionato localmente; attesa founder |
| teamPointsEmpty | 20 | teamPoints / empty | Revisionato localmente; attesa founder |
| teamPointsLoading | 20 | teamPoints / loading | Revisionato localmente; attesa founder |
| teamPointsError | 20 | teamPoints / error | Revisionato localmente; attesa founder |
| teams | 21 | teams / ready | Revisionato localmente; attesa founder |
| teamsEmpty | 21 | teams / empty | Revisionato localmente; attesa founder |
| teamsLoading | 21 | teams / loading | Revisionato localmente; attesa founder |
| teamsError | 21 | teams / error | Revisionato localmente; attesa founder |
| roster | 22 | roster / ready | Revisionato localmente; attesa founder |
| rosterEmpty | 22 | roster / empty | Revisionato localmente; attesa founder |
| rosterLoading | 22 | roster / loading | Revisionato localmente; attesa founder |
| rosterError | 22 | roster / error | Revisionato localmente; attesa founder |
| emptyTeam | 21,22 | teams / emptyTeam | Revisionato localmente; attesa founder |
| winner | 37 | winner / ready | Revisionato localmente; attesa founder |
| winnerNotEligible | 18,37 | standings / ready | Revisionato localmente; attesa founder |

Azioni locali: selettore lega conserva contesto classic/lastGp/teams; classic non ha tap sulle righe; lastGp apre punti squadra o avviso latecomer; squadre apre rosa corrente o avviso senza piloti; ritorno ripristina il contesto. La rosa altra squadra è lista readonly per prezzo discendente, non griglia editor né lista per punti. Winner richiede i quattro guard booleani espliciti e si chiude con X. La truth table delle fixture copre un caso positivo e cinque negativi.

Crea/entra lega restano destinazioni ai moduli condivisi del gruppo 4, non duplicati. Dettaglio pilota è destinazione ID23 dichiarata con nome/punti effettivi; non si apre Izan36 quando si tocca un altro pilota.

Limiti: dati classifiche e vittoria sintetici; presenza delle viste nel sorgente non certifica produzione. Empty/error distinti nel redesign sono P dove il sorgente converge sul vuoto. Font effettivo, screen reader nativi e integrazione non certificati. Review tecnica e approvazione estetica founder ancora da chiudere su screenshot/browser e report indipendenti.


19novembre2026: QA R2 conclusa,26scenari430+54campioni responsive. Prevale [consegna](../../docs/design-local/GROUP3_DELIVERY.md); i passaggi storici QApendente sono superati dalle evidenze finali. Approvazione estetica ancora richiesta.


19 novembre2026: il founder approva il gruppo3 («ottimo, mi piace molto») e autorizza soltanto il gruppo4. Nessun avvio Flutter.
