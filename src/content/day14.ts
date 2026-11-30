import type { DayDefinition } from '../game/types'
import data from './day14-data.json'
import { validMemoryAnswer } from './day14-mechanics'
const intro = `Una luce intermittente filtra attraverso la porta della stanza adiacente all'osservatorio.

Non assomiglia al chiarore delle lampade ferroviarie. Cambia lentamente colore, passando dall'oro all'azzurro, come il riflesso di qualcosa che si muove nell'acqua.

Quando entri, scopri una macchina costruita con una cura quasi artigianale. Il suo corpo d'ottone sostiene lenti, piccoli quadranti, tubi di vetro e superfici sulle quali la luce sembra raccogliersi senza riuscire a disperdersi.

Ti avvicini.

Per un istante, dietro uno dei vetri, credi di distinguere una figura. Non riesci a riconoscerla: l'immagine si dissolve prima che tu possa metterla a fuoco.

Poi compare un bagliore caldo, simile alla luce di una finestra osservata da lontano durante una sera d'inverno.

Anche quello svanisce.

Hai l'impressione che la macchina custodisca qualcosa di vivo, o almeno qualcosa che un tempo lo è stato. Le immagini non sembrano semplici fotografie: possiedono la fragilità dei ricordi che riaffiorano improvvisamente, quando un profumo o una melodia riportano alla mente un momento dimenticato.

Sul banco trovi i registri sperimentali di Elia. Le pagine alternano parole sconosciute a trascrizioni italiane, come se il macchinista avesse trascorso molto tempo imparando a comunicare con la propria invenzione.

Ripensi al Controllore.

La sua convocazione ti ha condotta alla Linea 24, ma nessuna delle informazioni ricevute all'inizio sembrava suggerire l'esistenza di un luogo simile.

Possibile che conoscesse tutto questo? E, soprattutto, perché averti lasciata arrivare fin qui senza raccontarti che cosa Elia stesse realmente studiando?

La macchina emette un lieve ronzio. La luce raccolta nei vetri torna a pulsare.

Ti siedi davanti ai registri, con la sensazione che fra quelle parole sia rimasto imprigionato qualcosa di molto più prezioso di un segreto ferroviario.`
const success = `La luce si raccoglie al centro del vetro.

All'inizio distingui soltanto forme confuse. Poi i contorni diventano nitidi e davanti a te appare una piazza illuminata per Natale.

Riconosci il profilo dei tetti che avevi intravisto oltre la stazione. Deve essere Valbruna, molti anni prima che il silenzio si impadronisse delle sue strade.

Le vetrine brillano. Un grande albero occupa il centro della piazza e le persone si fermano ai suoi piedi, scambiandosi saluti e sorrisi. Un bambino trascina un adulto verso le decorazioni, indicando qualcosa fra i rami. Dalle finestre illuminate sembra arrivare il calore delle case.

Fra quelle figure riconosci Elia.

Non indossa l'espressione severa che ti aspetteresti da un uomo impegnato a custodire tanti segreti. Osserva la piazza con una quieta felicità, come se nulla al mondo potesse essere più importante di quel momento.

Poi l'immagine cambia.

È ancora la stessa piazza. Le stesse case, le stesse strade, le stesse montagne sullo sfondo.

Ma l'albero non c'è.

Le persone attraversano la piazza senza fermarsi. Nessuno solleva lo sguardo verso le finestre, nessuno sembra aspettare una festa. La cosa più inquietante è che nessuno appare triste.

Sembrano semplicemente non ricordare che manchi qualcosa.

Sul vetro compare un'annotazione di Elia.

«Non è il calendario a tenere vivo il Natale. Sono i ricordi che lo legano al nostro mondo.»

La seconda immagine si dissolve lentamente.

Resti immobile, comprendendo per la prima volta quanto potrebbe essere grande ciò che la Linea 24 ha portato via con sé.

Accanto alla macchina si accende un mosaico di vetri colorati. Le sue luci tremano, come se anche quei ricordi rischiassero di svanire.`
export const registerTranscript=`REGISTRO DELLE MEMORIE\nTrascrizioni sperimentali — Serie I\n\n${data.examples.slice(0,6).map(([original,italian])=>`${original}\n${italian}`).join('\n\n')}`
export const testsTranscript=`PROVE DI VARIAZIONE\nQuaderno di laboratorio — Serie II\n\n${data.examples.slice(6,12).map(([original,italian])=>`${original}\n${italian}`).join('\n\n')}`
export const commandTranscript=`ULTIMA ISTRUZIONE\nFoglio lasciato accanto alla macchina\n\nPrima memoria:\nIl custode non libererà il ricordo perduto.\n\nSeconda memoria:\nElia custodiva la luce perduta.\n\nProcedura: componi le due frasi nella lingua delle memorie.\nOrdine: prima la prima memoria, poi la seconda.`
export const day14:DayDefinition={day:14,status:'ready',title:'La macchina delle memorie',intro,documents:[
 {id:'register',title:'Registro delle memorie',alt:'Sei trascrizioni sperimentali e le loro traduzioni.',text:registerTranscript,fallbackText:true,preserveLines:true,transcriptScreenReaderOnly:true},
 {id:'tests',title:'Prove di variazione',alt:'Altre sei trascrizioni e le loro traduzioni.',text:testsTranscript,fallbackText:true,preserveLines:true,transcriptScreenReaderOnly:true},
 {id:'command',title:'Ultima istruzione',alt:'Le due memorie da formulare nella lingua della macchina.',text:commandTranscript,fallbackText:true,preserveLines:true,transcriptScreenReaderOnly:true},
],puzzle:{type:'fields',prompt:'Componi le due istruzioni.',fields:[{id:'first',label:'Prima memoria'},{id:'second',label:'Seconda memoria'}],validate:validMemoryAnswer,errorMessage:'La macchina resta in silenzio. Rivedi entrambe le istruzioni e riprova.',successMessage:'La macchina si accende e richiama le memorie.'},hintTitle: `La lingua dei ricordi`, hint: `Una lingua dimenticata dal mondo,
custodisce un pensiero nel suo fondo.

Confronta due voci che sembrano uguali,
e cerca fra loro i segni speciali.

Se una parola trasforma il passato,
un'altra può negare ciò che è stato.

Non conta soltanto ciò che vuoi dire,
ma il posto che ogni parola deve seguire.`,success,diary:'',diarySections:[{type:'narration',text:intro},{type:'narration',text:success}]}
