# Copertura finale — 28novembre2026

37ID presenti in167scenari, matrice e fonti in [GROUP6_COVERAGE](../docs/design-local/GROUP6_COVERAGE.md). [ConsegnaG6](../docs/design-local/GROUP6_DELIVERY.md) e [galleria](gallery.html) prevalgono sulla cronologia sottostante. QA167stati430 e148campioni stress, correzioni/review e limiti dichiarati. Approvazione finale ancora richiesta; nessun Flutter.

---

# Gruppo 1 — copertura e stato

6 novembre 2026. Stato iniziale della nuova revisione: **gruppo1 completato e revisionato localmente il6novembre; varianti in attesa del giudizio estetico founder**. La Home upcoming originale è approvata esteticamente; refactoring, fixture corrette e altre varianti non sono implicitamente approvati.

| Scenario | Inventario di riferimento | Contenuto / azioni |
|---|---|---|
| upcoming | 15,17 per lista risultati | Prossimo GP modificabile, precedente calcolato, due risultati coerenti. |
| live | 16,17 per lista risultati | Visualizza formazione read-only, precedente consultabile. |
| waiting | 15,17 | Upcoming con precedente non calcolato; entrambe CTA disabilitate, spiegazione attesa. |
| previousAbsent | 15 | Nessuna card precedente; modifica consentita, lista risultati vuota. |
| empty | 17 | Risposta vuota; calendario e squadra rimangono visibili. |
| loading | trasversale15–17 | Skeleton, nessuna azione calendario dai placeholder. |
| error | trasversale15–17 | Fallimento distinto da vuoto; Riprova dimostrativo proposto. |
| noCircuit | 17 | Entrambi i circuiti null; nessuna data/CTA inventata, squadra esistente. |

| afterLastGP | 17 | Nessun prossimo GP, precedente calcolato e risultati consultabili; distinto da noCircuit. |
| liveCreated | 16,17 | GP live e avviso sorgente per squadra creata durante il weekend; Visualizza resta attiva. |

Non confondere numeri delle vecchie tavole con ID inventario. La fixture finale è mantenuta dal reviewer funzionale A.

Le ultime due varianti appartengono alla stessa Home; non introducono nuove schermate. Winter e fallback gpType unknown restano limiti espliciti fuori dalle dieci fixture; nessun esito Winner è dedotto dall’assenza di GP.

Verifica da chiudere: screenshot dei 10 stati a 430px, viste320/390, testo ingrandito, focus/scroll/target, contrasto, fonte font effettivo con limite documentato. Reviewer A funzionale, B responsive/accessibilità, root browser e acquisizione. Le evidenze effettive prevalgono su questa lista di intenti.


Consegna6novembre: prevale docs/design-local/GROUP1_DELIVERY.md. Verificati10scenari, matrici320/390/430 e testo grande, fondo scroll e DOMfinale senza target sovrapposto. Le righe storiche «da verificare» sono superate dalle evidenze finali. Nessunavvio gruppo2/Flutter.


## Gruppo 2 — 18 novembre2026

Completato e revisionato localmente,27scenari ID10–14/23–24. [Copertura](group2/COVERAGE.md), [consegna](../docs/design-local/GROUP2_DELIVERY.md). Giudizio estetico founder pendente; gruppi3–6 e Flutter non avviati.


## Gruppo 3 — avviato18novembre2026

Autorizzati ID18–22/37: classifiche/risultati, punti piloti squadra, elenco squadre, altra rosa e Winner. Gruppo2 R4 approvato dal founder. Solo tavole locali; esitoQA e review da registrare, nessun Flutter.


19 novembre2026. Gruppo3 R2:26scenari ID18–22/37 e QAfinale26+54campioni. [Consegna](../docs/design-local/GROUP3_DELIVERY.md). Attesa founder; nessun gruppo4/Flutter.


## Gruppo4 — avviato19novembre2026

Autorizzati ID01–09 e collegamenti formazioneG2/ingressiLegheG3. Gruppo3 approvato dal founder. Solo tavole locali, QA e revisioni da completare; niente Flutter.


23 novembre2026: Gruppo4 R4: ID01–09,47scenari e collegamentiG2/G3. [Consegna](../docs/design-local/GROUP4_DELIVERY.md). Revisioni tecniche nei report A/B; Apple provvisorio e bozza non condivisa espliciti. Attesa founder.


## Gruppo5 — avviato23novembre2026

Autorizzati ID25–36 e varianti: contenuti, impostazioni, gestione e informazioni. Gruppo4 approvato; solo design locale, niente invii o operazioni distruttive reali.


25 novembre2026: Gruppo5 R3:57scenari ID25–36, QA57+96; consegna ../docs/design-local/GROUP5_DELIVERY.md. Attesa founder.
