// @vitest-environment jsdom
import { afterEach,expect,it } from 'vitest'
import { cleanup,render,screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { DayPanel } from '../components/Game'
import { day15 } from '../content/day15'
import { frequencyInfo,solution } from '../content/day15-mechanics'
import { emptyProgress,loadProgress,saveProgress } from '../game/progress'
import type { Progress } from '../game/progress'
afterEach(()=>{cleanup();localStorage.clear()})
it('permette riuso, correzione, salvataggio e verifica senza risposte parziali',async()=>{
 function Harness(){const [p,setP]=useState<Progress>(loadProgress);return <DayPanel day={day15} progress={p} update={next=>{setP(next);saveProgress(next)}}/>}
 const user=userEvent.setup();const view=render(<Harness/>);for(let i=0;i<6;i++)await user.click(screen.getByRole('button',{name:'Avorio, cerchio'}));await user.click(screen.getByRole('button',{name:'Conferma frequenze'}));expect(screen.getByText(/non sono ancora in equilibrio/)).toBeTruthy();expect(screen.getAllByText('Avorio').length).toBeGreaterThan(1)
 view.unmount();render(<Harness/>);expect(loadProgress().day15Frequencies).toEqual(Array(6).fill('W'));for(const [i,f] of solution.entries()){await user.click(screen.getByRole('button',{name:new RegExp(`Alloggiamento ${i+1}:`)}));const item=frequencyInfo[f];await user.click(screen.getByRole('button',{name:`${item.name}, ${item.shape}`}))}await user.click(screen.getByRole('button',{name:'Conferma frequenze'}));expect(screen.getByText('Tappa completata')).toBeTruthy();expect(loadProgress().completedDayIds).toContain(15);expect(loadProgress().day15Frequencies).toEqual(solution)
})
it('consente di svuotare un alloggiamento e mantiene la scelta vicina',async()=>{
 function Harness(){const [p,setP]=useState<Progress>(()=>({...emptyProgress(),day15Frequencies:['W','R',null,null,null,null]}));return <DayPanel day={day15} progress={p} update={setP}/>}
 const user=userEvent.setup();render(<Harness/>);await user.click(screen.getByRole('button',{name:/Alloggiamento 2:/}));await user.click(screen.getByRole('button',{name:'Svuota alloggiamento 2'}));expect(screen.getByRole('button',{name:'Alloggiamento 2: vuoto'})).toBeTruthy();expect(screen.getByRole('button',{name:'Alloggiamento 1: Avorio, cerchio'})).toBeTruthy()
})
it('svuota tutti gli alloggiamenti e cancella il messaggio precedente',async()=>{
 const start:Progress={...emptyProgress(),day15Frequencies:['W','R',null,null,null,null]}
 function Harness(){const [p,setP]=useState(start);return <DayPanel day={day15} progress={p} update={next=>{setP(next);saveProgress(next)}}/>}
 const user=userEvent.setup();render(<Harness/>);await user.click(screen.getByRole('button',{name:'Conferma frequenze'}));expect(screen.getByText(/non sono ancora in equilibrio/)).toBeTruthy();await user.click(screen.getByRole('button',{name:'Svuota tutto'}));expect(screen.queryByText(/non sono ancora in equilibrio/)).toBeNull();expect(loadProgress().day15Frequencies).toEqual(Array(6).fill(null));expect(screen.getByRole('button',{name:'Alloggiamento 1: vuoto'}).getAttribute('aria-pressed')).toBe('true')
})
