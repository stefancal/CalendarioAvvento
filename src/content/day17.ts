import type { DayDefinition } from '../game/types'

const intro = `Il sentiero si allontana dalla ferrovia e si inoltra fra gli abeti.

Cammini sotto rami appesantiti dalla neve, mentre il rumore della stazione diventa sempre più distante. L'aria è immobile e limpida; a ogni passo, il bianco del sentiero riflette la luce del cielo.

Fra gli alberi compare infine una piccola casa.

La riconosci dal disegno di Elia: il tetto inclinato, la finestra rivolta verso la ferrovia, la porta riparata da una breve tettoia.

Dall'interno filtra una luce calda.

Ti avvicini, spingi la porta e vieni accolta da un tepore inatteso. Nel camino arde un fuoco tranquillo. Una coperta rossa riposa sul bracciolo di una poltrona e, sopra gli scaffali, libri e modellini ferroviari condividono lo spazio con decorazioni natalizie.

Non c'è nessuno.

Eppure, a differenza dei luoghi visitati finora, questa stanza non ti sembra abbandonata. Sembra una casa dalla quale qualcuno è uscito soltanto per poco tempo.

Ti sorprende quanto sia semplice.

Dopo aver visto le invenzioni di Elia, ti aspettavi forse qualcosa di straordinario. Qui trovi invece gli oggetti di una vita quotidiana: una tazza, alcuni libri, un orologio, piccoli ricordi raccolti negli anni.

Vicino al camino sono custodite quattro cartoline natalizie. Rappresentano luoghi familiari, attraversati dalla stessa luce accogliente che illumina la casa. Accanto è rimasta una lettera.

Non sono comunicazioni di servizio. Non contengono le annotazioni di uno scienziato impegnato nei suoi esperimenti.

Appartengono a un altro Elia.

Un uomo che ha passeggiato fra le case innevate, atteso qualcuno sulla banchina di una stazione e custodito il ricordo di serate trascorse insieme alle persone care.

Ti siedi davanti alle cartoline.

Ripensi alla piazza osservata attraverso la macchina delle memorie, all'espressione felice di Elia e alla sua insistenza nel voler proteggere quei ricordi.

Forse la sua ricerca è cominciata molto prima dei laboratori e delle macchine.

Forse è cominciata proprio qui, davanti a questo camino.`
const success = `Il piccolo cassetto si apre.

All'interno trovi alcune pagine del diario personale di Elia. La carta è diversa da quella dei registri ferroviari: meno ordinata, segnata da pieghe, piccole macchie e annotazioni che sembrano essere state scritte senza preoccuparsi di chi le avrebbe lette.

Ti accomodi accanto al camino e avvicini le pagine alla luce.

Fra le prime righe, una frase ti trattiene.

«Mi chiedono perché continuo a occuparmi della Linea 24. Non comprendono che non sto cercando di salvare un treno.»

Alzi lo sguardo.

Davanti a te riposano le quattro cartoline, ciascuna testimone di un momento che Elia non ha voluto dimenticare. Ripensi alle lettere mai spedite, alla piazza senza Natale e alla cura con cui ogni suo esperimento sembrava tentare di proteggere qualcosa di fragile.

Per tutto il viaggio hai cercato di comprendere quale ruolo avesse avuto quel macchinista nella scomparsa della propria ferrovia.

Ma forse la domanda è sempre stata sbagliata.

Elia aveva una casa, dei ricordi, delle persone a cui teneva. Aveva conosciuto la gioia di tornare da un lungo viaggio e di trovare una luce accesa ad aspettarlo.

Che cosa avrebbe potuto spingerlo a rischiare di perdere tutto?

Il fuoco scoppietta nel camino. Fra le pagine del diario rimangono ancora parole che non hai letto.

Le volti lentamente.

Adesso vuoi conoscere la sua storia, non soltanto il destino del suo treno.`

export const day17: Extract<DayDefinition, {status: 'ready'}> = {
  day: 17, status: 'ready', title: 'Le cartoline di Elia', intro,
  documents: [
    { id: 'postcard1', title: 'Natale in piazza', alt: 'Cartolina con la piazza innevata, fronte e retro.', text: `«Ricordi il villaggio ai piedi delle montagne? Le case sembravano addormentate, ma dai loro comignoli saliva ancora il calore delle famiglie riunite. Conta soltanto quelli da cui sale il fumo.»\n\nE.`, fallbackText: true, preserveLines: true },
    { id: 'postcard2', title: 'Inverno tra le montagne', alt: 'Cartolina con il villaggio di montagna, fronte e retro.', text: `«Alla stazione aspettavamo il ritorno di chi amavamo. Le finestre buie non avevano nulla da raccontarci. Erano quelle illuminate a ricordarci che qualcuno ci stava ancora aspettando.»\n\nE.`, fallbackText: true, preserveLines: true },
    { id: 'postcard3', title: 'Il ritorno a casa', alt: 'Cartolina con la stazione ferroviaria, fronte e retro.', text: `«Quando finalmente raggiungevamo casa, sulla porta trovavamo sempre la stessa ghirlanda. Le stelle dorate che vi avevamo appeso erano il nostro piccolo modo di contare gli anni trascorsi insieme.»\n\nE.`, fallbackText: true, preserveLines: true },
    { id: 'postcard4', title: 'Il nostro Natale', alt: 'Cartolina con la casa nel bosco, fronte e retro.', text: `«Ogni anno tornavamo nella piazza del paese. Quando scendeva la sera, i lampioni si accendevano uno dopo l'altro. Era allora che iniziava davvero il nostro Natale.»\n\nE.`, fallbackText: true, preserveLines: true },
    { id: 'letter', title: 'Per chi ritroverà questi ricordi', alt: 'Lettera di Elia sulle quattro cartoline.', text: `Valbruna, 5 dicembre 1976

Cara Amica,

sono passati molti anni, ma il Natale, per me, ha sempre lo stesso significato: il viaggio, il ritorno, e la possibilità di ritrovarsi.

Per questo, ti lascio un piccolo gioco: quattro cartoline, quattro ricordi dei nostri viaggi insieme, che custodiscono le cifre del codice necessario a proseguire.

Inizia dalla cartolina della piazza e prosegui nell'ordine, interpretando ogni immagine attraverso il retro della cartolina precedente.

Metti insieme le quattro cifre che troverai e saprai dove andare.

Non è solo un luogo, ma un ricordo che ancora oggi mi scalda il cuore.

Il treno della Linea 24 ci aspetta ancora, e, chissà, forse ci porterà di nuovo là dove tutto è cominciato.

Con affetto,
Elia`, fallbackText: true, preserveLines: true },
  ],
  puzzle: { type: 'numeric', label: 'Codice del cassetto', digits: 4, prompt: 'Quale codice apre il cassetto del camino?', validate: value => value === '5347', errorMessage: 'Il cassetto non si apre. Rivedi le cartoline e riprova.', successMessage: 'La serratura scatta e il cassetto si apre.' },
  hintTitle: `Il cerchio dei Natali`, hint: `Quattro ricordi di un tempo lontano,
si cercano ancora, tenendosi per mano.

Non chiedere al luogo che cosa nasconde,
è un altro ricordo quello che risponde.

Ogni saluto accompagna il viaggiatore,
verso un'immagine custodita nel cuore.

Quando il viaggio ritorna al principio,
anche il primo ricordo avrà il suo indizio.`,
  success, diary: '', diarySections: [{type: 'narration', text: intro}, {type: 'narration', text: success}],
}
