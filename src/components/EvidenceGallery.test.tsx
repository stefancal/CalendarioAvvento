// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { EvidenceGallery } from './EvidenceGallery'
import { day02 } from '../content/day02'
afterEach(() => { cleanup(); Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal'); Reflect.deleteProperty(HTMLDialogElement.prototype, 'close') })
it('mostra i reperti testuali e permette di passare al successivo', () => {
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {configurable:true, value: function(this: HTMLDialogElement) { this.setAttribute('open', '') }})
  if (day02.status !== 'ready') throw Error('draft')
  render(<EvidenceGallery day={2} documents={day02.documents}/>)
  fireEvent.click(screen.getByRole('button', {name:'Esamina Registro degli orologi'}))
  fireEvent.error(screen.getByAltText('Registro degli orologi'))
  expect(screen.getByText(/Al segnale delle 21:00/)).toBeTruthy()
  fireEvent.click(screen.getByRole('button', {name:'Successivo'}))
  fireEvent.error(screen.getByAltText('Prospetto delle tratte'))
  expect(screen.getByText(/Tempi minimi di percorrenza/)).toBeTruthy()
})
it('cambia reperto con uno scorrimento orizzontale, senza interferire con zoom o scorrimento verticale',()=>{
 Object.defineProperty(HTMLDialogElement.prototype,'showModal',{configurable:true,value:function(this:HTMLDialogElement){this.setAttribute('open','')}})
 const docs=[{id:'a',title:'Primo',text:'Primo testo',src:'/a.png'}, {id:'b',title:'Secondo',text:'Secondo testo',src:'/b.png'}]
 render(<EvidenceGallery day={24} documents={docs}/>);fireEvent.click(screen.getByRole('button',{name:'Esamina Primo'}))
 const area=screen.getByLabelText('Immagine del reperto, scorri per esplorare')
 const swipe=(x1:number,y1:number,x2:number,y2:number)=>{fireEvent.touchStart(area,{touches:[{clientX:x1,clientY:y1}]});fireEvent.touchEnd(area,{touches:[],changedTouches:[{clientX:x2,clientY:y2}]})}
 swipe(250,150,245,40);expect(screen.getByRole('heading',{name:'Primo'})).toBeTruthy()
 swipe(250,150,100,155);expect(screen.getByRole('heading',{name:'Secondo'})).toBeTruthy()
 fireEvent.click(screen.getByRole('button',{name:'Ingrandisci +'}));swipe(100,150,250,150);expect(screen.getByRole('heading',{name:'Secondo'})).toBeTruthy()
 fireEvent.click(screen.getByRole('button',{name:/Riduci/}));swipe(100,150,250,150);expect(screen.getByRole('heading',{name:'Primo'})).toBeTruthy()
})
it('nasconde la trascrizione visiva se configurato e la mostra se manca l’immagine',()=>{
 Object.defineProperty(HTMLDialogElement.prototype,'showModal',{configurable:true,value:function(this:HTMLDialogElement){this.setAttribute('open','')}})
 render(<EvidenceGallery day={24} documents={[{id:'doc',title:'Documento',text:'Testo accessibile',src:'/doc.png',fallbackText:true,transcriptScreenReaderOnly:true}]}/>);fireEvent.click(screen.getByRole('button',{name:'Esamina Documento'}))
 expect(screen.queryByText('Leggi la trascrizione')).toBeNull();expect(screen.getByText('Testo accessibile').className).toBe('evidence-screenreader-transcript')
 fireEvent.error(screen.getByAltText('Documento'));expect(screen.getByText('Testo accessibile').closest('.evidence-transcript')).not.toBeNull()
})
