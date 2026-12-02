# Gruppo 4 — collegamenti fra tavole

19 novembre 2026. Solo navigazione fra preview locali; non implementa autenticazione o persistenza delle bozze fra documenti.

- G3 Crea lega / Entra in una lega → G4 `state=createLeague|joinLeague&entry=leagues&league=general|friends`. Alias risolti negli scenari espliciti FromLeagues. Il ritorno usa destinazione fissa G3 teams e lega selezionata, mai un URL arbitrario.
- G4 creazione squadra → G2 `state=createEmpty&entry=onboarding|leagues&return=group4-team&league=general|friends`.
- G2 Indietro consuma prima la propria navigazione interna picker/statistiche; quando lo stack è vuoto e return=group4-team, torna a G4 createTeam con entry e league validati.
- I parametri sono solo enum di contesto. Nessun nome, email, password, immagine o token in URL. Nessun localStorage o credenziale salvata.
- I componenti estetici approvati G2/G3 rimangono invariati; modifiche circoscritte al routing e alle versioni cache. La bozza del form G4 non viene automaticamente serializzata in G2: il collegamento illustra il percorso; la futura app nativa dovrà mantenere il modello di creazione in memoria.

QA e prove effettive saranno riepilogati nella consegna G4. La presenza dei link non certifica la creazione di un account, lega o squadra.
