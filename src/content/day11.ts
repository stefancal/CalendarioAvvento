import type { DayDefinition } from '../game/types'
import { checkAnswer, validSession } from './day11-mechanics'
const intro = `Il deposito bagagli è nascosto in una parte della stazione che sembra non essere mai stata raggiunta dalla luce del mattino.

Sopra l'ingresso, una vecchia insegna dipinta ha perso quasi tutto il suo colore. La porta si apre con un gemito e una folata d'aria muove le sottili etichette di carta appese alle valigie.

Dentro, il tempo ha lasciato ogni cosa al proprio posto.

Dieci bagagli di cuoio riposano sugli scaffali. Alcuni mostrano graffi profondi, altri conservano ancora la lucentezza delle fibbie d'ottone. Le maniglie portano i segni di viaggi lontani, di mani che le hanno strette nelle mattine fredde, di attese sulle banchine e corse per raggiungere l'ultimo treno.

Ti sorprendi a immaginare le persone a cui avrebbero potuto appartenere.

Qualcuno diretto verso la propria famiglia, con i regali nascosti sotto i vestiti. Qualcun altro in viaggio per riabbracciare una persona cara dopo mesi di lontananza. Forse un bambino impaziente di vedere per la prima volta la neve attraverso il finestrino.

In un angolo, una piccola decorazione natalizia pende da uno scaffale. Il suo nastro rosso è ormai sbiadito, ma il riflesso dorato della stella conserva una bellezza inattesa.

Al centro del deposito trovi una bilancia a due piatti. È solida, elegante, costruita per il lavoro quotidiano di una ferrovia che un tempo doveva essere affollata. Accanto riposa il regolamento di verifica dei bagagli.

La stanza non contiene nulla di straordinario. Eppure sai, grazie al foglio ritrovato nella cassaforte, che Elia ha voluto lasciare proprio qui qualcosa di particolare.

Non riesci a immaginarlo mentre prepara la propria partenza. Ogni sua azione sembra piuttosto appartenere a un uomo impegnato a organizzare ciò che sarebbe accaduto dopo la sua assenza.

Osservi le valigie.

Fra tutti quei possibili viaggi, ce n'è uno che forse non è mai stato destinato a cominciare.`
const success = `La serratura della valigia cede con un lieve scatto.

Sollevi il coperchio e un odore di cuoio antico si diffonde nell'aria. Ti aspetti di trovare abiti, fotografie, forse qualche oggetto personale appartenuto a Elia.

L'interno, invece, è quasi vuoto.

Una cartellina riposa sul fondo, protetta dalle pareti del bagaglio. La apri e ne estrai una ricevuta dell'ufficio postale della stazione, datata 24 dicembre 1976.

Sul retro riconosci ormai senza esitazione la grafia di Elia Vetro.

«Le lettere non sono mai partite. Cercatele dove vengono custodite quelle rimaste senza consegna.»

Rimani a osservare quelle parole.

Ci sono lettere che non vengono spedite perché manca il coraggio di consegnarle. Altre perché, quando finalmente troviamo le parole giuste, è ormai troppo tardi.

Quelle di Elia sembrano appartenere a una categoria diversa. È come se fossero state scritte per qualcuno che, nel momento in cui lui le affidava alla stazione, non era ancora arrivato.

Richiudi la valigia con delicatezza.

L'ufficio postale è la destinazione indicata dalla ricevuta, ma ciò che ti spinge a cercarlo non è soltanto il desiderio di proseguire.

Vuoi sapere che cosa un uomo, alla vigilia della propria scomparsa, abbia ritenuto abbastanza importante da affidare a delle lettere destinate a non partire.`
const manual = `Dieci valigie, nove dello stesso peso. Una sola ha peso diverso: potrebbe essere più pesante oppure più leggera. Disponi lo stesso numero di valigie su ciascun piatto. La bilancia indica soltanto quale piatto pesa di più, oppure l'equilibrio. Hai al massimo tre pesate. Identifica la valigia e il tipo di differenza. La risposta deve essere dimostrabile dalle pesate. Per ricominciare, azzera l'intera procedura.`
export const day11:DayDefinition={day:11,status:'ready',title:'Il carico fantasma',intro,documents:[{id:'manual',title:'Regolamento di verifica',text:manual,fallbackText:true}],puzzle:{type:'fields',prompt:'Identifica la valigia speciale.',fields:[{id:'id',label:'Valigia'},{id:'delta',label:'Differenza'},{id:'proof',label:'Registro'}],validate:value=>{try{const session:unknown=JSON.parse(value.proof);const delta=Number(value.delta);return validSession(session)&&(delta===1||delta===-1)&&checkAnswer(session,{id:value.id,delta})}catch{return false}},successMessage:'La valigia speciale si apre.'},hintTitle: `Il segreto dei due piatti`, hint: `Fra dieci valigie dal lungo cammino,
una custodisce un diverso destino.

Non sai se la neve l'abbia alleggerita,
o se un segreto l'abbia appesantita.

Non tutte sul piatto dovranno salire,
anche chi resta può farti capire.

Ogni equilibrio, ogni lieve pendenza,
restringe il mistero con la sua sentenza.`,success,diary:'',diarySections:[{type:'narration',text:intro},{type:'narration',text:success}]}
