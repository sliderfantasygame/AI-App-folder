# Gruppo 2 — copertura

Aggiornamento 17 novembre 2026. Solo design locale; nessun avvio Flutter o gruppo successivo. La preferenza per le direzioni 05-r2/07-r2 non equivale all’approvazione delle nuove viste. Fixture curate da architect A, componenti da UX, verifiche indipendenti A/B e browser dal coordinatore.

| Stato / query | ID inventario | Contenuto | Stato review |
|---|---|---|---|
| createEmpty | 10 | Creazione: sei slot vuoti | Revisionato; attesa founder |
| createSelected | 10 | Creazione: formazione completa | Revisionato; attesa founder |
| edit | 12 | Modifica formazione | Revisionato; attesa founder |
| readonly | 13 | Formazione durante GP | Revisionato; attesa founder |
| winter | 14 | Creazione in pausa invernale | Revisionato; attesa founder |
| pickerCreate | 11 | Selezione pilota: creazione | Revisionato; attesa founder |
| pickerReplacement | 11 | Selezione pilota: sostituzione | Revisionato; attesa founder |
| pickerLoading | 11 | Caricamento piloti | Revisionato; attesa founder |
| pickerEmpty | 11 | Nessun pilota ricevuto | Revisionato; attesa founder |
| pickerError | 11 | Errore elenco piloti | Revisionato; attesa founder |
| incomplete | 10 | Formazione incompleta | Revisionato; attesa founder |
| duplicate | 12 | Pilota duplicato | Revisionato; attesa founder |
| overBudget | 12 | Crediti insufficienti | Revisionato; attesa founder |
| twoChanges | 12 | Due nuovi piloti | Revisionato; attesa founder |
| tooManyChanges | 12 | Tre nuovi piloti | Revisionato; attesa founder |
| noBaseline | 12 | Formazione precedente assente | Revisionato; attesa founder |
| saving | 12 | Salvataggio in corso | Revisionato; attesa founder |
| saved | 12 | Salvataggio confermato | Revisionato; attesa founder |
| rejected | 12 | Salvataggio rifiutato | Revisionato; attesa founder |
| unknown | 12 | Esito non verificato | Revisionato; attesa founder |
| result | 23 | Dettaglio ultimo GP | Revisionato; attesa founder |
| stats2026 | 24 | Statistiche 2026 | Revisionato; attesa founder |
| stats2025 | 24 | Selezione stagione 2025 | Revisionato; attesa founder |
| statsOnly | 24 | Statistiche dal selettore | Revisionato; attesa founder |
| statsError | 24 | Errore statistiche | Revisionato; attesa founder |
| statsEmpty | 24 | Statistiche senza risultati | Revisionato; attesa founder |
| statsDemo | 24 | Statistiche: esempio grafici popolati | Revisionato; attesa founder |

Le 27 fixture non sono 27 nuove destinazioni: condividono editor, picker e dettaglio pilota. Gli ingressi dinamici per categoria preservano i sei slot; il cambio anno conserva stats-only. Dopo selezione viene aggiornata soltanto una bozza in memoria, con saldo e cambi derivati dalla baseline. Cambiare scenario azzera la bozza.

Statistiche osservate 2026 e dataset sintetico statsDemo restano separati. Le serie osservate non trascritte sono null e non diventano zero. La variante 2025 illustra caricamento, non risultati storici accertati. Gli esiti del salvataggio sono dimostrazioni senza richiesta backend.

Review pending: matrice browser finale r3, responsive 320/390/430, testo grande, fondo scroll, flussi locali, riesame A/B. Il completamento tecnico sarà registrato su evidenze; giudizio estetico founder ancora richiesto.


Chiusura18novembre: prevale [consegna](../../docs/design-local/GROUP2_DELIVERY.md). QA e revisioni A/B completati senza rilievi bloccanti locali. Le attese storiche sopra sono superate dalle evidenze della consegna.


18 novembre2026: il founder approva esplicitamente anche la revisioneR4 («perfetto!») e autorizza il gruppo3. Gruppo2 approvato esteticamente; questa approvazione non avvia Flutter.
