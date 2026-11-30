# Inventario — stato di implementazione

La cartella degli audit non era più presente nell'area di lavoro durante questa attività. Questo documento ricostruisce le decisioni e lo stato dell'inventario; non pretende di riprodurre integralmente il precedente audit di progettazione.

## Utilizzi approvati

| ID | Oggetto e acquisizione | Utilizzo | Stato |
|---|---|---|---|
| U-T01 | Tessera metallica 24, giorno 1 | Cartella di servizio, giorno 3 | Implementato; custodita dopo l'uso esplicito. |
| U-C01 | Chiave 24, giorno 5 | Serratura del laboratorio, giorno 6 | Implementato; custodita dopo l'uso esplicito. |
| U-G01 | Gettone della cabina, giorno 8 | Alloggiamento del quadro, giorno 9 | Implementato; custodito dopo l'uso esplicito. |
| — | Biglietto 046, giorno 2 | Confronto previsto al giorno 18 e possibile ruolo finale al 24 | Non implementati; resta attivo. |
| — | Orologio 37, giorno 6 | Ruolo futuro ancora da approvare, presumibilmente giorno 23 o 24 | Non implementato; resta attivo. |
| — | Fotografia recuperata, giorno 7 | Confronto concettualmente approvato al giorno 20, dopo la lettera | Non implementato; resta attiva. |

Le azioni usano bersagli espliciti e scelta con pulsanti, senza trascinamento. Un errore non consuma oggetti e mostra un messaggio neutro. L'interazione non risolve l'enigma. Acquisizioni e ID sono invariati. La sezione **Oggetti custoditi** resta consultabile, con ingrandimento; i non scoperti non rivelano nomi o usi.

La configurazione è in `src/content/itemUses.ts`, la derivazione degli stati e la registrazione degli eventi in `src/game/itemUses.ts`. L'archiviazione è determinata dagli utilizzi esplicitamente registrati, non dalla data o dal completamento della tappa. Le giornate già completate prima della modifica restano consultabili e non vengono registrati usi mai compiuti; i relativi oggetti rimangono attivi anche se la loro vecchia tappa è completata. Non vengono assegnati oggetti mancanti ai salvataggi storici fuori ordine.

## Persistenza e compatibilità

È mantenuta una sola chiave attiva, `linea24.progress.v1`. I dati versione 1 vengono letti senza migrazione immediata. Al primo utilizzo vengono conservati i dati v1 nella chiave inattiva `linea24.progress.v1.backup` e scritti sulla chiave attiva i dati versione 2 con `completedItemUseIds`. Se il backup non può essere scritto, la scrittura della migrazione fallisce e viene mostrato l'avviso di salvataggio; l'evento resta solo in memoria. L'export include gli eventi; l'import v1 o v2 è validato e richiede conferma. Il reset confermato azzera i dati attivi; la copia di sicurezza non è letta né fusa automaticamente.

Le build precedenti dotate della protezione per versioni non riconosciute non sovrascrivono il salvataggio v2; non si garantisce lo stesso per versioni più vecchie o schede già aperte con dati obsoleti. Usare una scheda alla volta, esportare un backup prima degli aggiornamenti e verificare ogni futura migrazione. Gli eventi sconosciuti ma validi sono conservati per evitare perdite con un catalogo successivo; l'acquisizione continua a dipendere dai completamenti.

Una prova Chromium locale con due build sulla stessa origine ha verificato passaggio da v1 a v2, rifiuto senza sovrascrittura da parte di una build precedente dotata della protezione e ripristino nella build attuale. WebKit emulato ha verificato per tutte e tre le interazioni selezione touch, migrazione con copia, refresh, archivio e zoom; per il Giorno 3 anche il feedback errato. Non sostituiscono il collaudo su iPad fisico o un aggiornamento Cloudflare reale. Lint, typecheck, build e 164 test sono passati.

## Ancora aperto

Il confronto del biglietto, il ruolo dell'orologio e il confronto della fotografia attendono l'implementazione e la verifica dei capitoli futuri. Non è stato svolto un collaudo su iPad Safari fisico, con VoiceOver o con il selettore file nativo. Le immagini e le altre modifiche preesistenti sono rimaste intatte.
