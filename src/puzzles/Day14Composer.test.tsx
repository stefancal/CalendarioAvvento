// @vitest-environment jsdom
import { afterEach,expect,it } from 'vitest'
import { cleanup,render,screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { DayPanel } from '../components/Game'
import { day14 } from '../content/day14'
import { emptyProgress,parseProgress } from '../game/progress'
import type { Progress } from '../game/progress'
afterEach(cleanup)
it('compone con le tessere, rimuove una tessera e conserva la bozza',async()=>{
 function Harness(){const [p,setP]=useState<Progress>(emptyProgress);return <><DayPanel day={day14} progress={p} update={setP}/><output data-testid="backup">{JSON.stringify(p)}</output></>}
 const user=userEvent.setup();const view=render(<Harness/>);await user.click(screen.getAllByText('Scrivi con la tastiera')[0]);await user.click(screen.getByRole('button',{name:'Aggiungi TA alla prima memoria'}));await user.click(screen.getByRole('button',{name:'Aggiungi TA alla prima memoria'}));await user.click(screen.getByRole('button',{name:'Rimuovi TA, posizione 1, prima memoria'}));expect((screen.getByLabelText('Scrivi prima memoria') as HTMLTextAreaElement).value).toBe('TA')
 await user.click(screen.getByRole('region',{name:'Seconda memoria'}));await user.click(screen.getByRole('button',{name:'Aggiungi EL alla seconda memoria'}));const stored=parseProgress(screen.getByTestId('backup').textContent!);expect(stored?.day14Memory).toEqual({first:'TA',second:'EL'});await user.click(screen.getByRole('button',{name:'Svuota entrambe'}));expect((screen.getByLabelText('Scrivi prima memoria') as HTMLTextAreaElement).value).toBe('');view.unmount()
})
it('consente la risposta testuale e completa solo con entrambe le righe',async()=>{
 function Harness(){const [p,setP]=useState<Progress>(emptyProgress);return <DayPanel day={day14} progress={p} update={setP}/>}
 const user=userEvent.setup();render(<Harness/>);for(const summary of screen.getAllByText('Scrivi con la tastiera'))await user.click(summary);await user.type(screen.getByLabelText('Scrivi prima memoria'),'su or mer sil ne dal');await user.type(screen.getByLabelText('Scrivi seconda memoria'),'TA EL NUR VEK');await user.click(screen.getByRole('button',{name:'Verifica entrambe le memorie'}));expect(screen.queryByText('Tappa completata')).toBeNull();await user.clear(screen.getByLabelText('Scrivi seconda memoria'));await user.type(screen.getByLabelText('Scrivi seconda memoria'),'TA EL NUR SIL VEK');await user.click(screen.getByRole('button',{name:'Verifica entrambe le memorie'}));expect(screen.getByText('Tappa completata')).toBeTruthy()
})
import { loadProgress,saveProgress } from '../game/progress'
it('ripristina la bozza dopo la riapertura e conserva il testo esaminando un reperto',async()=>{
 localStorage.clear()
 Object.defineProperty(HTMLDialogElement.prototype,'showModal',{configurable:true,value:function(this:HTMLDialogElement){this.setAttribute('open','')}})
 Object.defineProperty(HTMLDialogElement.prototype,'close',{configurable:true,value:function(this:HTMLDialogElement){this.removeAttribute('open');this.dispatchEvent(new Event('close'))}})
 function Harness(){const [p,setP]=useState<Progress>(loadProgress);return <DayPanel day={day14} progress={p} update={next=>{setP(next);saveProgress(next)}}/>}
 const user=userEvent.setup();const view=render(<Harness/>);await user.click(screen.getAllByText('Scrivi con la tastiera')[0]);await user.type(screen.getByLabelText('Scrivi prima memoria'),'TA EL');view.unmount();render(<Harness/>);await user.click(screen.getAllByText('Scrivi con la tastiera')[0]);expect((screen.getByLabelText('Scrivi prima memoria') as HTMLTextAreaElement).value).toBe('TA EL');await user.click(screen.getByRole('button',{name:'Esamina Registro delle memorie'}));await user.click(screen.getByRole('button',{name:'Ingrandisci +'}));expect(screen.getByText('125%')).toBeTruthy();await user.click(screen.getByRole('button',{name:'Chiudi documento'}));expect((screen.getByLabelText('Scrivi prima memoria') as HTMLTextAreaElement).value).toBe('TA EL');Reflect.deleteProperty(HTMLDialogElement.prototype,'showModal');Reflect.deleteProperty(HTMLDialogElement.prototype,'close');localStorage.clear()
})
