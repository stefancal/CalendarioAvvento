// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import App from './App'
import { emptyProgress, loadProgress, STORAGE_KEY } from './game/progress'

beforeEach(() => {
  localStorage.clear(); vi.useFakeTimers({toFake:['Date']}); vi.setSystemTime(new Date('2026-12-09T12:00:00Z'))
  Object.defineProperty(HTMLDialogElement.prototype,'showModal',{configurable:true,value:function(this:HTMLDialogElement){this.setAttribute('open','')}})
  Object.defineProperty(HTMLDialogElement.prototype,'close',{configurable:true,value:function(this:HTMLDialogElement){this.removeAttribute('open');this.dispatchEvent(new Event('close'))}})
})
it('importa dopo conferma un backup con utilizzi e resetta senza inventarli', async () => {
  window.history.replaceState(null,'','#/calendario')
  const {container}=render(<App/>)
  fireEvent.click(screen.getByRole('button',{name:'Backup progressi'}))
  const progress={...emptyProgress(),version:2,completedDayIds:[1,2],completedItemUseIds:['U-T01'],revealedHintDayIds:[1]}
  fireEvent.change(container.querySelector('input[type=file]')!,{target:{files:[{text:async()=>JSON.stringify(progress)}]}})
  const dialog=await screen.findByRole('dialog',{name:'Importare il backup?'})
  fireEvent.click(within(dialog).getByRole('button',{name:'Importa backup'}))
  expect(loadProgress()).toEqual(progress)
  fireEvent.click(screen.getByRole('button',{name:'Cancella progressi'}))
  fireEvent.click(within(screen.getByRole('dialog',{name:'Cancellare i progressi?'})).getByRole('button',{name:'Cancella progressi'}))
  expect(loadProgress()).toEqual(emptyProgress())
})
it('esporta un backup che conserva gli utilizzi registrati', async () => {
  window.history.replaceState(null,'','#/calendario')
  const progress={...emptyProgress(),version:2,completedDayIds:[1,2],completedItemUseIds:['U-T01']}
  localStorage.setItem(STORAGE_KEY,JSON.stringify(progress))
  const create=vi.fn(()=>'blob:test')
  Object.defineProperty(URL,'createObjectURL',{configurable:true,value:create})
  Object.defineProperty(URL,'revokeObjectURL',{configurable:true,value:vi.fn()})
  vi.spyOn(HTMLAnchorElement.prototype,'click').mockImplementation(()=>{})
  render(<App/>);fireEvent.click(screen.getByRole('button',{name:'Backup progressi'}));fireEvent.click(screen.getByRole('button',{name:'Esporta JSON'}))
  const blob=(create.mock.calls[0] as unknown as [Blob])[0]
  const raw=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=()=>reject(reader.error);reader.readAsText(blob)})
  expect(JSON.parse(raw)).toEqual(progress)
  Reflect.deleteProperty(URL,'createObjectURL');Reflect.deleteProperty(URL,'revokeObjectURL');vi.restoreAllMocks()
})
afterEach(() => {cleanup();vi.useRealTimers();Reflect.deleteProperty(HTMLDialogElement.prototype,'showModal');Reflect.deleteProperty(HTMLDialogElement.prototype,'close')})
it.each([
  [3,[1,2],'Tessera metallica 24','U-T01'],
  [6,[1,2,3,4,5],'Chiave 24','U-C01'],
  [9,[1,2,3,4,5,6,7,8],'Gettone della cabina','U-G01'],
] as const)('giorno %i richiede una scelta, la ripristina e riapre le giornate storiche', (day, completed, item, id) => {
  localStorage.setItem(STORAGE_KEY,JSON.stringify({...emptyProgress(),completedDayIds:completed}))
  window.history.replaceState(null,'',`#/day/${String(day).padStart(2,'0')}`)
  let view=render(<App/>)
  expect(screen.getByRole('button',{name:'Usa oggetto'})).toBeTruthy()
  expect(screen.queryByRole('heading',{name:'La tua soluzione'})).toBeNull()
  view.unmount()
  view=render(<App/>)
  fireEvent.click(screen.getByRole('radio',{name:item}));fireEvent.click(screen.getByRole('button',{name:'Usa oggetto'}))
  expect(loadProgress().completedItemUseIds).toContain(id)
  expect(screen.getByRole('heading',{name:'La tua soluzione'})).toBeTruthy()
  view.unmount(); view=render(<App/>)
  expect(screen.queryByRole('button',{name:'Usa oggetto'})).toBeNull()
  expect(screen.getByRole('heading',{name:'La tua soluzione'})).toBeTruthy()
  view.unmount()
  localStorage.setItem(STORAGE_KEY,JSON.stringify({...emptyProgress(),completedDayIds:[...completed,day]}))
  render(<App/>)
  expect(screen.queryByRole('button',{name:'Usa oggetto'})).toBeNull()
  expect(within(document.querySelector('.day-page:not([hidden])') as HTMLElement).getByText('Tappa completata')).toBeTruthy()
  expect(loadProgress().completedItemUseIds).toBeUndefined()
})
