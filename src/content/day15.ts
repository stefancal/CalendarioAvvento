import type { DayDefinition } from '../game/types'
import { experiments,frequencyInfo,mosaic,validateFrequencies } from './day15-mechanics'
import type { Frequency } from './day15-mechanics'
const intro = `Per qualche istante continui a guardare il vetro ormai vuoto della macchina delle memorie.

L'immagine della piazza senza Natale ti è rimasta impressa più di quella illuminata. Non riesci a dimenticare l'indifferenza dei suoi abitanti, il modo in cui attraversavano le strade senza avvertire la mancanza di qualcosa che, poco prima, sembrava dare un significato a ogni cosa.

Una luce colorata raggiunge il pavimento accanto a te.

Proviene dal dispositivo che si è acceso al termine delle proiezioni. Ti volti e scopri una struttura d'ottone nella quale sono incastonate piccole tessere di vetro.

Il mosaico ricorda le vetrate delle antiche chiese, quelle che trasformano la luce del mattino in disegni colorati sulle pareti. Qui, però, non c'è il sole a illuminarlo. Il chiarore sembra nascere direttamente all'interno dei vetri.

Sfumature rosse, verdi e dorate attraversano il banco. Per un momento la stanza assume la stessa bellezza delle piazze natalizie che hai appena osservato. Poi alcune tessere perdono intensità e i colori tornano a oscillare.

Accanto al dispositivo trovi il registro delle frequenze e gli appunti di Elia.

Ti colpisce quanto impegno abbia dedicato a custodire qualcosa di apparentemente impossibile da trattenere. Un ricordo non ha il peso di una valigia, non possiede la solidità di un ingranaggio e non può essere rinchiuso in una cassaforte.

Eppure Elia sembra aver trascorso anni cercando di proteggerlo.

Forse perché conosceva meglio di chiunque altro ciò che accade quando i ricordi cominciano a scomparire.

Ripensi alle persone della piazza buia.

Ti chiedi se anche nel tuo mondo esistano tradizioni, luoghi o momenti che qualcuno ha già dimenticato, senza accorgersi della loro assenza.

Il mosaico continua a brillare davanti a te, fragile e irrequieto.

Ti avvicini agli appunti. Questa volta non hai soltanto la sensazione di cercare una risposta. Hai la sensazione che qualcosa abbia bisogno di essere salvato.`
const success = `Le luci smettono di oscillare.

Il mosaico si illumina di un chiarore intenso, ma delicato, che attraversa la stanza e si riflette sulle superfici d'ottone. I vetri sembrano trattenere tutti i colori di una notte di Natale.

Alle tue spalle, anche la macchina delle memorie torna silenziosa.

Per un momento, sulla sua superficie, riaffiora il riflesso della piazza illuminata. L'immagine non trema più. Rimane nitida abbastanza a lungo da permetterti di distinguere le decorazioni dell'albero e le figure che gli camminano accanto.

Sorridi involontariamente.

Da quando hai cominciato il viaggio, hai aperto porte, ricostruito avvenimenti e raccolto tracce. Questa volta, invece, hai la sensazione di aver impedito a qualcosa di scomparire.

Un piccolo vano si apre alla base del mosaico. All'interno trovi una pagina del quaderno di Elia.

«Le frequenze sono finalmente stabili. Rimane soltanto un problema: rendere visibile ciò che il tempo ha cancellato.»

Sotto le parole sono disegnate alcune ampolle collegate da sottili tubi di vetro. Una freccia indica una stanza adiacente.

Ti domandi che cosa Elia abbia cercato di rendere nuovamente visibile.

Un documento? Un volto? Una memoria che nessuna delle sue macchine era riuscita a recuperare?

Lasci il mosaico acceso alle tue spalle.

Qualunque cosa ti aspetti nel laboratorio successivo, adesso sai che ciò che il tempo nasconde non è necessariamente perduto per sempre.`
const entry=(f:Frequency)=>`${frequencyInfo[f].name} (${frequencyInfo[f].shape})`
export const experimentTranscript=`REGISTRO DELLE FREQUENZE\nProve di trasmissione – Dicembre 1976\n\n${experiments.map(([a,b,result],i)=>`${String(i+1).padStart(2,'0')}: ${entry(a)}, ${entry(b)} → ${entry(result)}.`).join('\n')}`
export const mosaicTranscript=`MOSAICO DELLE FREQUENZE\n\n${mosaic.map((row,i)=>`Riga ${i+1}: ${row.map(entry).join(', ')}.`).join('\n')}`
export const notesTranscript=`SULLA NATURA DELLE FREQUENZE\n\nHo commesso un errore nel considerare queste tessere come semplici vetri colorati.\n\nNon è il loro colore a determinare ciò che accade, ma la trasformazione che ciascuna imprime alla luce.\n\nLa frequenza in uscita può attraversare una nuova tessera e diventare una frequenza diversa.\n\nL'avorio lascia ogni cosa immutata, qualunque sia la sua posizione.\n\nAlcune frequenze si cancellano reciprocamente. Altre cancellano sé stesse.\n\nHo scoperto che tre passaggi consecutivi possono essere raggruppati in due modi diversi, senza modificare il risultato, purché non venga alterato il loro ordine.\n\nLe prove registrate sono sufficienti per ricostruire anche le combinazioni che non ho annotato.\n\nPer stabilizzare il mosaico, occorre ridurre ciascuna fila a una sola frequenza.\n\nLa luce attraversa le tessere da sinistra verso destra.\n\nLe sei frequenze finali devono essere inserite dall'alto verso il basso.\n\nNon invertire mai l'ordine delle tessere.\n\nE. Vetro – Dicembre 1976`
export const day15:DayDefinition={day:15,status:'ready',title:'Il mosaico delle frequenze',intro,documents:[
 {id:'mosaic',title:'Mosaico delle frequenze',alt:'Mosaico di sei righe e sei colonne di vetri colorati con simboli.',text:mosaicTranscript,fallbackText:true,preserveLines:true},
 {id:'experiments',title:'Registro delle frequenze',alt:'Diciannove prove di trasmissione con tessere colorate.',text:experimentTranscript,fallbackText:true,preserveLines:true},
 {id:'notes',title:'Sulla natura delle frequenze',alt:'Annotazioni di Elia sulla sequenza delle frequenze.',text:notesTranscript,fallbackText:true,preserveLines:true},
],puzzle:{type:'fields',prompt:'Inserisci le sei frequenze finali.',fields:Array.from({length:6},(_,i)=>({id:`row${i+1}`,label:`Riga ${i+1}`})),validate:values=>validateFrequencies(Array.from({length:6},(_,i)=>values[`row${i+1}`])),errorMessage:'Le frequenze non sono ancora in equilibrio. La luce continua a oscillare.',successMessage:'Le frequenze si stabilizzano.'},hintTitle: `La danza della luce`, hint: `Sei vetri custodiscono un antico splendore,
ma non obbediscono alle leggi del colore.

Talvolta due luci si sanno cancellare,
talvolta una sola le può trasformare.

Ciò che tre tessere insieme sapranno creare,
due alla volta potrai ricavare.

Ma non mutare il loro cammino,
ché l'ordine decide il loro destino.`,success,diary:'',diarySections:[{type:'narration',text:intro},{type:'narration',text:success}]}
