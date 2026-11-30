import { expandedSolved } from './day09-expanded'
import type { DayDefinition } from '../game/types'
const intro = `Il timbro batte ancora.

Un colpo secco, seguito da una breve pausa. Poi un altro, identico al precedente. Lo senti provenire dall'altra estremità del corridoio, oltre una porta dalla quale filtra una sottile striscia di luce.

Ti avvicini lentamente, aspettandoti quasi di sorprendere un impiegato intento a sistemare gli ultimi documenti prima della partenza. Ma quando raggiungi la soglia, il rumore si interrompe.

L'ufficio è vuoto.

Sulla scrivania riposa un timbro di legno, accanto a un tampone d'inchiostro ormai secco. Una piccola ghirlanda circonda il calamaio e, sotto il vetro che protegge il piano del tavolo, qualcuno ha conservato una cartolina natalizia. Raffigura una locomotiva che attraversa un paesaggio innevato, sotto un cielo pieno di stelle.

Alle pareti, scaffali di fascicoli custodiscono gli ordini e le autorizzazioni della Linea 24. Qui venivano decise le partenze, assegnati i binari e approvati i cambiamenti di percorso. Ti domandi quante persone abbiano affidato il proprio viaggio a decisioni prese proprio in questa stanza, senza conoscerne nemmeno l'esistenza.

Ripensi alla frase attribuita a Elia, ritrovata nella cabina dei segnali.

«Se il segnale tace, cercate chi ha firmato l'ordine.»

Qualcosa impedisce di leggere quella firma. Non sai se sia stato un gesto deliberato o una conseguenza degli anni trascorsi. Eppure qualcuno ha lasciato abbastanza tracce perché tu potessi arrivare fin qui.

La luce della scrivania illumina appena un grande quadro meccanico fissato alla parete. Sulla sua superficie corre un intreccio di piccoli binari metallici, simili a quelli dei modellini osservati nella bottega di Valbruma. Questa volta, però, non sembrano appartenere a un giocattolo.

Ti avvicini al quadro. Da qualche parte, dietro il muro, percepisci una vibrazione leggera, profonda, quasi il passaggio lontano di un convoglio.

La Linea 24 non compare più sulle mappe. Eppure, qualcosa continua a muoversi lungo i suoi binari.

Accanto al quadro trovi un vecchio manuale di servizio. Lo apri, mentre l'ufficio torna a immergersi nel silenzio.`
const success = `Una piccola luce si accende sul quadro.

Ne segue un'altra, poi un'altra ancora, finché un filo luminoso attraversa i binari metallici da un'estremità all'altra. Per un momento hai l'impressione di osservare dall'alto il viaggio di un treno minuscolo, diretto verso una destinazione che non riesci a vedere.

Dietro la parete risuona un colpo profondo. Una porta di servizio si apre lentamente.

Ma prima di raggiungerla, noti un foglio che sporge da una fessura del telaio. Lo estrai con cautela. È una ricevuta originale di instradamento, datata 24 dicembre 1976.

Parte del timbro è stata cancellata e la firma è irriconoscibile. Una riga, tuttavia, è rimasta intatta.

Quella notte, la Linea 24 non è stata semplicemente fermata.

È stata dirottata su un tracciato che non compare sulle mappe ordinarie.

Ti torna in mente la locomotiva incontrata la prima sera, immobile nella nebbia. Fino a questo momento ti sei chiesta come fosse possibile che un intero treno fosse scomparso. Adesso cominci a porti una domanda diversa.

E se non fosse scomparso affatto? Se avesse semplicemente raggiunto un luogo dal quale nessuno sapeva come riportarlo indietro?

Oltre la porta aperta, una scala scende nell'archivio inferiore. L'aria che sale odora di carta, ferro e legno umido.

Conservi la ricevuta e ti avvicini al primo gradino.

Da quando sei salita sulla Linea 24, hai seguito le tracce di un uomo scomparso. Ora, per la prima volta, hai la sensazione di seguire anche il percorso del suo treno.`
export const day09: DayDefinition = {day:9,status:'ready',title:'Il quadro degli scambi proibiti',intro, documents:[{id:'switchboard-guide',title:'Istruzioni del quadro',text:"Il quadro ha cinque piani collegati in sequenza. Usa i pulsanti dei piani per passare da uno all'altro: l'uscita a destra di un piano porta all'ingresso a sinistra del successivo. Tocca una tessera per ruotarla di 90 gradi. Le tessere con la stessa lettera sono accoppiate: ruotando una, anche l'altra ruota nello stesso senso. Ogni giunto deve combaciare sui due lati. Completa un collegamento continuo su tutti e cinque i piani. Alcune diramazioni sono ingannevoli. Puoi annullare o ricominciare senza limite di manovre.",fallbackText:true}], puzzle:{type:'numeric',label:'Quadro',digits:405,prompt:'Ricollega ingresso e uscita.',validate:value => expandedSolved([...value].map(Number)),successMessage:'Il collegamento è completo.'}, hintTitle: `La danza dei binari`, hint: `Fra mille sentieri di ferro intrecciati,
alcuni destini rimangono legati.

Se un binario cambia direzione,
un altro gli risponde, senza esitazione.

Non basta raggiungere una nuova soglia,
se il cammino seguente si spezza e si spoglia.

Segui il viaggio attraverso ogni piano,
finché ciò che era diviso si stringe la mano.`,success,diary:'',diarySections:[{type:'narration',text:intro},{type:'narration',text:success}]}

