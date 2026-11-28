import type { DayDefinition } from '../game/types'

const intro = `Il sentiero indicato nel messaggio di Elia conduceva a una piccola casa circondata da abeti.

All'interno, il tempo sembrava essersi fermato.

Sul camino erano appoggiate quattro cartoline natalizie. Accanto a esse, una lettera scritta da Elia.

Non erano appunti scientifici, registri ferroviari o formule.

Erano ricordi.

Elia aveva nascosto qualcosa tra quei luoghi, affidando alle cartoline il compito di custodirlo.`
const success = `Il piccolo cassetto si aprì.

All'interno trovasti alcune pagine del diario personale di Elia.

Una frase attirò immediatamente la tua attenzione.

«Mi chiedono perché continuo a occuparmi della Linea 24. Non comprendono che non sto cercando di salvare un treno.»

Voltasti la pagina.

Il resto del racconto era ancora da scoprire.`

export const day17: Extract<DayDefinition, {status: 'ready'}> = {
  day: 17, status: 'ready', title: 'Le cartoline di Elia', intro,
  documents: [
    { id: 'postcard1', title: 'Natale in piazza', alt: 'Cartolina con la piazza innevata, fronte e retro.', text: `«Ricordi il villaggio ai piedi delle montagne? Le case sembravano addormentate, ma dai loro comignoli saliva ancora il calore delle famiglie riunite. Conta soltanto quelli da cui sale il fumo.»\n\nE.`, fallbackText: true, preserveLines: true },
    { id: 'postcard2', title: 'Inverno tra le montagne', alt: 'Cartolina con il villaggio di montagna, fronte e retro.', text: `«Alla stazione aspettavamo il ritorno di chi amavamo. Le finestre buie non avevano nulla da raccontarci. Erano quelle illuminate a ricordarci che qualcuno ci stava ancora aspettando.»\n\nE.`, fallbackText: true, preserveLines: true },
    { id: 'postcard3', title: 'Il ritorno a casa', alt: 'Cartolina con la stazione ferroviaria, fronte e retro.', text: `«Quando finalmente raggiungevamo casa, sulla porta trovavamo sempre la stessa ghirlanda. Le stelle dorate che vi avevamo appeso erano il nostro piccolo modo di contare gli anni trascorsi insieme.»\n\nE.`, fallbackText: true, preserveLines: true },
    { id: 'postcard4', title: 'Il nostro Natale', alt: 'Cartolina con la casa nel bosco, fronte e retro.', text: `«Ogni anno tornavamo nella piazza del paese. Quando scendeva la sera, i lampioni si accendevano uno dopo l'altro. Era allora che iniziava davvero il nostro Natale.»\n\nE.`, fallbackText: true, preserveLines: true },
    { id: 'letter', title: 'Per chi ritrover? questi ricordi', alt: 'Lettera di Elia sulle quattro cartoline.', text: `Valbruna, 5 dicembre 1976

Cara Amica,

sono passati molti anni, ma il Natale, per me, ha sempre lo stesso significato: il viaggio, il ritorno, e la possibilit? di ritrovarsi.

Per questo, ti lascio un piccolo gioco: quattro cartoline, quattro ricordi dei nostri viaggi insieme, che custodiscono le cifre del codice necessario a proseguire.

Inizia dalla cartolina della piazza e prosegui nell?ordine, interpretando ogni immagine attraverso il retro della cartolina precedente.

Metti insieme le quattro cifre che troverai e saprai dove andare.

Non ? solo un luogo, ma un ricordo che ancora oggi mi scalda il cuore.

Il treno della Linea 24 ci aspetta ancora, e, chiss?, forse ci porter? di nuovo l? dove tutto ? cominciato.

Con affetto,
Elia`, fallbackText: true, preserveLines: true },
  ],
  puzzle: { type: 'numeric', label: 'Codice del cassetto', digits: 4, prompt: 'Quale codice apre il cassetto del camino?', validate: value => value === '5347', errorMessage: 'Il cassetto non si apre. Rivedi le cartoline e riprova.', successMessage: 'La serratura scatta e il cassetto si apre.' },
  hintTitle: 'Il cammino dei ricordi', hint: `Non cercare il senso dove stai,
ma nelle parole di chi incontrerai.
Quando alla piazza ritornerai,
il primo ricordo comprenderai.`,
  success, diary: '', diarySections: [{type: 'narration', text: intro}, {type: 'narration', text: success}],
}
