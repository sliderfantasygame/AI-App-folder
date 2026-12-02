# Materiali Drive

Consultati tramite plugin Google Drive il 29 ottobre 2026, sola lettura.

- Cartella Slider: https://drive.google.com/drive/folders/1ErkFrEo9IyxPJ_KDidAhYvFAOPD54xpx
- Slider DOC.docx, modificato 2 marzo 2026: https://docs.google.com/document/d/1-xfIKXcPG8BI9Ye7YsmQz0jhX7_2iJi-/edit
- Slider ATE WIP, modificato 27 marzo 2026: https://docs.google.com/document/d/17i36LRbaIXV0CnlOKyWmdSsq6FzQLOGT/edit
- App screens, sottocartelle login, set game, home, rider detail, leghe, settings, standings: https://drive.google.com/drive/folders/1sZuwUzptUZg7j3WZbRmv2D7K_T0HZNMc
- Screens, cinque PNG inventariati, non ancora ispezionati visivamente: https://drive.google.com/drive/folders/17DNVrorgKW0zSd2u7-0zoR45aiouA0WT
- Avatar piloti: https://drive.google.com/drive/folders/1jkb11gPcoE_5wO2AUpeoFtcOebbI-7eP
- Mockup: https://drive.google.com/drive/folders/1Dr53cQG-ux8HKox9J82McnWHBIzb1qfH
- Images: https://drive.google.com/drive/folders/1MMCNdk95RQDaRwjBOTpk_UD-bU3nyLPG

DOC descrive percorsi, risorse, colori, squadra da sei piloti, budget, leghe, GP, statistiche e impostazioni. ATE documenta endpoint e payload di lettura/mutazione. Gli esempi non costituiscono contratti runtime validati: includono incongruenze tipografiche, nomi campo e stagioni da confrontare con backend.

Conflitti da non risolvere per supposizione: DOC dice di omettere News mentre sorgente/cronologia App Store le includono; descrive Google su Android, premium e modifiche future; budget fisso 120 nel documento contro 120/125 condizionale nel sorgente. Tutte queste differenze richiedono matrice e decisione del founder prima dell'implementazione.

Identità vincolata dal founder: logo e mainBlue/mainPurple intoccati. Valori sorgente osservati in Xcode e ricontrollati in sola lettura il 30 ottobre 2026 in [UIColor+.swift](/Users/stefano/Desktop/Slider-app/Slider/Sources/Extensions/UIColor+.swift:21), percorso repository `Slider/Sources/Extensions/UIColor+.swift`, commit locale `c7a244614c9a689081f02d0a52923a43abb0de0d`. Il file non presenta modifiche locali rispetto a quel commit; le altre modifiche preesistenti del checkout non sono state toccate.

- mainBlue: RGBA (0, 0.5688244048, 0.9686274529, 1).
- mainPurple: RGBA (0.6760926863, 0.5405423641, 1, 1).

Conservare i valori sorgente come riferimento autorevole; non sostituirli automaticamente con RGB arrotondati riportati nel documento.
