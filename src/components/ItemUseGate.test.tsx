// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { ItemUseGate } from './ItemUseGate'
import { Inventory } from './Game'
import { itemUses } from '../content/itemUses'
import { items } from '../content/items'
import { emptyProgress } from '../game/progress'

afterEach(() => {cleanup();Reflect.deleteProperty(HTMLDialogElement.prototype,'showModal');Reflect.deleteProperty(HTMLDialogElement.prototype,'close')})
it('permette scelta esplicita, errore neutro e consultazione dell’oggetto custodito', () => {
 Object.defineProperty(HTMLDialogElement.prototype,'showModal',{configurable:true,value:function(this:HTMLDialogElement){this.setAttribute('open','')}})
 Object.defineProperty(HTMLDialogElement.prototype,'close',{configurable:true,value:function(this:HTMLDialogElement){this.removeAttribute('open');this.dispatchEvent(new Event('close'))}})
 function Harness() { const [p,setP]=useState({...emptyProgress(),completedDayIds:[1,2]});return <><ItemUseGate use={itemUses[0]} items={items} progress={p} update={setP}/><Inventory items={items} completed={p.completedDayIds} progress={p}/></> }
 render(<Harness/>)
 expect(screen.queryByRole('radio',{name:'Chiave 24'})).toBeNull()
 expect((screen.getByRole('button',{name:'Usa oggetto'}) as HTMLButtonElement).disabled).toBe(true)
 fireEvent.click(screen.getByRole('radio',{name:'Biglietto 046'}));fireEvent.click(screen.getByRole('button',{name:'Usa oggetto'}))
 expect(screen.getByText('Qui questo oggetto non sembra servire.')).toBeTruthy()
 fireEvent.click(screen.getByRole('radio',{name:'Tessera metallica 24'}));fireEvent.click(screen.getByRole('button',{name:'Usa oggetto'}))
 expect(screen.getByRole('heading',{name:'Oggetti custoditi'})).toBeTruthy()
 fireEvent.click(screen.getByRole('button',{name:/Tessera metallica 24/}))
 expect(screen.getByRole('heading',{name:'Tessera metallica 24'})).toBeTruthy()
 expect(screen.getByRole('button',{name:'Apri immagine di Tessera metallica 24'})).toBeTruthy()
 fireEvent.click(screen.getByRole('button',{name:'Apri immagine di Tessera metallica 24'}))
 fireEvent.click(screen.getByRole('button',{name:'Ingrandisci +'}));expect(screen.getByText('125%')).toBeTruthy()
 fireEvent.click(screen.getByRole('button',{name:'Chiudi documento'}))
})
it('indica la giornata necessaria quando manca il gettone e lo rende disponibile dopo averlo ottenuto', () => {
 const progress = {...emptyProgress(), completedDayIds:[1]}
 const view = render(<ItemUseGate use={itemUses[2]} items={items} progress={progress} update={() => {}}/>)
 expect(screen.getByText(/completa la giornata 8/)).toBeTruthy()
 expect(screen.queryByRole('radio',{name:'Tessera metallica 24'})).toBeNull()
 expect(screen.queryByRole('button',{name:'Usa oggetto'})).toBeNull()
 view.rerender(<ItemUseGate use={itemUses[2]} items={items} progress={{...progress,completedDayIds:[1,8]}} update={() => {}}/>)
 expect(screen.getByRole('radio',{name:'Gettone della cabina'})).toBeTruthy()
})
