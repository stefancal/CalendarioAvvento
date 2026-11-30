import { expect, it, vi } from 'vitest'
import worker from '../public/sw.js?raw'

it('usa la rete per le pagine del gioco e conserva solo il messaggio di assenza rete', async () => {
  const handlers:Record<string,(event: any)=>void> = {} // eslint-disable-line @typescript-eslint/no-explicit-any
  const self = {registration:{scope:'https://linea.example/'},addEventListener:(name:string,fn:(event: any)=>void) => {handlers[name]=fn},skipWaiting:vi.fn(),clients:{claim:vi.fn()}} // eslint-disable-line @typescript-eslint/no-explicit-any
  const cached = new Response('Pagina offline')
  const cache = {add:vi.fn(async () => undefined)}
  const caches = {open:vi.fn(async()=>cache),match:vi.fn(async()=>cached),keys:vi.fn(async()=>[]),delete:vi.fn()}
  const network = vi.fn(async()=>new Response('Pagina aggiornata'))
  new Function('self','caches','fetch','Response',worker)(self,caches,network,Response)
  let installation:Promise<unknown> = Promise.resolve()
  handlers.install({waitUntil:(promise:Promise<unknown>) => {installation=promise}})
  await installation
  expect(cache.add).toHaveBeenCalledWith('https://linea.example/offline.html')
  let response:Promise<Response> = Promise.resolve(new Response())
  const navigate = {request:{method:'GET',mode:'navigate',url:'https://linea.example/'},respondWith:(promise:Promise<Response>)=>{response=promise}}
  handlers.fetch(navigate)
  expect(await (await response).text()).toBe('Pagina aggiornata')
  network.mockRejectedValueOnce(new TypeError('offline'))
  handlers.fetch(navigate)
  expect(await (await response).text()).toBe('Pagina offline')
  const respondWith=vi.fn()
  handlers.fetch({request:{method:'GET',mode:'no-cors',url:'https://linea.example/assets/days/day-01/letter.png'},respondWith})
  expect(respondWith).not.toHaveBeenCalled()
})
