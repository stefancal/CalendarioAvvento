import type { DayDefinition } from '../game/types'
import { experiments,frequencyInfo,mosaic,validateFrequencies } from './day15-mechanics'
import type { Frequency } from './day15-mechanics'
const intro=`La macchina delle memorie emise un ultimo sussulto.

Un fascio di luce attraversò il laboratorio, raggiungendo un antico dispositivo d'ottone composto da tessere di vetro colorato.

Alcune brillavano intensamente, altre sembravano quasi spente.

Accanto al dispositivo, trovasti un registro sperimentale e un foglio ricoperto di annotazioni di Elia.

«Conservare un ricordo non basta. Occorre stabilizzarne la frequenza, altrimenti il tempo finirà per dissolverlo.»

Elia aveva trovato un modo per combinare le frequenze attraverso il vetro. Tuttavia, il dispositivo non sembrava rispettare le normali leggi dei colori.

Per riattivarlo, avresti dovuto comprendere il suo funzionamento.`
const success=`Quando inseristi l'ultima frequenza, il dispositivo iniziò a vibrare.

Le tessere si illuminarono una dopo l'altra, fino a produrre un fascio di luce stabile.

La macchina delle memorie, alle tue spalle, smise improvvisamente di tremare.

Per la prima volta, i ricordi custoditi al suo interno sembravano al sicuro.

Alla base del mosaico si aprì un piccolo vano. Conteneva una pagina del quaderno di Elia.

«Le frequenze sono finalmente stabili. Rimane soltanto un problema: rendere visibile ciò che il tempo ha cancellato.»

Sotto quella frase erano disegnate alcune ampolle, collegate attraverso sottili tubi di vetro.

In fondo alla pagina, una freccia indicava una stanza adiacente.

Il laboratorio alchemico.`
const entry=(f:Frequency)=>`${frequencyInfo[f].name} (${frequencyInfo[f].shape})`
export const experimentTranscript=`REGISTRO DELLE FREQUENZE\nProve di trasmissione – Dicembre 1976\n\n${experiments.map(([a,b,result],i)=>`${String(i+1).padStart(2,'0')}: ${entry(a)}, ${entry(b)} → ${entry(result)}.`).join('\n')}`
export const mosaicTranscript=`MOSAICO DELLE FREQUENZE\n\n${mosaic.map((row,i)=>`Riga ${i+1}: ${row.map(entry).join(', ')}.`).join('\n')}`
export const notesTranscript=`SULLA NATURA DELLE FREQUENZE\n\nHo commesso un errore nel considerare queste tessere come semplici vetri colorati.\n\nNon è il loro colore a determinare ciò che accade, ma la trasformazione che ciascuna imprime alla luce.\n\nLa frequenza in uscita può attraversare una nuova tessera e diventare una frequenza diversa.\n\nL'avorio lascia ogni cosa immutata, qualunque sia la sua posizione.\n\nAlcune frequenze si cancellano reciprocamente. Altre cancellano sé stesse.\n\nHo scoperto che tre passaggi consecutivi possono essere raggruppati in due modi diversi, senza modificare il risultato, purché non venga alterato il loro ordine.\n\nLe prove registrate sono sufficienti per ricostruire anche le combinazioni che non ho annotato.\n\nPer stabilizzare il mosaico, occorre ridurre ciascuna fila a una sola frequenza.\n\nLa luce attraversa le tessere da sinistra verso destra.\n\nLe sei frequenze finali devono essere inserite dall'alto verso il basso.\n\nNon invertire mai l'ordine delle tessere.\n\nE. Vetro – Dicembre 1976`
export const day15:DayDefinition={day:15,status:'ready',title:'Il mosaico delle frequenze',intro,documents:[
 {id:'mosaic',title:'Mosaico delle frequenze',alt:'Mosaico di sei righe e sei colonne di vetri colorati con simboli.',text:mosaicTranscript,fallbackText:true,preserveLines:true},
 {id:'experiments',title:'Registro delle frequenze',alt:'Diciannove prove di trasmissione con tessere colorate.',text:experimentTranscript,fallbackText:true,preserveLines:true},
 {id:'notes',title:'Sulla natura delle frequenze',alt:'Annotazioni di Elia sulla sequenza delle frequenze.',text:notesTranscript,fallbackText:true,preserveLines:true},
],puzzle:{type:'fields',prompt:'Inserisci le sei frequenze finali.',fields:Array.from({length:6},(_,i)=>({id:`row${i+1}`,label:`Riga ${i+1}`})),validate:values=>validateFrequencies(Array.from({length:6},(_,i)=>values[`row${i+1}`])),errorMessage:'Le frequenze non sono ancora in equilibrio. La luce continua a oscillare.',successMessage:'Le frequenze si stabilizzano.'},hintTitle:'Il cammino della luce',hint:`Se tre frequenze vuoi combinare,
due alla volta puoi raggruppare.
Ma bada bene al loro cammino:
invertirle può cambiarne il destino.`,success,diary:'',diarySections:[{type:'narration',text:intro},{type:'narration',text:success},{type:'narration',text:'Elia aveva scoperto come stabilizzare le frequenze dei ricordi attraverso particolari tessere di vetro. La macchina funziona nuovamente, ma alcuni ricordi rimangono invisibili. Il prossimo passo conduce al laboratorio alchemico.'}]}
