# Slider — gruppo 4: accesso e ingresso nel gioco

Design locale con moduli dimostrativi, fixture e asset separati. Nessuna autenticazione, email, clipboard o upload reali. Usare dati dimostrativi, mai credenziali personali.

URL sul server workspace:

- `/design/group4/index.html?state=login&width=430`
- `/design/group4/index.html?state=signup&width=390`
- `/design/group4/index.html?state=createTeam&width=430`
- `/design/group4/index.html?state=createLeague&entry=leagues&league=friends`
- `/design/group4/index.html?state=signupKeyboard&width=320&text=large`

Per cattura aggiungere capture=1&scale=.82; la scala non cambia i target logici. Il pannello esterno espone47fixture e livelli di evidenza. Il campo entry usa onboarding/leagues; league è limitato general/friends. Nessun dato del modulo viene messo negli URL o persistito.

Componenti in components.js, stile group4.css, fixture di proprietà architectA. Importati soltanto tokens.css e icons.js puri del gruppo1. Le patch routing nei gruppi2/3 sono coordinate da root e non ne cambiano l’estetica. [Copertura](COVERAGE.md), [handoff](HANDOFF.md), [review UX](REVIEW_UX.md).

Asset originali: logo da assets/brand; cinque moto in assets/native/moto-{red,blue,green,orange,yellow}.png, copiate da Resources/Assets.xcassets/moto del checkout Slider-app senza modificarlo. La sottocartella assets/native/moto è una copia preparatoria non referenziata dalla preview. Immagine squadra mountain-demo dichiarata proposta generica, mai casco. Le moto native servono al carosello di selezione, non sostituiscono l’illustrazione hero approvata della Home.

Apple: bottone nero di contesto; in implementazione nativa usare il componente ufficiale ASAuthorizationAppleIDButton. La preview non pretende di replicare l’interfaccia provider o sistema. Tastiera: ingombro illustrativo che riduce davvero la regione scorrevole, non tastiera interattiva simulata.

Fermarsi al gruppo4; successivi gruppi e implementazione richiedono via libera separato.
