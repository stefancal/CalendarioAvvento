// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { DayPanel } from './Game'
import { days } from '../content/days'
import { emptyProgress, parseProgress, type Progress } from '../game/progress'

afterEach(cleanup)
it('salva la mappa, rifiuta una risposta incompleta e completa solo la disposizione corretta', () => {
 let saved: Progress = emptyProgress()
 const day = days.find(item => item.day === 18)!
 expect(day.status).toBe('ready')
 function Harness() { const [p,setP] = useState<Progress>(() => saved); return <DayPanel day={day} progress={p} update={next => { saved=next; setP(next) }}/> }
 const view=render(<Harness/>)
 fireEvent.click(screen.getByRole('button',{name:'Illumina la mappa'}))
 expect(screen.getByText(/Le ombre non si sono ancora dissolte/)).toBeTruthy()
 const lights=[[0,1],[0,6],[0,9],[1,3],[2,5],[2,9],[3,3],[4,7],[5,4],[5,9],[6,0],[6,7],[7,3],[7,9],[8,6],[9,2],[9,4],[9,8]]
 for (const [r,c] of lights) fireEvent.click(screen.getByRole('button',{name:`Riga ${r+1}, colonna ${c+1}: vuota`}))
 saved=parseProgress(JSON.stringify(saved))!
 expect(saved.day18Map?.cells.filter(mark => mark===1)).toHaveLength(18)
 view.unmount()
 render(<Harness/>)
 fireEvent.click(screen.getByRole('button',{name:'Illumina la mappa'}))
 expect(screen.getByText('Tappa completata')).toBeTruthy()
 expect(saved.completedDayIds).toContain(18)
 expect(parseProgress(JSON.stringify(saved))?.completedDayIds).toContain(18)
})
