// @vitest-environment jsdom
import { afterEach,beforeEach,expect,it } from 'vitest'
import { cleanup,render,screen,within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { DayPanel } from '../components/Game'
import { day16 } from '../content/day16'
import { emptyProgress,loadProgress,saveProgress } from '../game/progress'
import type { Progress } from '../game/progress'
beforeEach(()=>{localStorage.clear();Object.defineProperty(HTMLDialogElement.prototype,'showModal',{configurable:true,value:function(this:HTMLDialogElement){this.setAttribute('open','')}});Object.defineProperty(HTMLDialogElement.prototype,'close',{configurable:true,value:function(this:HTMLDialogElement){this.removeAttribute('open')}})})
afterEach(()=>{cleanup();localStorage.clear();Reflect.deleteProperty(HTMLDialogElement.prototype,'showModal');Reflect.deleteProperty(HTMLDialogElement.prototype,'close')})
it('produce il rivelatore senza completare e richiede la sua applicazione',async()=>{
 const start:Progress={...emptyProgress(),day16Lab:{history:[0,1,0,1,2,3,4],applied:false}};saveProgress(start)
 function Harness(){const [p,setP]=useState<Progress>(loadProgress);return <DayPanel day={day16} progress={p} update={next=>{setP(next);saveProgress(next)}}/>}
 const user=userEvent.setup();const view=render(<Harness/>);await user.click(screen.getByRole('button',{name:'Aggiungi una dose di Fluido delle ore'}));await user.click(screen.getByRole('button',{name:'Aggiungi una dose di Lacrima del tempo'}));await user.click(screen.getByRole('button',{name:'Distilla'}));await user.click(screen.getByRole('button',{name:'Esegui trasformazione'}));expect(screen.queryByText('Tappa completata')).toBeNull();expect(screen.getByText('Un foglio apparentemente bianco')).toBeTruthy();expect((screen.getByRole('button',{name:'Applica al foglio'}) as HTMLButtonElement).disabled).toBe(true)
 view.unmount();render(<Harness/>);expect(screen.getByText('Un foglio apparentemente bianco')).toBeTruthy();await user.click(screen.getByRole('button',{name:'Aggiungi una dose di Rivelatore temporale'}));await user.click(screen.getByRole('button',{name:'Applica al foglio'}));expect(screen.getByText('Tappa completata')).toBeTruthy();expect(screen.getByText('Il messaggio nascosto')).toBeTruthy();expect(loadProgress().day16Lab?.applied).toBe(true);expect(loadProgress().completedDayIds).toContain(16)
})
it('non consuma combinazioni errate, annulla e richiede conferma per ripristinare',async()=>{
 function Harness(){const [p,setP]=useState<Progress>(emptyProgress);return <DayPanel day={day16} progress={p} update={next=>{setP(next);saveProgress(next)}}/>}
 const user=userEvent.setup();render(<Harness/>);await user.click(screen.getByRole('button',{name:'Aggiungi una dose di Essenza lunare'}));await user.click(screen.getByRole('button',{name:'Aggiungi una dose di Polvere solare'}));await user.click(screen.getByRole('button',{name:'Raffredda'}));await user.click(screen.getByRole('button',{name:'Esegui trasformazione'}));expect(screen.getByText('Le sostanze non reagiscono con questo trattamento.')).toBeTruthy();expect(loadProgress().day16Lab).toBeUndefined()
 await user.click(screen.getByRole('button',{name:'Riscalda'}));await user.click(screen.getByRole('button',{name:'Esegui trasformazione'}));expect(loadProgress().day16Lab?.history).toEqual([0]);await user.click(screen.getByRole('button',{name:'Annulla ultima operazione'}));expect(loadProgress().day16Lab?.history).toEqual([])
 await user.click(screen.getByRole('button',{name:'Aggiungi una dose di Essenza lunare'}));await user.click(screen.getByRole('button',{name:'Aggiungi una dose di Polvere solare'}));await user.click(screen.getByRole('button',{name:'Riscalda'}));await user.click(screen.getByRole('button',{name:'Esegui trasformazione'}));await user.click(screen.getByRole('button',{name:'Ripristina laboratorio'}));let dialog=screen.getByRole('dialog',{name:'Ripristinare il laboratorio?'});await user.click(within(dialog).getByRole('button',{name:'Annulla'}));expect(loadProgress().day16Lab?.history).toEqual([0]);await user.click(screen.getByRole('button',{name:'Ripristina laboratorio'}));dialog=screen.getByRole('dialog',{name:'Ripristinare il laboratorio?'});await user.click(within(dialog).getByRole('button',{name:'Ripristina'}));expect(loadProgress().day16Lab?.history).toEqual([])
})
