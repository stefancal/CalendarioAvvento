// @vitest-environment jsdom
import { afterEach,beforeEach,expect,it,vi } from 'vitest'
import { cleanup,render,screen,within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { Day11Scale } from './Day11Scale'
import type { ScaleSession } from '../content/day11-mechanics'
beforeEach(()=>{Object.defineProperty(HTMLDialogElement.prototype,'showModal',{configurable:true,value:function(this:HTMLDialogElement){this.setAttribute('open','')}});Object.defineProperty(HTMLDialogElement.prototype,'close',{configurable:true,value:function(this:HTMLDialogElement){this.removeAttribute('open')}})})
afterEach(()=>{cleanup();Reflect.deleteProperty(HTMLDialogElement.prototype,'showModal');Reflect.deleteProperty(HTMLDialogElement.prototype,'close')})
it('consente pesata, registro e ripristino con controlli accessibili',async()=>{
 const initial:ScaleSession={secret:{id:'A',delta:1},history:[],left:[],right:[]}
 function Harness(){const [p,setP]=useState(initial);return <Day11Scale value={p} change={setP} complete={vi.fn()}/>}
 const user=userEvent.setup();render(<Harness/>);expect((screen.getByRole('button',{name:'Pesa'}) as HTMLButtonElement).disabled).toBe(true)
 await user.click(screen.getByRole('button',{name:/Valigia A,/}));await user.click(screen.getByRole('button',{name:'Metti a sinistra'}));await user.click(screen.getByRole('button',{name:/Valigia B,/}));await user.click(screen.getByRole('button',{name:'Metti a destra'}));await user.click(screen.getByRole('button',{name:'Pesa'}))
 expect(screen.getByText('Sinistra più pesante')).toBeTruthy();expect(screen.getByText('1 / 3')).toBeTruthy()
 await user.click(screen.getByRole('button',{name:'Ricomincia la procedura'}));let dialog=screen.getByRole('dialog',{name:'Ricominciare la procedura?'});await user.click(within(dialog).getByRole('button',{name:'Annulla'}));expect(screen.getByText('1 / 3')).toBeTruthy();await user.click(screen.getByRole('button',{name:'Ricomincia la procedura'}));dialog=screen.getByRole('dialog',{name:'Ricominciare la procedura?'});await user.click(within(dialog).getByRole('button',{name:'Ricomincia'}));expect(screen.getByText('0 / 3')).toBeTruthy()
})
