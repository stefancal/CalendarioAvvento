// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { DayPanel } from '../components/Game'
import { day17 } from './day17'
import { days } from './days'
import { completeDay, validateAnswer } from '../game/engine'
import { emptyProgress, loadProgress, saveProgress } from '../game/progress'
import type { Progress } from '../game/progress'

afterEach(() => { cleanup(); localStorage.clear() })
it('registra la tappa e i cinque reperti', () => {
  expect(days[16]).toBe(day17)
  expect(day17.documents.map(document => document.id)).toEqual(['postcard1', 'postcard2', 'postcard3', 'postcard4', 'letter'])
  expect(completeDay(emptyProgress(), days[16], '0000').completedDayIds).not.toContain(17)
})
it('accetta soltanto il codice corretto tra tutte le combinazioni a quattro cifre', () => {
  const accepted = Array.from({length: 10000}, (_, i) => String(i).padStart(4, '0')).filter(value => validateAnswer(day17.puzzle, value))
  expect(accepted).toEqual(['5347'])
})
it('permette di riprovare e salva il completamento e la scoperta', async () => {
  function Harness() {
    const [progress, setProgress] = useState<Progress>(emptyProgress)
    return <DayPanel day={day17} progress={progress} update={next => { setProgress(next); saveProgress(next) }}/>
  }
  const user = userEvent.setup()
  render(<Harness/>)
  const input = screen.getByLabelText('Codice del cassetto')
  await user.type(input, '1234')
  await user.click(screen.getByRole('button', {name: 'Conferma soluzione'}))
  expect(screen.getByText(/Il cassetto non si apre/)).toBeTruthy()
  expect(loadProgress().completedDayIds).not.toContain(17)
  await user.clear(input)
  await user.type(input, '5347')
  await user.click(screen.getByRole('button', {name: 'Conferma soluzione'}))
  expect(screen.getByText('Tappa completata')).toBeTruthy()
  expect(loadProgress().completedDayIds).toContain(17)
  expect(day17.diarySections?.some(section => section.text.includes('diario personale'))).toBe(true)
})
