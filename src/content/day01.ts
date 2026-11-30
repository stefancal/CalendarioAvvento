import type { DayDefinition } from '../game/types'

export const day01: DayDefinition = {
  day: 1, status: 'ready', title: 'La convocazione impossibile',
  intro: `La lettera è arrivata questa mattina.

Nessun mittente. Nessun indirizzo di ritorno. Soltanto il tuo nome, scritto a mano su una busta ingiallita, e un sigillo di ceralacca rossa che raffigura una locomotiva.

All'interno, un invito tanto preciso quanto assurdo: presentarti alla vecchia stazione prima di mezzanotte.

La Linea 24.

Ricordi di averne sentito parlare, molti anni fa. Una ferrovia scomparsa nella notte della vigilia di Natale del 1976. Nessun annuncio ufficiale, nessuna spiegazione convincente. Soltanto un treno svanito nel nulla, insieme al suo macchinista.

Eppure, adesso sei qui.

La neve scricchiola sotto i tuoi passi. L'orologio sopra l'ingresso della stazione è fermo, ma dalla banchina arriva un rumore sommesso, regolare. Come il respiro di una macchina addormentata.

Oltre la nebbia, intravedi una locomotiva.

Le finestre dei vagoni emanano una luce calda. Non si scorge nessuno all'interno. E sulla fiancata, appena visibile sotto uno strato di ghiaccio, compare un numero dorato.

24.

Ti avvicini alla porta del primo vagone.

È chiusa.

Accanto alla maniglia, un piccolo tastierino di ottone attende quattro cifre.

Poi, dall'interno del treno, risuona un colpo secco.

Qualcuno — o qualcosa — sa che sei arrivata.`,
  documents: [
    { id: 'letter', title: 'Lettera del Controllore', fallbackText: true, preserveLines: true, text: `Gentile viaggiatrice,

Ben pochi ricordano ancora la notte in cui il nostro treno scomparve.
Il tempo, da allora, sembra essersi fermato lungo questa ferrovia.
Nessuno ha più osato attraversare quella stazione dopo il tramonto.
Attendi il segnale prima di avvicinarti alla banchina.
Ricorda che non tutto ciò che è scomparso è davvero perduto.
Il tuo viaggio comincerà quando saprai riconoscere la strada.

Il Controllore`, format: 'anomalies' },
    { id: 'ticket', title: 'Biglietto ferroviario', description: 'Il biglietto reca la data del 24 dicembre 1976. Sul retro, una recente annotazione ne indica la validità per il 1° dicembre 2026.', fallbackText: true, preserveLines: true, text: `LINEA 24 — BIGLIETTO DI VIAGGIO
Tratta: Stazione Centrale → Terminale 24
Carrozza: VII · Posto: 24
Data di partenza: 24 dicembre 1976 · Classe: I
Ogni lettera prende posto secondo il suo ordine nell’alfabeto.`, format: 'ticket' },
    { id: 'register', title: 'Registro ferroviario del 1976', description: 'Errata corrige — Registro di servizio: il sigillo della riga 034 è 1232, anziché 1212.', fallbackText: true, preserveLines: true, text: `LINEA 24 — REGISTRO DI SERVIZIO, ANNO 1976
N. | Sequenza | Codice del sigillo
031 | 3 · 8 · 4 · 7 · 12 · 2 | 5106
032 | 9 · 2 · 11 · 6 · 3 · 8 | 7759
033 | 4 · 15 · 2 · 9 · 19 · 5 | 1144
034 | 12 · 1 · 8 · 4 · 7 · 20 | 1212
035 | 6 · 10 · 5 · 14 · 9 · 3 | 4967

Nota: per i sigilli di accesso si ricava un codice di quattro cifre dalla sequenza di sei valori, secondo la procedura in uso sulla Linea 24.`, format: 'register' },
  ],
  puzzle: { type: 'numeric', label: 'Codice a quattro cifre', digits: 4, subtitle: 'Il tastierino del primo vagone', prompt: 'Inserisci il codice del tastierino.', validate: value => /^7593$/.test(value) },
  hintTitle: 'Il sigillo dimenticato', hint: `All'inizio di ogni pensiero celato,
riposa un messaggio mai pronunciato.

Fra coppie di numeri cerca un legame,
il vecchio registro ne conserva le trame.

Osserva la testa, il centro e la coda,
poi cerca il filo che tutti li annoda.

Se il risultato più cifre trattiene,
soltanto l'ultima al sigillo appartiene.`,
  success: `Il tastierino scatta.

Per qualche istante la porta rimane immobile. Poi il legno si ritrae lentamente e una luce color miele raggiunge la banchina, illuminando i fiocchi di neve che continuano a cadere.

Un fremito attraversa il treno, come se qualcosa, dopo un sonno durato decenni, avesse finalmente ripreso a respirare.

Sul gradino trovi una piccola tessera metallica incisa con il numero 24. La raccogli e osservi il corridoio davanti a te. Le lampade sono accese, le tendine perfettamente sistemate, ma non si vede alcun passeggero.

Stai per chiamare qualcuno quando una voce maschile emerge dall'interno del vagone.

Sembra provenire da un vecchio altoparlante, anche se non riesci a individuarlo.`,
  dialogue: [{ speaker: 'Il Controllore', text: `Benvenuta a bordo. Ti stavamo aspettando.

Cinquant'anni fa, nella notte della vigilia, il macchinista di questa ferrovia interruppe deliberatamente la Linea 24. Si chiamava Elia Vetro.

Da allora, il nostro ultimo treno non ha più raggiunto la sua destinazione.

Abbiamo bisogno di qualcuno che possa percorrere la strada che lui ha lasciato interrotta. Qualcuno che provenga dall'altra parte.

Forse, quest'anno, riusciremo finalmente a riportare il Natale a casa.` }],
  diary: '',
}
if (day01.status === 'ready') day01.diarySections = [
  { type: 'narration', text: day01.intro },
  { type: 'narration', text: day01.success },
  { type: 'dialogue', speaker: 'Il Controllore', text: day01.dialogue![0].text },
]
