// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Diary } from './Diary'
import { assetManifest } from '../content/assets'
import type { DayDefinition } from '../game/types'
import { day01 } from '../content/day01'
import { day03 } from '../content/day03'
import { day06 } from '../content/day06'
import { earnedDays } from '../game/engine'
import { emptyProgress, parseProgress } from '../game/progress'
const day: DayDefinition = {day: 1, status: 'ready', title:'Capitolo di prova', intro:'', documents:[], puzzle:{type:'text', label:'', prompt:'', validate: () => false}, success:'', diary:'Testo di prova', diarySections:[{type:'narration',text:'Narrazione di prova'},{type:'dialogue',speaker:'Voce di prova',text:'Dialogo di prova'}]}
afterEach(() => {cleanup(); assetManifest.diaryIllustrations = {}})
describe('diario', () => {
  it('presents an empty page without invented stories', () => {
    render(<Diary earned={[]} openDay={() => {}}/>)
    expect(screen.getByText('Le pagine sono ancora vuote')).toBeTruthy()
    expect(screen.queryByRole('button',{name:/Riapri/})).toBeNull()
  })
  it('shows dated authored sections and tolerates an illustration error', () => {
    const open = vi.fn()
    assetManifest.diaryIllustrations = {1:{src:'/missing.webp', alt:'Immagine di prova'}}
    render(<Diary earned={[day]} openDay={open}/>)
    expect(screen.getByText('01 dicembre 2026')).toBeTruthy()
    expect(screen.getByText('Narrazione di prova')).toBeTruthy()
    expect(screen.getByText('Dialogo di prova').closest('blockquote')).not.toBeNull()
    fireEvent.error(screen.getByAltText('Immagine di prova'))
    expect(screen.queryByAltText('Immagine di prova')).toBeNull()
    fireEvent.click(screen.getByRole('button',{name:/Riapri la tappa/}))
    expect(open).toHaveBeenCalledWith(1)
  })
  it('conserva il dialogo completo del giorno 1 dopo il ripristino, senza mostrare giorni non completati', () => {
    if (day01.status !== 'ready') throw Error('Giorno 1 non disponibile')
    const restored = parseProgress(JSON.stringify({...emptyProgress(), completedDayIds:[1]}))!
    const {container} = render(<Diary earned={earnedDays([day01,day03,day06], restored)} openDay={() => {}}/>)
    const prose = container.querySelector('.diary-prose')!
    expect(prose.children[0].textContent).toBe(day01.intro)
    expect(prose.children[1].textContent).toBe(day01.success)
    expect(prose.querySelector('blockquote p')?.textContent).toBe(day01.dialogue![0].text)
    expect(day01.diarySections?.at(-1)).toEqual({type:'dialogue',speaker:'Il Controllore',text:day01.dialogue![0].text})
    expect(screen.queryByRole('heading',{name:'La partenza cancellata'})).toBeNull()
  })
  it('mantiene nel giorno 3 la scoperta prima del commento e nel giorno 6 l’ingresso neutro', () => {
    if (day03.status !== 'ready' || day06.status !== 'ready') throw Error('Giornata non disponibile')
    expect(day03.success.indexOf('Sollevando con cautela il bordo del manifesto')).toBeLessThan(day03.success.indexOf('La frase attribuita a Elia potrebbe'))
    expect(day03.diarySections?.at(-1)).toEqual({type:'narration',text:day03.success})
    expect(day06.diarySections?.[0].text).toContain('La porta del laboratorio porta il numero 24. La oltrepassi e osservi la stanza.')
    expect(day06.diarySections?.at(-1)).toEqual({type:'narration',text:day06.success})
  })
})
