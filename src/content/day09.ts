import { expandedSolved } from './day09-expanded'
import type { DayDefinition } from '../game/types'
const intro = `Il rumore del timbro ti guida nel corridoio, poi si interrompe. Resti in ascolto davanti alla porta socchiusa dell’ufficio degli ordini e delle autorizzazioni. Nessun passo risponde al tuo; soltanto il legno si assesta piano mentre entri.

La luce cade su scaffali di fascicoli e su un tavolo dove la polvere conserva il segno rettangolare di un foglio rimosso. Ripensi all’autorizzazione nella cabina e alla firma nascosta dall’inchiostro. La frase attribuita a Elia continua a risuonare nella memoria: «Se il segnale tace, cercate chi ha firmato l’ordine.» Non sai ancora quale ordine cercare, né chi abbia lasciato quel messaggio.

Tocchi il gettone della cabina nella tasca. Il suo peso ti ricorda che appartiene alla Linea 24, come gli strumenti abbandonati in questa stanza; non sembra indicare una serratura. La voce del Controllore ti ha accompagnata fin qui, ma non basta a spiegare il silenzio dell’ufficio o il timbro che hai sentito.

Sulla parete opposta domina un grande quadro meccanico. Una rete di binari attraversa la superficie scura fra due estremità segnate. Tessere mobili interrompono la linea, mentre sottili giunture mostrano dove le parti possono muoversi. Una targhetta lo descrive come il collegamento fra la cabina e l’archivio delle autorizzazioni. Accanto è rimasto un manuale, protetto da una copertina consumata.

Ti avvicini. Il quadro non è soltanto una mappa: ogni scatto sembra destinato a mettere in movimento qualcosa oltre il muro. Apri il manuale e osservi le connessioni, cercando di capire come riportare continuità alla linea. Dall’altra parte potrebbe esserci l’archivio; per ora, nella stanza, senti soltanto il tuo respiro.`
const success = `Una linea di lampade si accende sul quadro e percorre lentamente i binari fino all’uscita. Il bagliore raggiunge l’ultimo tratto; oltre la parete risponde un colpo basso, seguito dal cigolio di una porta di servizio che si apre. Non senti più il timbro.

Ti avvicini al telaio. In una fessura, prima nascosta dall’ombra, sporge il bordo di un foglio. Lo estrai con cautela: è una ricevuta originale di instradamento, datata alla notte del 24 dicembre 1976. Una parte del timbro è stata cancellata, e la firma è irriconoscibile. Non puoi attribuirla a nessuno.

Il testo che rimane leggibile indica che il treno non fu semplicemente fermato. Venne dirottato su un tracciato non riportato sulle mappe ordinarie. Rileggi la frase, seguendo con il dito il margine della carta senza toccare l’inchiostro. È una traccia concreta, ma non spiega chi abbia disposto il cambiamento né dove conducesse quella linea.

Conservi la ricevuta e guardi verso la porta aperta. Una scala scende nell’archivio inferiore degli ordini; l’aria che sale porta con sé odore di carta vecchia e metallo freddo. Le lampade del quadro restano accese alle tue spalle. Fai il primo passo verso il basso, con la sensazione che fra quei fascicoli possa trovarsi l’ordine cercato, o soltanto un’altra domanda.`
export const day09: DayDefinition = {day:9,status:'ready',title:'Il quadro degli scambi proibiti',intro, documents:[{id:'switchboard-guide',title:'Istruzioni del quadro',text:"Il quadro ha tre piani collegati in sequenza. Usa i pulsanti dei piani per passare da uno all'altro: l'uscita a destra di un piano porta all'ingresso a sinistra del successivo. Tocca una tessera per ruotarla di 90 gradi. Le tessere con la stessa lettera sono accoppiate: ruotando una, anche l'altra ruota nello stesso senso. Ogni giunto deve combaciare sui due lati. Completa un collegamento continuo su tutti e tre i piani. Alcune diramazioni sono ingannevoli. Puoi annullare o ricominciare senza limite di manovre.",fallbackText:true}], puzzle:{type:'numeric',label:'Quadro',digits:243,prompt:'Ricollega ingresso e uscita.',validate:value => expandedSolved([...value].map(Number)),successMessage:'Il collegamento è completo.'}, hintTitle:'La danza degli scambi',hint:`Se un binario si sposta,
un altro gli risponde.
Segui la strada nascosta
tra le tre profondità del quadro.
Quando una svolta sembra giusta,
guarda anche chi le sta accanto.`,success,diary:'',diarySections:[{type:'narration',text:intro},{type:'narration',text:success}]}

