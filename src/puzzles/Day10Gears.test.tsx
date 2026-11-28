// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { Day10Gears } from './Day10Gears'
import { emptyGearProgress } from '../content/day10-mechanics'
afterEach(cleanup)
it('supports selection, replacement, undo, reset and keyboard controls',async()=>{
 function Harness(){const [p,setP]=useState(emptyGearProgress);return <Day10Gears value={p} change={setP} complete={vi.fn()}/>}
 const user=userEvent.setup();render(<Harness/>);
 await user.click(screen.getByRole('button',{name:'40 denti'}));await user.click(screen.getByRole('button',{name:'Sede A0: vuota'}));
 expect(screen.getByRole('button',{name:'40 denti'}).hasAttribute('disabled')).toBe(true)
 await user.click(screen.getByRole('button',{name:'44 denti'}));await user.click(screen.getByRole('button',{name:'Sede A0: 40 denti'}));
 expect(screen.getByRole('button',{name:'40 denti'}).hasAttribute('disabled')).toBe(false)
 await user.click(screen.getByRole('button',{name:'Annulla'}));expect(screen.getByRole('button',{name:'Sede A0: 40 denti'})).toBeTruthy()
 screen.getByRole('button',{name:'Ricomincia'}).focus();await user.keyboard('{Enter}'); expect(screen.getByRole('button',{name:'Sede A0: vuota'})).toBeTruthy()
 await user.click(screen.getByRole('button',{name:'Prova la manovella'}));expect(screen.getByText(/Inserisci una ruota in ciascuna/)).toBeTruthy()
})
it('opens only after the correct arrangement and crank action',async()=>{
 const finish=vi.fn()
 const prior=window.matchMedia
 window.matchMedia=vi.fn().mockReturnValue({matches:true})
 function Harness(){const [p,setP]=useState(emptyGearProgress);return <Day10Gears value={p} change={setP} complete={finish}/>}
 const user=userEvent.setup();render(<Harness/>);
 for(const [gear,slot] of [[40,'A0'],[44,'A1'],[28,'B1'],[36,'B2'],[24,'C2'],[32,'C3']] as const){await user.click(screen.getByRole('button',{name:`${gear} denti`}));await user.click(screen.getByRole('button',{name:`Sede ${slot}: vuota`}))}
 expect(finish).not.toHaveBeenCalled();await user.click(screen.getByRole('button',{name:'Prova la manovella'}));await vi.waitFor(()=>expect(finish).toHaveBeenCalledOnce())
 window.matchMedia=prior
})
it('makes the marked drawing interactive and confirms the placement',async()=>{
 function Harness(){const [p,setP]=useState(emptyGearProgress);return <Day10Gears value={p} change={setP} complete={vi.fn()}/>}
 const user=userEvent.setup();render(<Harness/>);await user.click(screen.getByRole('button',{name:'20 denti'}))
 expect(screen.getByText(/Ruota da 20 denti selezionata/)).toBeTruthy()
 await user.click(screen.getByRole('button',{name:'Tocca sede A0: vuota'}))
 expect(screen.getByText('Ruota da 20 denti inserita nella sede A0.')).toBeTruthy()
 expect(screen.getByRole('button',{name:'Sede A0: 20 denti'})).toBeTruthy()
 await user.click(screen.getByRole('button',{name:'Tocca sede A0: 20 denti'}))
 expect(screen.getByText('Ruota rimossa dalla sede A0.')).toBeTruthy()
})

it('nasconde la conferma dopo alcuni secondi',()=>{
 vi.useFakeTimers()
 try {
  function Harness(){const [p,setP]=useState(emptyGearProgress);return <Day10Gears value={p} change={setP} complete={vi.fn()}/>}
  render(<Harness/>)
  fireEvent.click(screen.getByRole('button',{name:'Ricomincia'}))
  expect(screen.getByText(/Meccanismo ripristinato/)).toBeTruthy()
  act(()=>vi.advanceTimersByTime(4000))
  expect(screen.queryByText(/Meccanismo ripristinato/)).toBeNull()
 } finally { vi.useRealTimers() }
})
