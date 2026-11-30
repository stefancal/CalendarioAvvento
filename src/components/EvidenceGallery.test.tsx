// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { EvidenceGallery } from './EvidenceGallery'
import { day02 } from '../content/day02'
import { day01 } from '../content/day01'
import { day03 } from '../content/day03'
import { day04 } from '../content/day04'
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
it('rende consultabili i tre reperti del giorno 1 anche senza immagini', () => {
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {configurable:true, value: function(this: HTMLDialogElement) { this.setAttribute('open', '') }})
  if (day01.status !== 'ready') throw Error('draft')
  render(<EvidenceGallery day={1} documents={day01.documents}/> )
  fireEvent.click(screen.getByRole('button', {name:'Esamina Lettera del Controllore'}))
  fireEvent.error(screen.getByAltText('Lettera del Controllore'))
  expect(screen.getByText(/Ben pochi ricordano/).closest('.evidence-transcript')).not.toBeNull()
  fireEvent.click(screen.getByRole('button', {name:'Successivo'}))
  fireEvent.error(screen.getByAltText('Biglietto ferroviario'))
  expect(screen.getByText(/Stazione Centrale → Terminale 24/).closest('.evidence-transcript')).not.toBeNull()
  fireEvent.click(screen.getByRole('button', {name:'Successivo'}))
  fireEvent.error(screen.getByAltText('Registro ferroviario del 1976'))
  expect(screen.getByText(/035 \| 6 · 10/).closest('.evidence-transcript')).not.toBeNull()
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
it('nasconde la trascrizione visiva e la mostra se manca l’immagine',()=>{
 Object.defineProperty(HTMLDialogElement.prototype,'showModal',{configurable:true,value:function(this:HTMLDialogElement){this.setAttribute('open','')}})
 render(<EvidenceGallery day={24} documents={[{id:'doc',title:'Documento',text:'Testo accessibile',src:'/doc.png',fallbackText:true}]}/>);fireEvent.click(screen.getByRole('button',{name:'Esamina Documento'}))
 expect(screen.queryByText('Leggi la trascrizione')).toBeNull();expect(screen.getByText('Testo accessibile').className).toBe('evidence-screenreader-transcript')
 fireEvent.error(screen.getByAltText('Documento'));expect(screen.getByText('Testo accessibile').closest('.evidence-transcript')).not.toBeNull()
})
it('mantiene il centro del documento durante ingrandimento e riduzione', () => {
 Object.defineProperty(HTMLDialogElement.prototype,'showModal',{configurable:true,value:function(this:HTMLDialogElement){this.setAttribute('open','')}})
 render(<EvidenceGallery day={24} documents={[{id:'doc',title:'Documento',text:'Testo',src:'/doc.png',fallbackText:true}]}/> )
 fireEvent.click(screen.getByRole('button',{name:'Esamina Documento'}))
 const area=screen.getByLabelText('Immagine del reperto, scorri per esplorare')
 const scale=()=>parseFloat((area.querySelector('.evidence-full') as HTMLElement).style.width)/100
 Object.defineProperties(area,{clientWidth:{get:()=>200},clientHeight:{get:()=>200},scrollWidth:{get:()=>400*scale()},scrollHeight:{get:()=>800*scale()}})
 area.scrollLeft=100; area.scrollTop=300
 fireEvent.click(screen.getByRole('button',{name:'Ingrandisci +'}))
 expect(area.scrollLeft).toBe(150); expect(area.scrollTop).toBe(400)
 fireEvent.click(screen.getByRole('button',{name:/Riduci/}))
 expect(area.scrollLeft).toBe(100); expect(area.scrollTop).toBe(300)
})
it('mantiene le annotazioni dei reperti visibili e accessibili anche con zoom e immagine mancante', () => {
 Object.defineProperty(HTMLDialogElement.prototype,'showModal',{configurable:true,value:function(this:HTMLDialogElement){this.setAttribute('open','')}})
 if (day01.status !== 'ready' || day02.status !== 'ready' || day03.status !== 'ready' || day04.status !== 'ready') throw Error('Contenuto non disponibile')
 const docs = [day01.documents[1], day01.documents[2], day02.documents[0], day03.documents[2], day04.documents[1]]
 render(<EvidenceGallery day={1} documents={docs}/>)
 const checks = ['Sul retro, una recente annotazione', 'Errata corrige — Registro di servizio: il sigillo della riga 034 è 1232, anziché 1212.', 'fanno fede gli orari scritti', 'La grafia delle firme è deteriorata', 'Il contatto di sicurezza G è attivo se e solo se entrambi i contatti A e F sono alimentati.']
 fireEvent.click(screen.getByRole('button',{name:'Esamina Biglietto ferroviario'}))
 for (const [i, text] of checks.entries()) {
   const annotation = screen.getByText((_, element) => element?.className === 'evidence-description' && !!element.textContent?.includes(text))
   expect(annotation.closest('.evidence-scroll')).toBeNull()
   fireEvent.click(screen.getByRole('button',{name:'Ingrandisci +'}))
   expect(annotation.isConnected).toBe(true)
   if (i === 1) {
     fireEvent.error(screen.getByAltText('Registro ferroviario del 1976'))
     expect(screen.getByText(/034 \| 12 · 1 · 8 · 4 · 7 · 20 \| 1212/).closest('.evidence-transcript')).not.toBeNull()
     expect(annotation.textContent).toContain('1232')
   }
   if (i < checks.length - 1) fireEvent.click(screen.getByRole('button',{name:'Successivo'}))
 }
})
