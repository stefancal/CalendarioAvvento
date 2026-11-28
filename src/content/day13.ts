import type { DayDefinition } from '../game/types'
import data from './day13-data.json'
const intro = `La scala della cupola sale a spirale, seguendo la parete di una torre che non ricordi di aver mai visto dall'esterno della stazione.

Fra i gradini filtra una luce azzurra. L'aria si fa più limpida e fresca, liberandosi a poco a poco dell'odore di carta antica che ti ha accompagnata attraverso gli archivi.

Quando raggiungi l'ultimo gradino, ti fermi.

Sopra di te si apre una grande volta, attraversata da sottili nervature metalliche. Un telescopio domina il centro della stanza, puntato verso un cielo così nitido da sembrare dipinto. Oltre i vetri, le montagne riposano sotto la neve e le stelle brillano senza il minimo tremolio.

Ti avvicini alla finestra.

Lagù dovrebbe esserci la stazione, con i suoi lampioni e i binari abbandonati. Ma da quell'altezza riesci a distinguere soltanto una distesa di abeti e un chiarore lontano, come se il mondo dal quale provieni si trovasse improvvisamente molto più distante.

Sul tavolo dell'osservatorio, la luce illumina una carta celeste datata 24 dicembre 1976. Accanto trovi un atlante illustrato e alcune annotazioni di Elia.

Fra gli strumenti riconosci la stessa cura che avevi osservato nella bottega dell'orologiaio: ogni oggetto sembra avere un posto preciso, ogni pagina custodisce il lavoro di qualcuno che ha trascorso molte notti cercando una risposta.

Ti chiedi quando un macchinista abbia cominciato a interessarsi al movimento delle stelle. Forse durante i lunghi viaggi notturni, osservando il cielo oltre i finestrini della locomotiva. O forse perché, a un certo punto, le normali mappe ferroviarie avevano smesso di essere sufficienti.

Un cassetto protegge ciò che resta delle sue ricerche.

Ti siedi davanti alla carta celeste. Per un istante pensi a tutte le persone che, nella notte di Natale, alzano lo sguardo cercando qualcosa di speciale nel cielo.

Elia, quella notte, doveva avervi cercato qualcosa di molto diverso.`
const success = `Il cassetto si apre.

All'interno trovi un quaderno di esperimenti. Le pagine sono fitte di annotazioni, diagrammi e osservazioni raccolte con la pazienza di chi ha trascorso anni a inseguire un'intuizione.

Fra quelle righe, una frase di Elia emerge con particolare chiarezza.

«La Linea 24 non attraversa soltanto distanze. Ho finalmente trovato una coordinata che nessun orologio della stazione può indicare.»

Osservi il numero appena ricostruito.

Non rappresenta una data ordinaria. Non indica una città, una fermata ferroviaria o un punto sulle mappe che conosci. È una coordinata temporale.

Ti volti verso il telescopio.

Per un momento, tutte le stranezze incontrate lungo il viaggio sembrano avvicinarsi le une alle altre: il biglietto datato nel presente e timbrato nel 1976, gli orologi immobili, le stanze che sembrano appena abbandonate nonostante siano trascorsi cinquant'anni.

Non possiedi ancora una spiegazione, ma cominci a sospettare che il tempo, su questa ferrovia, non si comporti come dovrebbe.

Nelle ultime pagine del quaderno trovi un riferimento a una macchina sperimentale, conservata nella stanza adiacente. Le registrazioni che la riguardano sono scritte in un linguaggio che non riconosci.

Richiudi lentamente il quaderno.

Se Elia aveva davvero trovato un modo per raggiungere ciò che appartiene a un altro tempo, ti domandi che cosa avesse cercato di riportare con sé.`
const point = (x:number,y:number) => `(${x}, ${y})`
const stars = (anchor:boolean) => data.stars.filter(star=>star.anchor===anchor).sort((a,b)=>a.y-b.y||a.x-b.x).map(star=>point(star.x,star.y)).join('; ')
export const chartTranscript = `CARTA CELESTE — 24.XII.1976\nCarta quadrata di 1200 per 1200 unità; origine delle coordinate in alto a sinistra, x cresce verso destra e y verso il basso. Il centro è ${point(data.center[0],data.center[1])}. Una freccia indica la parte alta.\n\nStelle grandi vuote: ${stars(true)}.\n\nStelle grandi piene: ${stars(false)}.\n\nLe stelle minute costituiscono lo sfondo.`
export const atlasTranscript = `ATLANTE DELLE OTTO FIGURE\nPer ogni figura le coordinate sono relative all'origine vuota (0, 0); x cresce verso destra e y verso il basso. Seguono le quattro stelle piene.\n\n${data.atlas.map(figure=>`${figure.name} — cifra ${figure.digit}: ${figure.points.slice(1).map(([x,y])=>point(x,y)).join('; ')}.`).join('\n\n')}`
export const notesTranscript = `APPUNTI DI ELIA VETRO\n\nLe figure del cielo non hanno una misura fissa.\nPossono ruotare, ingrandirsi o riflettersi.\nOgni figura ha cinque stelle grandi: quattro piene e una vuota, la sua origine.\nLe stelle minute sono soltanto lo sfondo.\nPer ogni origine trova la figura dell’atlante che coincide esattamente con le altre quattro stelle.\nParti dalla freccia in alto e gira in senso orario attorno al centro, ordinando le origini.\nTrascrivi la cifra di ciascuna figura.`
export const day13:DayDefinition={day:13,status:'ready',title:'L’atlante del cielo impossibile',intro,documents:[
 {id:'chart',title:'Carta celeste',alt:'Carta celeste con stelle grandi vuote e piene e stelle minute di sfondo.',text:chartTranscript,fallbackText:true,preserveLines:true},
 {id:'atlas',title:'Atlante delle otto figure',alt:'Otto figure stellari, ciascuna con una cifra.',text:atlasTranscript,fallbackText:true,preserveLines:true},
 {id:'notes',title:'Appunti di Elia Vetro',alt:'Appunti sul confronto delle figure e sull’ordine di lettura.',text:notesTranscript,fallbackText:true,preserveLines:true},
],puzzle:{type:'numeric',label:'Coordinata a quattro cifre',digits:4,prompt:'Quale codice apre il cassetto degli esperimenti?',validate:value=>value==='4789',errorMessage:'La serratura non si apre. Rileggi la carta e riprova.',successMessage:'La serratura scatta e il cassetto si apre.'},hintTitle: `La bussola delle stelle`, hint: `Nel cielo d'inverno, fra luci lontane,
la stessa figura talvolta rimane.

Può farsi più grande, voltarsi o girare,
senza che il suo volto debba cambiare.

Fra stelle brillanti e piccoli bagliori,
cerca l'origine dei loro splendori.

Dove la freccia indica il firmamento,
comincia il viaggio seguendo il suo orientamento.`,success,diary:'',diarySections:[{type:'narration',text:intro},{type:'narration',text:success}]}
