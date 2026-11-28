import type { DayDefinition } from '../game/types'

const intro = `Lasci il tavolo dell’archivio dopo aver rimesso in ordine le fotografie. La fotografia recuperata, con Elia Vetro accanto alla figura dal volto cancellato, continua a sembrarti una domanda lasciata aperta. Il fascicolo di servizio sigillato che hai intravisto nel cassetto potrebbe contenere altre risposte, ma prima vuoi capire dove conduca la porta in fondo alla stanza.

La maniglia oppone una breve resistenza, poi cede. Dall’altra parte trovi la vecchia cabina dei segnali. La neve copre quasi interamente i vetri; attraverso una fessura distingui appena i binari che scompaiono nel bianco. Una lampada verde illumina il banco e i suoi interruttori consumati. La sua luce non sembra abbastanza forte da raggiungere gli angoli, dove fili e strumenti riposano sotto uno strato di polvere.

Sul legno sono disposte cinque strisce di telegrammi, accanto a un manuale del telegrafista e a un foglio di protocollo. I bordi delle carte sono ingialliti, ma i segni impressi sono ancora leggibili. Qui il personale ferroviario trasmetteva i dispacci durante la notte del 24 dicembre 1976. Ogni striscia conserva un orario, una sequenza di impulsi e un timbro; non sembrano essere state lasciate nell’ordine in cui arrivarono.

La trasmittente sul banco emette un breve crepitio. Seguono alcuni impulsi, poi il silenzio. Aspetti, e il suono ritorna: pare che l’apparecchio sia rimasto in ascolto per cinquant’anni, in attesa di una risposta. Ti avvicini senza toccare i fili. Non sai se la voce del Controllore ti abbia guidata fin qui o se questa stanza custodisca qualcosa che neppure lui conosce.

Sotto il banco scopri un cassetto sigillato. Un selettore a quattro cifre ne controlla l’apertura e la riattivazione; il protocollo sul tavolo descrive come ricavare la sequenza dai dispacci. Accosti la lampada alle carte. Fuori la neve continua a cadere, mentre il ticchettio della trasmittente scandisce il tempo fra una lettura e l’altra.`

const success = `Quattro scatti attraversano il banco e la trasmittente smette di gracchiare. Per un momento resti immobile, ascoltando il silenzio che prende il posto degli impulsi. Poi il cassetto si apre di pochi centimetri. Lo tiri verso di te e la lampada verde illumina un gettone d’ottone, pesante, marcato con il numero 24. Lo raccogli: il metallo è freddo e il bordo porta i segni di un lungo uso.

Accanto al gettone trovi una striscia di carta. Qualcuno vi ha attribuito a Elia una frase scritta con inchiostro scuro: «Se il segnale tace, cercate chi ha firmato l’ordine.» La rileggi, ma non c’è altro che spieghi quale ordine avesse in mente o perché il segnale dovesse tacere. Non puoi sapere se la frase sia stata trascritta fedelmente, né quando sia stata lasciata nella cabina.

Sotto la striscia giace un foglio di autorizzazione. La riga della firma è coperta da una macchia d’inchiostro: ne distingui appena i bordi, troppo poco per riconoscere il nome. Non tenti di raschiarla; la carta sembra fragile e potresti cancellare anche ciò che rimane.

Dal corridoio arriva un colpo secco, poi un altro: il rumore regolare di un timbro che batte sulla carta. Ti volti verso la porta. L’ufficio oltre il passaggio dovrebbe essere vuoto, eppure il suono si ripete. Conservi il gettone e lasci il foglio al riparo nel cassetto. Seguendo quei colpi, ti prepari a cercare l’ufficio degli ordini e delle autorizzazioni.`

export const day08: DayDefinition = {
  day: 8, status: 'ready', title: 'I telegrammi fuori tempo', intro,
  documents: [
    {id:'telegrams', title:'Telegrammi di servizio', fallbackText:true, text:'T-01, ricevuto 22:14, punto punto trattino trattino trattino, SERVIZIO. T-02, ricevuto 22:06, punto punto punto punto trattino, SERVIZIO. T-03, ricevuto 22:21, trattino punto punto punto punto, SERVIZIO. T-04, ricevuto 22:10, trattino trattino trattino punto punto, SERVIZIO. T-05, ricevuto 22:17, trattino trattino trattino trattino trattino, PROVA. Le strisce marcate PROVA non sono dispacci operativi.'},
    {id:'decoder', title:'Manuale del telegrafista', fallbackText:true, text:'Codice degli impulsi: 0 -----; 1 .----; 2 ..---; 3 ...--; 4 ....-; 5 .....; 6 -....; 7 --...; 8 ---..; 9 ----. Ogni cifra è composta da cinque impulsi, letti da sinistra a destra.'},
    {id:'protocol', title:'Protocollo di riattivazione', fallbackText:true, text:'Escludere le trasmissioni di PROVA. Ordinare i dispacci di SERVIZIO secondo l’ora di ricezione, dal primo all’ultimo. Tradurre i cinque impulsi di ciascun dispaccio in una cifra usando il manuale. Inserire le quattro cifre nell’ordine ricostruito sul selettore.'},
  ],
  puzzle: {type:'numeric', label:'Codice a quattro cifre', digits:4, subtitle:'Quale codice di quattro cifre riattiva il selettore della cabina?', prompt:'Inserisci le quattro cifre.', errorMessage:'La trasmittente gracchia: uno degli impulsi è fuori tempo.', successMessage:'Quattro scatti secchi. Il cassetto della cabina si apre.', validate: value => value === '4826'},
  hintTitle: `Il sussurro dei fili`, hint: `Cinque messaggi attraversano la notte,
ma non tutte le voci vanno accolte.

C'è chi parla soltanto per provare,
senza avere un viaggio da raccontare.

Fra punti e tratti cerca un significato,
nel linguaggio che il rame ha tramandato.

Lascia che il tempo accompagni ogni voce,
e il silenzio ritroverà la sua luce.`,
  success, diary:'', diarySections:[{type:'narration', text:intro}, {type:'narration', text:success}],
}
