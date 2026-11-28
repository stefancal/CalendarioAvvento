// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DayPanel } from '../components/Game'
import { day13 } from '../content/day13'
import { emptyProgress } from '../game/progress'
afterEach(()=>{cleanup();Reflect.deleteProperty(HTMLDialogElement.prototype,'showModal');Reflect.deleteProperty(HTMLDialogElement.prototype,'close')})
it('conserva il codice digitato mentre si esaminano i reperti',async()=>{
 Object.defineProperty(HTMLDialogElement.prototype,'showModal',{configurable:true,value:function(this:HTMLDialogElement){this.setAttribute('open','')}})
 Object.defineProperty(HTMLDialogElement.prototype,'close',{configurable:true,value:function(this:HTMLDialogElement){this.removeAttribute('open');this.dispatchEvent(new Event('close'))}})
 const user=userEvent.setup();render(<DayPanel day={day13} progress={emptyProgress()} update={()=>{}}/>);const input=screen.getByLabelText('Coordinata a quattro cifre') as HTMLInputElement;await user.type(input,'12')
 await user.click(screen.getByRole('button',{name:'Esamina Carta celeste'}));await user.click(screen.getByRole('button',{name:'Ingrandisci +'}));expect(screen.getByText('125%')).toBeTruthy();fireEvent.error(screen.getByAltText(/Carta celeste/i));expect(screen.getByText(/Stelle grandi vuote/).className).toContain('evidence-preserve-lines');await user.click(screen.getByRole('button',{name:'Chiudi documento'}));expect(input.value).toBe('12')
})
