import type { DayDefinition } from '../game/types'
import { inspect } from './day10-mechanics'
const intro = `La scala sembra scendere più in profondità di quanto dovrebbe consentire l'edificio della stazione.

Le pareti di mattoni trattengono il freddo e, a ogni gradino, la luce dell'ufficio degli ordini si allontana. Lungo il corrimano riconosci i segni lasciati da anni di mani frettolose: piccoli graffi, tratti di vernice consumata, il metallo levigato nei punti in cui qualcuno si è aggrappato più spesso.

In fondo trovi una porta pesante. La spingi e una corrente d'aria solleva la polvere accumulata sul pavimento.

L'archivio inferiore si apre davanti a te.

Vecchi armadi custodiscono registri rilegati in cuoio. Cartelle ingiallite occupano gli scaffali, ordinate secondo anni che precedono di molto la scomparsa della Linea 24. Sopra un mobile riposa una scatola di addobbi natalizi: palline di vetro avvolte nella carta, nastri scoloriti e una piccola locomotiva di latta.

Qualcuno, prima della vigilia del 1976, doveva averle riposte pensando di utilizzarle ancora.

Ti soffermi davanti a una lampada che illumina il centro della stanza. Sotto il suo chiarore emerge una cassaforte di ferro, incastonata in un mobile massiccio.

Non assomiglia alle normali casseforti che hai visto. Il suo sportello sembra appartenere a un antico meccanismo ferroviario, progettato da qualcuno che conosceva intimamente il linguaggio degli ingranaggi. Sul ripiano accanto giacciono alcune ruote dentate e un manuale di manutenzione.

Chiunque abbia custodito i documenti al suo interno, non voleva che fossero accessibili a tutti.

Ripensi alla ricevuta di instradamento e alle fotografie alterate. Finora hai trovato soprattutto frammenti, testimonianze interrotte e firme impossibili da riconoscere. Forse, dietro quello sportello, esiste ancora qualcosa che nessuno è riuscito a cancellare.

Passi una mano sul ferro freddo.

Per la prima volta ti domandi se Elia abbia nascosto quelle informazioni per proteggerle dal Controllore, oppure se qualcun altro abbia cercato di proteggerle da Elia.`
const success = `Un rumore sordo attraversa la cassaforte.

Lo sportello si libera dalla serratura e avanza lentamente, sollevando un sottile strato di polvere. L'interno profuma di carta antica e cuoio, come una biblioteca rimasta chiusa per decenni.

Fra gli ordini di servizio trovi un foglio di carico datato alla vigilia di Natale del 1976.

Scorri le annotazioni, immaginando l'attività che doveva aver animato la stazione quella sera. Il personale indaffarato, le ultime partenze, i viaggiatori desiderosi di raggiungere casa prima della festa.

Una nota a margine attira la tua attenzione.

Prima della partenza, Elia Vetro aveva affidato al deposito una valigia speciale. Era stata registrata separatamente, ma conservata insieme ai bagagli ordinari, senza alcun segno esterno che permettesse di riconoscerla.

Non ne viene indicato il contenuto.

Rileggi il suo nome. L'uomo che sembrava conoscere in anticipo il destino del treno, che aveva lasciato messaggi nascosti e affidato una lettera all'orologiaio, si era preoccupato anche di una semplice valigia.

Forse non era destinata a viaggiare.

Forse doveva rimanere esattamente dove lui l'aveva lasciata.

Il pensiero ti trattiene ancora per qualche istante davanti alla cassaforte. Se Elia sapeva che non sarebbe tornato, per chi aveva preparato quel bagaglio?

Il riferimento al deposito è ancora leggibile. Richiudi con cura il fascicolo e lasci l'archivio.

Da qualche parte nella stazione, fra le valigie di una vigilia lontana, qualcosa potrebbe aspettare di essere finalmente ritirato.`
const transcript = `Innesto delle ruote: le ruote sullo stesso piano ingranano quando la somma dei denti coincide con la distanza indicata fra i due perni. Alberi solidali: due ruote montate sul medesimo albero girano insieme, alla stessa velocità e nello stesso verso. Non ingranano fra loro. Rapporto di trasmissione: ogni coppia inverte il verso di rotazione. Rapporto = denti della motrice / denti della condotta. Moltiplicare i rapporti delle quattro coppie. Taratura: 49 giri della manovella in senso orario, 66 giri dell'uscita nello stesso senso. Utilizzare una sola volta ciascuna ruota del vassoio.`
export const day10: DayDefinition = {day:10,status:'ready',title:'La cassaforte delle combinazioni impossibili',intro,documents:[{id:'manual',title:'Manuale di trasmissione',text:transcript,fallbackText:true}],puzzle:{type:'fields',fields:['A0','A1','B1','B2','C2','C3'].map(id=>({id,label:id})),prompt:'Ricostruisci la trasmissione.',validate:value=>inspect(['A0','A1','B1','B2','C2','C3'].map(k=>Number(value[k]))).solved,successMessage:'La cassaforte si apre.'},hintTitle: `Il valzer degli ingranaggi`, hint: `Piccole ruote dai denti dorati,
custodiscono segreti dimenticati.

Chi muove e chi segue non hanno ugual passo,
ma insieme procedono senza fracasso.

Due ruote sullo stesso asse poggiate,
danzano unite, mai separate.

Non basta conoscere l'ultimo giro,
ascolta di tutta la macchina il respiro.`,success,diary:'',diarySections:[{type:'narration',text:intro},{type:'narration',text:success}]}
