import type { DayDefinition } from '../game/types'
import config from './day12-config.json'
const intro = `L'ufficio postale conserva ancora l'aspetto di un luogo che si preparava al Natale.

Piccoli nastri rossi decorano il banco. Una fila di scomparti occupa la parete, ciascuno destinato a raccogliere lettere e cartoline in attesa di essere affidate al treno. Sotto una lampada dal paralume verde riposa una pila di buste ingiallite, mentre un vecchio timbro sembra attendere una mano che non è mai tornata a impugnarlo.

Qui il silenzio è diverso.

Non è quello inquietante della cabina dei segnali, né quello freddo dell'archivio. È il silenzio delle parole rimaste senza risposta.

Ti avvicini agli scaffali. Immagini quante persone, nel dicembre del 1976, abbiano affidato a questo piccolo ufficio gli auguri per qualcuno lontano. Quante abbiano aspettato una lettera sotto l'albero, riconoscendo dalla calligrafia il nome di chi l'aveva scritta.

Forse il Natale di quella stazione non è scomparso tutto in una volta. Forse ha cominciato a dissolversi proprio da questi piccoli gesti interrotti.

La ricevuta trovata nella valigia ti conduce allo scomparto della corrispondenza trattenuta.

All'interno trovi sei lettere firmate da Elia Vetro.

La carta conserva le pieghe lasciate dalle sue mani. Alcuni angoli sono consumati, ma l'inchiostro è ancora leggibile. Accanto alle buste sono rimasti il registro di smistamento e i vecchi timbri dell'ufficio.

Ti sorprende il tono familiare delle lettere. Dopo tanti documenti ferroviari, autorizzazioni e comunicazioni di servizio, queste parole appartengono finalmente a qualcosa di più intimo.

Elia non sembra soltanto un macchinista impegnato a proteggere un segreto. Sembra un uomo che teme di non avere più tempo a disposizione.

Prendi posto al banco, dove un tempo venivano preparate le ultime spedizioni della giornata.

Fuori, un fiocco di neve si posa contro il vetro e rimane immobile.

Le lettere hanno aspettato cinquant'anni. Adesso, finalmente, qualcuno è qui per leggerle.`
const success = `CUPOLA.

La parola emerge dalle lettere come una destinazione rimasta nascosta fra i saluti e gli auguri di un Natale lontano.

Sul retro del registro, sotto la piega della copertina, riconosci ancora una volta la scrittura di Elia.

«La notte del 24 dicembre non sarò più qui. Se le mie lettere ti hanno condotto fin qui, cerca la cupola sopra il vecchio laboratorio. Le stelle conservano ciò che gli orologi non possono misurare.»

Ti soffermi sulla prima frase.

Non c'è esitazione nelle sue parole. Elia non scrive come qualcuno che teme un incidente, ma come una persona consapevole che quella notte segnerà la fine di qualcosa.

Eppure, nelle lettere, non hai trovato rabbia. Non hai trovato il desiderio di fuggire, né la freddezza di chi si prepara ad abbandonare ogni cosa.

Hai trovato ricordi.

Ripensi agli orologi fermi nel laboratorio, tutti sulla stessa ora, e alla fotografia nascosta nella cassa del numero 37. Che cosa poteva aver compreso Elia sul tempo, per cercare le proprie risposte non più nelle lancette, ma nelle stelle?

Dietro l'ufficio, un passaggio di servizio conduce alla scala della cupola.

Raccogli lo sguardo verso l'alto. Da una piccola apertura filtra un chiarore azzurro, differente dalla luce calda delle lampade della stazione.

Per la prima volta da quando è cominciato il viaggio, la prossima traccia non ti invita a guardare fra gli oggetti dimenticati dagli uomini.

Ti invita a guardare il cielo.`
export const letterTranscript = `CORRISPONDENZA TRATTENUTA — 24 DICEMBRE 1976\n\n${config.letters.map(letter => `${letter.id} — ${letter.recipient}\n${letter.address}\nTimbro: ${letter.stamp}\n${letter.body.split('\n').map((line,index)=>`Riga ${index+1}: ${line}`).join('\n')}\nE. Vetro`).join('\n\n')}`
export const registerTranscript = `REGISTRO DI SMISTAMENTO\nLinea 24 — Procedura riservata — 24/12/1976\n\n${config.constraints.join('\n')}\n\nOgni lettera occupa un solo posto, da 1 a 6.\nLeggere i risultati nell’ordine di smistamento.`
export const stampsTranscript = `TABELLA DEI TIMBRI\nRiga del testo — parola — lettera\nContare da 1; ignorare la punteggiatura.\nEscludere indirizzo, intestazione e firma.\n\n${Object.entries(config.stampRules).map(([name,parts])=>`${name}: ${parts.join(' / ')}`).join('\n')}`
export const day12:DayDefinition={day:12,status:'ready',title:'Le lettere mai spedite',intro,documents:[
 {id:'letters',title:'Corrispondenza trattenuta',alt:'Sei lettere di Elia, ciascuna con indirizzo e timbro.',text:letterTranscript,fallbackText:true,preserveLines:true},
 {id:'register',title:'Registro di smistamento',alt:'Registro con le regole di smistamento delle lettere.',text:registerTranscript,fallbackText:true,preserveLines:true},
 {id:'stamps',title:'Tabella dei timbri',alt:'Tabella dei timbri e delle posizioni nel testo.',text:stampsTranscript,fallbackText:true,preserveLines:true},
],puzzle:{type:'text',label:'Messaggio ricostruito',prompt:'Quale parola indicano le lettere?',normalization:{trim:true,caseInsensitive:true},validate:value=>value===config.solution.toLocaleLowerCase('it'),errorMessage:'Il messaggio non è ancora completo. Rileggi le lettere e riprova.',successMessage:'Il messaggio indica una nuova destinazione.'},hintTitle: `La posta dei ricordi`, hint: `Sei lettere attendono ancora il mattino,
sei parole smarrite lungo il cammino.

Prima di chiedere cosa raccontare,
ritrova la strada che dovevan fare.

Un timbro non serve soltanto a partire,
talvolta nasconde un modo per leggere e capire.

Fra tante parole, una traccia sottile,
riporta alla luce un pensiero gentile.`,success,diary:'',diarySections:[{type:'narration',text:intro},{type:'narration',text:success}]}
