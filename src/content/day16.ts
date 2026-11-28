import type { DayDefinition } from '../game/types'
import { validLab } from './day16-mechanics'
const intro=`Seguendo le indicazioni lasciate da Elia, raggiungesti una stanza adiacente al laboratorio.

L'aria profumava di legno, erbe essiccate e metallo.

Sul banco erano allineate sei ampolle. Accanto a esse, un distillatore d'ottone sembrava attendere da decenni di essere riacceso.

Al centro del tavolo trovasti un foglio apparentemente bianco.

Elia aveva lasciato un'annotazione:

«Il tempo non distrugge ogni cosa. Talvolta si limita a renderla invisibile.»

Per leggere quel documento avresti dovuto ricostruire una sostanza che Elia chiamava Rivelatore temporale.`
const success=`Una goccia argentata cadde sul foglio.

Per qualche istante non accadde nulla.

Poi, lentamente, alcune parole iniziarono a emergere.

«Se qualcuno dovesse ritrovare questi appunti, sappia che non tutto ciò che ho fatto è stato deciso nel laboratorio.

Le ragioni delle mie scelte sono rimaste nel luogo in cui tutto ebbe inizio.

La mia casa.»

Sotto il messaggio apparve un piccolo disegno: una casa circondata da abeti, con una finestra illuminata e un sentiero che conduceva verso la ferrovia.

Avevi seguito le tracce di Elia attraverso stazioni, archivi e macchinari.

Ora era arrivato il momento di conoscere l'uomo che si nascondeva dietro quelle invenzioni.`
export const ingredientsTranscript=`CATALOGO DELLE SOSTANZE\nDotazione del laboratorio – Dicembre 1976\n\nEssenza lunare – 2 dosi. Azzurro, simbolo della mezzaluna. Conserva la luce più debole.\n\nPolvere solare – 2 dosi. Oro, simbolo del sole. Amplifica le frequenze luminose.\n\nLinfa d'inverno – 2 dosi. Verde, simbolo della foglia. Conserva le tracce dei ricordi.\n\nEstratto d'ombra – 2 dosi. Viola, simbolo del rombo. Trattiene ciò che non è visibile.\n\nCristallo neutro – 1 dose. Avorio, simbolo dell'esagono. Stabilizza le sostanze instabili.\n\nLacrima del tempo – 1 dose. Rosso, simbolo della clessidra. Permette di raggiungere ciò che il tempo ha nascosto.`
export const reactionObservations=[`Due dosi di Essenza dell'alba, sottoposte a distillazione, producono una dose di Luce purificata.`,`Una dose di Linfa d'inverno e una di Estratto d'ombra, raffreddate insieme, producono una dose di Linfa eterea.`,`Una dose di Fluido delle ore e una di Lacrima del tempo, distillate insieme, producono una dose di Rivelatore temporale.`,`Una dose di Essenza dell'alba e una di Linfa eterea, miscelate senza trattamento, producono un Residuo inerte.`,`Due dosi di Linfa eterea e una di Cristallo neutro, riscaldate insieme, producono una dose di Memoria cristallina.`,`Una dose di Essenza lunare e una di Polvere solare, riscaldate insieme, producono una dose di Essenza dell'alba.`,`Una dose di Essenza lunare e una di Estratto d'ombra, riscaldate insieme, producono un Residuo inerte.`,`Una dose di Luce purificata e una di Memoria cristallina, raffreddate insieme, producono una dose di Fluido delle ore.`,`Una dose di Polvere solare e una di Linfa d'inverno, raffreddate insieme, producono un Residuo inerte.`]
export const reactionsTranscript=`REGISTRO DELLE TRASFORMAZIONI\nEsperimenti di E. Vetro\n\n${reactionObservations.map((line,i)=>`${String(i+1).padStart(2,'0')}\n${line}`).join('\n\n')}`
export const notesTranscript=`CIÒ CHE IL TEMPO NASCONDE\n\nIl foglio sul banco non è bianco.\n\nLe parole che vi avevo scritto sono ancora presenti, ma nessuna luce ordinaria riesce a raggiungerle.\n\nSoltanto il Rivelatore temporale può restituirle ai nostri occhi.\n\nLe scorte sono sufficienti, ma non ne rimarrà alcuna se il procedimento sarà eseguito correttamente.\n\nConserva i prodotti intermedi. Alcune trasformazioni richiedono più di una dose della stessa sostanza.\n\nNon confondere il riscaldamento con il raffreddamento, né la semplice miscelazione con la distillazione.\n\nIl residuo inerte non può essere recuperato.\n\nPrima di iniziare, ricostruisci mentalmente il cammino che conduce al Rivelatore.\n\nQuando sarà pronto, versane una dose sul foglio.\n\nE. Vetro – Dicembre 1976`
export const day16:DayDefinition={day:16,status:'ready',title:"L’alchimista del tempo",intro,documents:[
 {id:'ingredients',title:'Catalogo delle sostanze',alt:'Catalogo delle sostanze e delle dosi disponibili.',text:ingredientsTranscript,fallbackText:true,preserveLines:true},
 {id:'reactions',title:'Registro delle trasformazioni',alt:'Nove osservazioni sulle trasformazioni delle sostanze.',text:reactionsTranscript,fallbackText:true,preserveLines:true},
 {id:'notes',title:'Ciò che il tempo nasconde',alt:'Appunti di Elia sul foglio e sul procedimento.',text:notesTranscript,fallbackText:true,preserveLines:true},
],puzzle:{type:'fields',prompt:'Prepara il Rivelatore e applicalo al foglio.',fields:[{id:'proof',label:'Laboratorio'}],validate:value=>{try{const p:unknown=JSON.parse(value.proof);return validLab(p)&&p.applied}catch{return false}},successMessage:'Le parole nascoste affiorano sul foglio.'},hintTitle:'A ritroso',hint:`Se l'ultima ampolla vuoi ottenere,
dal suo principio non devi partire.
Cerca ciò che le serve per nascere,
e torna indietro fino alle polveri.`,success,diary:'',diarySections:[{type:'narration',text:intro},{type:'narration',text:success},{type:'narration',text:'Il Rivelatore temporale ha reso leggibile un messaggio nascosto da Elia. Per comprendere le ragioni delle sue scelte, dovrò raggiungere la sua casa.'}]}
