import type { DayDefinition } from '../game/types'
import { validLab } from './day16-mechanics'
const intro = `Un profumo di erbe essiccate ti accoglie prima ancora che tu riesca a osservare la stanza.

È una fragranza delicata, nella quale riconosci qualcosa di simile agli aghi di abete, alla resina e alle spezie che accompagnano le giornate d'inverno.

Il laboratorio alchemico occupa uno spazio raccolto, diverso dalle grandi stanze ferroviarie attraversate finora. Le pareti sono rivestite di legno scuro, gli scaffali sostengono bottiglie di forme differenti e un distillatore di rame occupa buona parte del banco.

Oltre una finestra, la neve riposa sui rami degli alberi. La luce calda della stanza trasforma ogni ampolla in una piccola lanterna.

Ti soffermi davanti a un quaderno aperto. Fra le pagine riconosci illustrazioni di piante, strumenti e sostanze dai nomi insoliti. Alcuni fogli portano i segni di gocce cadute durante gli esperimenti, altri sono consumati lungo i bordi dalle continue consultazioni.

Hai l'impressione che Elia abbia trascorso qui molte delle sue notti.

È difficile conciliare l'immagine del macchinista con quella dell'uomo che ha studiato le stelle, costruito una macchina capace di custodire memorie e cercato risposte fra sostanze tanto singolari.

Eppure, ogni luogo visitato sembra raccontare un frammento della stessa ricerca.

Al centro del tavolo riposa un foglio apparentemente bianco. Accanto, una breve annotazione richiama la tua attenzione.

«Il tempo non distrugge ogni cosa. Talvolta si limita a renderla invisibile.»

Sfiori la carta. Non distingui alcun segno, nemmeno inclinando il foglio verso la lampada.

Ti torna in mente il volto cancellato da entrambe le fotografie, insieme alle parole scomparse dai documenti ferroviari.

Non sai ancora se anche quelle assenze possano essere recuperate. Ma per la prima volta la possibilità ti sembra meno assurda.

Osservi le sei ampolle disposte sul banco e gli appunti dedicati a una sostanza chiamata Rivelatore temporale.

Se Elia ha affidato un messaggio a quel foglio, deve aver avuto un buon motivo per nasconderlo persino alla luce.`
const success = `La goccia argentata cade sulla carta.

Per qualche istante rimane sulla superficie, riflettendo il chiarore della lampada. Poi si allarga lentamente, seguendo le fibre del foglio.

Una linea d'inchiostro compare dal nulla.

Ne segue un'altra. Le parole emergono come impronte lasciate sulla neve, una dopo l'altra, fino a ricomporre la grafia che hai imparato a riconoscere durante il viaggio.

«Se qualcuno dovesse ritrovare questi appunti, sappia che non tutto ciò che ho fatto è stato deciso nel laboratorio.

Le ragioni delle mie scelte sono rimaste nel luogo in cui tutto ebbe inizio.

La mia casa.»

Sotto il messaggio affiora un piccolo disegno. Una casa circondata da abeti, una finestra illuminata e un sentiero che conduce verso la ferrovia.

Rimani a osservare quella semplice illustrazione.

Hai cercato Elia nei registri della stazione, nelle fotografie, negli ordini di servizio e nelle sue straordinarie invenzioni. Ogni scoperta ti ha avvicinata alle sue azioni, ma nessuna ti ha spiegato davvero chi fosse.

Forse hai cercato troppo a lungo le ragioni di un uomo soltanto nel suo lavoro.

Ti avvicini alla finestra del laboratorio. Fra gli alberi, oltre la neve, immagini il sentiero raffigurato sul foglio.

Il Controllore ti ha invitata a ripercorrere la strada interrotta da un macchinista scomparso.

Ma ciò che stai per conoscere potrebbe essere la storia di una persona che aveva qualcosa, o qualcuno, da proteggere.`
export const ingredientsTranscript=`CATALOGO DELLE SOSTANZE\nDotazione del laboratorio – Dicembre 1976\n\nEssenza lunare – 2 dosi. Azzurro, simbolo della mezzaluna. Conserva la luce più debole.\n\nPolvere solare – 2 dosi. Oro, simbolo del sole. Amplifica le frequenze luminose.\n\nLinfa d'inverno – 2 dosi. Verde, simbolo della foglia. Conserva le tracce dei ricordi.\n\nEstratto d'ombra – 2 dosi. Viola, simbolo del rombo. Trattiene ciò che non è visibile.\n\nCristallo neutro – 1 dose. Avorio, simbolo dell'esagono. Stabilizza le sostanze instabili.\n\nLacrima del tempo – 1 dose. Rosso, simbolo della clessidra. Permette di raggiungere ciò che il tempo ha nascosto.`
export const reactionObservations=[`Due dosi di Essenza dell'alba, sottoposte a distillazione, producono una dose di Luce purificata.`,`Una dose di Linfa d'inverno e una di Estratto d'ombra, raffreddate insieme, producono una dose di Linfa eterea.`,`Una dose di Fluido delle ore e una di Lacrima del tempo, distillate insieme, producono una dose di Rivelatore temporale.`,`Una dose di Essenza dell'alba e una di Linfa eterea, miscelate senza trattamento, producono un Residuo inerte.`,`Due dosi di Linfa eterea e una di Cristallo neutro, riscaldate insieme, producono una dose di Memoria cristallina.`,`Una dose di Essenza lunare e una di Polvere solare, riscaldate insieme, producono una dose di Essenza dell'alba.`,`Una dose di Essenza lunare e una di Estratto d'ombra, riscaldate insieme, producono un Residuo inerte.`,`Una dose di Luce purificata e una di Memoria cristallina, raffreddate insieme, producono una dose di Fluido delle ore.`,`Una dose di Polvere solare e una di Linfa d'inverno, raffreddate insieme, producono un Residuo inerte.`]
export const reactionsTranscript=`REGISTRO DELLE TRASFORMAZIONI\nEsperimenti di E. Vetro\n\n${reactionObservations.map((line,i)=>`${String(i+1).padStart(2,'0')}\n${line}`).join('\n\n')}`
export const notesTranscript=`CIÒ CHE IL TEMPO NASCONDE\n\nIl foglio sul banco non è bianco.\n\nLe parole che vi avevo scritto sono ancora presenti, ma nessuna luce ordinaria riesce a raggiungerle.\n\nSoltanto il Rivelatore temporale può restituirle ai nostri occhi.\n\nLe scorte sono sufficienti, ma non ne rimarrà alcuna se il procedimento sarà eseguito correttamente.\n\nConserva i prodotti intermedi. Alcune trasformazioni richiedono più di una dose della stessa sostanza.\n\nNon confondere il riscaldamento con il raffreddamento, né la semplice miscelazione con la distillazione.\n\nIl residuo inerte non può essere recuperato.\n\nPrima di iniziare, ricostruisci mentalmente il cammino che conduce al Rivelatore.\n\nQuando sarà pronto, versane una dose sul foglio.\n\nE. Vetro – Dicembre 1976`
export const day16:DayDefinition={day:16,status:'ready',title:"L’alchimista del tempo",intro,documents:[
 {id:'ingredients',title:'Catalogo delle sostanze',alt:'Catalogo delle sostanze e delle dosi disponibili.',text:ingredientsTranscript,fallbackText:true,preserveLines:true},
 {id:'reactions',title:'Registro delle trasformazioni',alt:'Nove osservazioni sulle trasformazioni delle sostanze.',text:reactionsTranscript,fallbackText:true,preserveLines:true},
 {id:'notes',title:'Ciò che il tempo nasconde',alt:'Appunti di Elia sul foglio e sul procedimento.',text:notesTranscript,fallbackText:true,preserveLines:true},
],puzzle:{type:'fields',prompt:'Prepara il Rivelatore e applicalo al foglio.',fields:[{id:'proof',label:'Laboratorio'}],validate:value=>{try{const p:unknown=JSON.parse(value.proof);return validLab(p)&&p.applied}catch{return false}},successMessage:'Le parole nascoste affiorano sul foglio.'},hintTitle: `La ricetta del tempo perduto`, hint: `Fra vetri, ampolle e polveri argentate,
riposano parole dal tempo celate.

Se l'ultima essenza desideri trovare,
è dalla sua nascita che devi guardare.

Ogni composto ha le proprie radici,
che ad altre sostanze lo rendono vicino.

Prima di accendere il fuoco o il calore,
disegna il cammino del tuo Rivelatore.`,success,diary:'',diarySections:[{type:'narration',text:intro},{type:'narration',text:success}]}
