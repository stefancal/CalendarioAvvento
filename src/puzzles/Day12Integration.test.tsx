// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DayPanel } from '../components/Game'
import { day12 } from '../content/day12'
import { emptyProgress } from '../game/progress'
afterEach(()=>{cleanup();vi.restoreAllMocks();Reflect.deleteProperty(HTMLDialogElement.prototype,'showModal');Reflect.deleteProperty(HTMLDialogElement.prototype,'close')})
it('offre trascrizione numerata e zoom senza rivelare la risposta',async()=>{
 Object.defineProperty(HTMLDialogElement.prototype,'showModal',{configurable:true,value:function(this:HTMLDialogElement){this.setAttribute('open','')}})
 Object.defineProperty(HTMLDialogElement.prototype,'close',{configurable:true,value:function(this:HTMLDialogElement){this.removeAttribute('open');this.dispatchEvent(new Event('close'))}})
 const user=userEvent.setup();render(<DayPanel day={day12} progress={emptyProgress()} update={()=>{}}/>);expect(screen.queryByText(/CUPOLA/)).toBeNull()
 await user.click(screen.getByRole('button',{name:'Esamina Corrispondenza trattenuta'}));fireEvent.error(screen.getByRole('dialog').querySelector('img')!)
 const transcript=screen.getByText(/Riga 1: La neve/);expect(transcript.className).toContain('evidence-preserve-lines');expect(transcript.textContent).toContain('Riga 3: Spero di tornare prima di Natale.')
 await user.click(screen.getByRole('button',{name:'Ingrandisci +'}));expect(screen.getByText('125%')).toBeTruthy();await user.click(screen.getByRole('button',{name:'Chiudi documento'}))
 const input=screen.getByLabelText('Messaggio ricostruito');fireEvent.change(input,{target:{value:'errato'}});await user.click(screen.getByRole('button',{name:'Conferma soluzione'}));expect(screen.getByRole('status').textContent).not.toContain('CUPOLA')
})
