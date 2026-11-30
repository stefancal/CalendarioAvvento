import { expect, it } from 'vitest'
import { day01 } from './day01'
import { day02 } from './day02'
import { day03 } from './day03'
import { day04 } from './day04'
import { day05 } from './day05'
import { day06 } from './day06'
import { day07 } from './day07'
import { day08 } from './day08'
import { day12 } from './day12'
import bible from '../../docs/05-STORY.md?raw'
import story from '../../docs/STORY-DAYS-18-24.md?raw'

it('conserva le precisazioni autorizzate e quattro distici per gli indizi aggiornati', () => {
  const ready = [day01,day02,day03,day04,day05,day06,day07,day08,day12]
  if (ready.some(day => day.status !== 'ready')) throw Error('Contenuto non disponibile')
  if (day02.status !== 'ready' || day03.status !== 'ready' || day04.status !== 'ready' || day06.status !== 'ready' || day12.status !== 'ready') throw Error('Contenuto non disponibile')
  expect(day02.documents.find(doc => doc.id === 'clocks')?.description).toContain('fanno fede gli orari scritti')
  expect(day03.documents.find(doc => doc.id === 'notice')?.description).toContain('non consente di identificare con certezza il firmatario')
  expect(day03.puzzle.prompt).toContain('senza spazi')
  expect(day04.documents.find(doc => doc.id === 'maintenance')?.description).toBe('Il contatto di sicurezza G è attivo se e solo se entrambi i contatti A e F sono alimentati.')
  expect(day06.intro).toContain('Diversi orologi a parete sono fermi sulle 23:24.')
  expect(day12.success).toContain('orologi fermi sulle 23:24')
  for (const day of [day01,day02,day03,day05,day06,day07]) {
    if (day.status !== 'ready' || !day.hint) throw Error('Indizio non disponibile')
    expect(day.hint.split('\n\n').map(stanza => stanza.split('\n').length)).toEqual([2,2,2,2])
  }
  expect([day01,day02,day03,day05,day06].map(day => day.status === 'ready' ? day.hintTitle : '')).toEqual(['Il sigillo dimenticato','Il tempo bugiardo','Le tracce della partenza','Il segreto delle lettere','Il tempo delle visite'])
})

it('mantiene distinte le autorizzazioni nel progetto narrativo del Giorno 22', () => {
  const day22 = story.split('# GIORNO 22')[1]?.split('# GIORNO 23')[0] ?? ''
  expect(bible).toContain('sono documenti distinti')
  expect(day22).toContain("Fra le carte riconosci una copia dell'autorizzazione trovata nella cabina dei segnali.")
  expect(day22).toContain("l'ordine di dirottamento, firmato da Elia Vetro.")
  expect(day22).not.toContain('Tutti custodivano la stessa ora')
})
