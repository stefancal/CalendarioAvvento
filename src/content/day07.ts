import type { DayDefinition } from '../game/types'

const intro = `Il passaggio dietro gli scaffali è appena abbastanza largo da lasciarti avanzare. La luce del laboratorio resta alle tue spalle, fino a ridursi a una striscia sottile. Porti con te il ricordo della fotografia trovata nell’orologio: Elia Vetro è accanto a qualcuno il cui volto è stato cancellato con cura. Quel gesto sembra più intenzionale di qualunque strappo lasciato dal tempo.

Il corridoio sbocca in una stanza vasta e silenziosa. Scaffali di ferro salgono fino al soffitto, carichi di scatole, registri e buste di carta ingiallita. Da un vetro alto filtra un chiarore freddo; fuori, la neve si posa sui binari abbandonati. Una ghirlanda secca pende sopra una porta interna, ultimo resto di una festa lontana. Sotto i tuoi passi la polvere conserva tracce confuse, troppo vecchie per dirti chi sia passato di là.

Su un tavolo trovi una lampada a braccio. Quando la accendi, il fascio illumina cartelle segnate con l’anno 1976, strisce di negativi e fotografie raccolte in fogli. L’odore della carta si mescola a quello acre della pellicola. Alcune buste sono state richiuse in fretta; altre hanno etichette sovrapposte, come se qualcuno avesse voluto correggere una classificazione senza lasciare spiegazioni.

Apri un registro relativo alla notte della scomparsa. Le immagini della stazione sono state catalogate insieme ai rispettivi orari, ma l’ordine dei reperti non coincide necessariamente con quello degli avvenimenti. Accanto al volume giace un foglio di fotografie; poco più in là, una pellicola originale è stata conservata a parte. Fra stampa e negativo si intravede una discrepanza: la documentazione di quella notte è stata manomessa. Non sai da chi, né quando.

In fondo al tavolo un cassetto metallico resiste alla tua mano. La serratura ha quattro rotelle. Una targhetta di servizio spiega il criterio di apertura: occorrono le cifre delle targhette ferroviarie autentiche, lette nell’ordine cronologico degli scatti. Devi quindi confrontare le immagini con il registro e, dove le prove divergono, capire quale documento conserva ciò che fu davvero fotografato.

Avvicini i tre reperti alla lampada. Nel silenzio dell’archivio, mentre oltre il vetro la neve continua a cadere, cominci a ricostruire i minuti che precedettero la scomparsa.`

const success = `Il cassetto si apre con uno scorrimento ruvido. Dentro, protetta da una busta sottile, trovi una fotografia seppia. La sollevi dai bordi e riconosci subito Elia Vetro. Accanto a lui c’è una seconda persona: il volto è stato cancellato deliberatamente, con la stessa precisione che avevi notato nella piccola immagine custodita nell’orologio. Il resto della scena è rimasto intatto.

La osservi sotto la lampada, cercando un dettaglio che possa restituire un nome a quella figura. La carta però non offre risposte. Chi ha alterato l’immagine ha lasciato abbastanza da suggerire una presenza, ma non abbastanza da renderla riconoscibile. Non puoi stabilire se le due fotografie siano state modificate dalla stessa mano.

Sul retro trovi un appunto incompleto, inciso con una grafia frettolosa: «Prima della notte del 24 dicembre, predisporre la scomparsa del treno. Il fascicolo di servizio…». L’ultima parte manca; il bordo della carta è consumato e non sai se il seguito sia stato tagliato o scritto altrove. Le parole suggeriscono un piano preparato in anticipo, ma non dicono chi lo abbia concepito, né per quale ragione.

Riponi la fotografia con attenzione. Nel cassetto rimane una linguetta di cartone che indica un fascicolo di servizio sigillato. Non c’è un nome sulla copertina visibile, soltanto un segno d’archivio ormai sbiadito. Lo lasci dov’è per il momento e memorizzi la sua posizione.

La lampada getta un'ombra lunga sugli scaffali. Fuori continua a nevicare; dentro, fra le carte del 1976, un'altra domanda aspetta di essere aperta.`

export const day07: DayDefinition = {
  day: 7, status: 'ready', title: 'L’archivio delle fotografie perdute', intro,
  documents: [
    {id:'photos', title:'Le quattro fotografie', fallbackText:true, text:'FOTO 041: cabina dei segnali, targhetta 1. FOTO 043: treno verso la galleria, targhetta 9. FOTO 044: arrivo della locomotiva, targhetta 7. FOTO 042: banchina deserta, targhetta 2.'},
    {id:'catalog', title:'Registro fotografico', fallbackText:true, text:'24 dicembre 1976. FOTO 041: 23:18, cabina dei segnali. FOTO 042: 23:05, banchina deserta. FOTO 043: 23:24, treno verso la galleria. FOTO 044: 23:12, arrivo della locomotiva. Le fotografie sono archiviate per numero di reperto, non per ordine degli scatti. In caso di discrepanze, il negativo originale costituisce la prova autentica.'},
    {id:'negatives', title:'Negativo originale', fallbackText:true, text:'Negativo originale del reperto 041: la cabina dei segnali reca una targhetta con la cifra 4. La stampa può essere alterata; la pellicola conserva ciò che è stato fotografato.'},
  ],
  puzzle: {type:'numeric', label:'Codice a quattro cifre', digits:4, subtitle:'Quali quattro cifre aprono la serratura dell’archivio?', prompt:'Inserisci le quattro cifre.', errorMessage:'La serratura resta immobile. Controlla l’ordine degli scatti e ciò che la pellicola conserva.', successMessage:'Quattro scatti metallici risuonano nel silenzio. Il cassetto dell’archivio si apre.', validate: value => value === '2749'},
  hintTitle:'La memoria della luce', hint:`Quattro immagini nella notte,
ma le ore son tutte interrotte.

Non seguire il numero scritto,
segui il tempo, silente e diritto.

Se una cifra ti pare cambiata,
cerca l’ombra sulla pellicola salvata.

Ciò che appare può ingannare,
ma la luce sa ricordare.`,
  success, diary:'', diarySections:[{type:'narration', text:intro}, {type:'narration', text:success}],
}
