import type { DayDefinition } from '../game/types'
import data from './day14-data.json'
import { validMemoryAnswer } from './day14-mechanics'
const intro = `La coordinata temporale 4789, ricostruita sotto la cupola, ha aperto il cassetto degli esperimenti. Segui il riferimento nel quaderno fino alla stanza adiacente. Una macchina di ottone conserva immagini intermittenti, come ricordi impressi nella luce. Elia ha registrato dodici prove, ciascuna con la trascrizione nella lingua della macchina e la traduzione italiana. Due memorie attendono di essere richiamate: devi formulare le istruzioni nella lingua sconosciuta.`
const success = `La macchina proietta due ricordi. Nel primo Elia osserva una piazza illuminata a Natale; nel secondo, la stessa piazza è buia e nessuno sembra ricordare la festa. Una sua annotazione compare sul vetro: «Non è il calendario a tenere vivo il Natale. Sono i ricordi che lo legano al nostro mondo.» Accanto alla macchina si accende un mosaico di vetri colorati, il dispositivo che modulava le frequenze delle memorie.`
export const registerTranscript=`REGISTRO DELLE MEMORIE\nTrascrizioni sperimentali — Serie I\n\n${data.examples.slice(0,6).map(([original,italian])=>`${original}\n${italian}`).join('\n\n')}`
export const testsTranscript=`PROVE DI VARIAZIONE\nQuaderno di laboratorio — Serie II\n\n${data.examples.slice(6,12).map(([original,italian])=>`${original}\n${italian}`).join('\n\n')}`
export const commandTranscript=`ULTIMA ISTRUZIONE\nFoglio lasciato accanto alla macchina\n\nPrima memoria:\nIl custode non libererà il ricordo perduto.\n\nSeconda memoria:\nElia custodiva la luce perduta.\n\nProcedura: componi le due frasi nella lingua delle memorie.\nOrdine: prima la prima memoria, poi la seconda.`
export const day14:DayDefinition={day:14,status:'ready',title:'La macchina delle memorie',intro,documents:[
 {id:'register',title:'Registro delle memorie',alt:'Sei trascrizioni sperimentali e le loro traduzioni.',text:registerTranscript,fallbackText:true,preserveLines:true,transcriptScreenReaderOnly:true},
 {id:'tests',title:'Prove di variazione',alt:'Altre sei trascrizioni e le loro traduzioni.',text:testsTranscript,fallbackText:true,preserveLines:true,transcriptScreenReaderOnly:true},
 {id:'command',title:'Ultima istruzione',alt:'Le due memorie da formulare nella lingua della macchina.',text:commandTranscript,fallbackText:true,preserveLines:true,transcriptScreenReaderOnly:true},
],puzzle:{type:'fields',prompt:'Componi le due istruzioni.',fields:[{id:'first',label:'Prima memoria'},{id:'second',label:'Seconda memoria'}],validate:validMemoryAnswer,errorMessage:'La macchina resta in silenzio. Rivedi entrambe le istruzioni e riprova.',successMessage:'La macchina si accende e richiama le memorie.'},hintTitle:'Le parole della macchina',hint:`Se cambia una parola, confronta la memoria,
un piccolo dettaglio riscrive tutta la storia.
Il tempo apre il cammino, il verbo lo conclude,
fra loro ogni segno il suo segreto racchiude.`,success,diary:'',diarySections:[{type:'narration',text:intro},{type:'narration',text:success}]}
