import type { DayDefinition } from '../game/types'
import { validLights } from './day18-mechanics'
const intro = `Fra le pagine del diario, Elia racconta di un Natale lontano, trascorso molti anni prima che la Linea 24 diventasse il centro della sua vita.

Ricorda le passeggiate nella neve, le finestre illuminate del paese e una vecchia abitudine degli abitanti di Valbruna. Nelle sere più fredde lasciavano accesa una lanterna davanti alla porta, affinché chiunque fosse ancora in viaggio potesse riconoscere la strada verso casa.

«Nessuno dovrebbe perdersi proprio nella notte in cui tutti desiderano ritrovarsi.»

La frase è sottolineata con un tratto leggero.

Poco più avanti, Elia accenna a una mappa conservata nella mansarda. Non ne descrive il contenuto, ma sembra attribuirle un'importanza particolare. Scrive di averla consultata durante le ultime settimane di servizio, quando le normali carte della ferrovia avevano cominciato a mostrarsi insufficienti.

Lasci il diario accanto al camino e raggiungi una stretta scala di legno.

La mansarda è piena di piccoli frammenti di vita. Un cavallo a dondolo riposa accanto a vecchie casse, mentre alcune decorazioni natalizie attendono di essere riportate al piano inferiore. Vicino alla finestra, una sfera di vetro racchiude una minuscola casa circondata dalla neve.

Ti avvicini al grande tavolo posto sotto le travi.

Una mappa incisa occupa quasi tutta la superficie. La cornice d'ottone riflette la luce delle lanterne e, osservandola da vicino, riconosci paesaggi familiari: montagne, boschi e tratti di ferrovia che si perdono fra le incisioni.

Eppure qualcosa la distingue dalle carte incontrate durante il viaggio. Non sembra essere stata costruita soltanto per indicare delle destinazioni.

Alcuni percorsi si interrompono in punti in cui non compare alcuna stazione. Altri sembrano attraversare territori che non riesci a riconoscere.

Accanto al tavolo trovi alcune piccole lanterne e un foglio di annotazioni.

Ripensi alle parole del diario.

Forse Elia non aveva mai smesso di cercare un modo per illuminare la strada di chi doveva tornare.`
const success = `Le lanterne cominciano a brillare.

La loro luce si raccoglie sulla superficie della mappa e scorre lungo le incisioni, seguendo linee sottili che fino a quel momento erano rimaste indistinguibili dal resto del paesaggio.

Fra i rilievi e i boschi compare una ferrovia. Per un tratto segue i percorsi ordinari, poi si allontana da essi, attraversando una regione che sulla carta sembra non appartenere a nessun luogo.

Ti tornano in mente gli orari del biglietto 046.

Quel viaggio non avrebbe potuto concludersi nel tempo indicato, se il treno avesse percorso le tratte conosciute. Ma ora, davanti alla mappa di Elia, comprendi che forse non aveva seguito quelle tratte.

La firma sul biglietto apparteneva a un uomo che conosceva un'altra strada.

Fra le annotazioni della mappa leggi poche parole:

«Le distanze non sono sempre ciò che separa due luoghi.»

La ricevuta di instradamento assume improvvisamente un significato diverso. La deviazione della notte del 24 dicembre non aveva necessariamente condotto il treno verso un'altra città.

Potrebbe averlo condotto altrove.

Ripensi agli orologi immobili, alla neve che sembra non smettere mai di cadere e alle finestre illuminate di questa casa.

Dalla stanza al piano inferiore proviene un rumore familiare: quello di un tasto che batte sulla carta.

Poi un altro.

Ti affacci sulla scala. Il camino continua ad ardere e, oltre il corridoio, distingui la porta socchiusa di un piccolo studio.

Qualcuno ha ancora qualcosa da raccontarti.`
const manual = `LA MAPPA DELLE OMBRE
Annotazioni di E. Vetro

«Una luce per ogni cassa.

Ogni cassa deve avere la propria lanterna, posta immediatamente accanto a uno dei suoi quattro lati.

Nessuna lanterna può appartenere a due casse.

Le luci devono rimanere separate: due lanterne non possono toccarsi, nemmeno attraverso gli angoli.

Le caselle segnate dalla croce non possono ospitare alcuna luce.

Le cifre lungo i margini indicano quante lanterne devono illuminare ciascuna riga e ciascuna colonna.

Quando ogni luce avrà trovato il proprio posto, la mappa mostrerà ciò che custodisce.

Non occorre illuminare ogni angolo.

Occorre illuminare quelli giusti.»

E. Vetro — Dicembre 1976`
const hint = `Fra casse di legno e sentieri oscuri,
cerca per ogni luce i passi sicuri.

Non sempre una fiamma può stare vicina,
nemmeno di sbieco alla sua vicina.

Ai margini trovi ciò che manca ancora,
una fila silenziosa talvolta ti esplora.

Prima rischiara ciò che non può mutare,
e lascia che il resto si faccia trovare.`
export const day18: Extract<DayDefinition, {status:'ready'}> = {
 day:18, status:'ready', title:'La mappa delle ombre', intro,
 documents:[{id:'manual',title:'La mappa delle ombre',alt:'Annotazioni di E. Vetro sulla mappa delle ombre.',text:manual,fallbackText:true,preserveLines:true}],
 puzzle:{type:'fields',prompt:'Disponi le lanterne sulla mappa.',fields:[{id:'lights',label:'Lanterne'}],validate: value => {try{return validLights(JSON.parse(value.lights))}catch{return false}},successMessage:'Le ombre si dissolvono.'},
 hintTitle:'La filastrocca delle lanterne', hint, success, diary:'', diarySections:[{type:'narration',text:intro},{type:'narration',text:success}]
}
