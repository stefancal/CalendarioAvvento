import { describe, expect, it } from 'vitest'
import { candidates, checkAnswer, ids, newSession, outcome, validPans, validSession, weigh } from './day11-mechanics'
import type { Hypothesis, ScaleSession } from './day11-mechanics'
import { emptyProgress, parseProgress } from '../game/progress'
const secret:Hypothesis={id:'A',delta:1}
function session():ScaleSession{return {secret,history:[],left:[],right:[]}}
function put(p:ScaleSession,left:string,right:string){return weigh({...p,left:[...left],right:[...right]})!}
describe('bilancia del giorno 11',()=>{
 it('calcola correttamente i tre esiti e rifiuta pesate illegali',()=>{
  expect(outcome(secret,['A'],['B'])).toBe(1);expect(outcome({id:'A',delta:-1},['A'],['B'])).toBe(-1);expect(outcome(secret,['B'],['C'])).toBe(0)
  expect(validPans([],[])).toBe(false);expect(validPans(['A'],['A'])).toBe(false);expect(validPans(['A','B'],['C'])).toBe(false);expect(validPans(ids.slice(0,6),ids.slice(4,10))).toBe(false)
  expect(weigh({...session(),left:['A'],right:[]})).toBeNull()
 })
 it('richiede una deduzione unica, non una risposta fortunata',()=>{
  let p=put(session(),'ABCD','EFGH');expect(checkAnswer(p,secret)).toBe(false);expect(candidates(p.history).length).toBeGreaterThan(1)
  p=put(p,'ABEF','CDGH');p=put(p,'AC','BD');expect(candidates(p.history)).toEqual([secret]);expect(checkAnswer(p,secret)).toBe(true);expect(checkAnswer(p,{id:'A',delta:-1})).toBe(false);expect(weigh({...p,left:['A'],right:['B']})).toBeNull()
 })
 it('conserva segreto, piatti e storico e rifiuta dati incoerenti',()=>{
  const p=put(session(),'ABCD','EFGH');const staged={...p,left:['A'],right:['J']};expect(validSession(staged)).toBe(true);expect(parseProgress(JSON.stringify({...emptyProgress(),day11Scale:staged}))?.day11Scale).toEqual(staged)
  expect(validSession({...p,history:[{...p.history[0],outcome:0}]})).toBe(false);expect(validSession({...p,left:['A'],right:['A']})).toBe(false);expect(parseProgress(JSON.stringify({...emptyProgress(),day11Scale:{...p,secret:{id:'Z',delta:1}}}))).toBeNull()
  const reset=newSession();expect(validSession(reset)).toBe(true);expect(reset.history).toEqual([]);expect(reset.left).toEqual([]);expect(reset.right).toEqual([])
 })
})
