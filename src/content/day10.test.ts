import { describe, expect, it } from 'vitest'
import { emptyGearProgress, emptyGears, inspect, pool, putGear, recordGear, validGearProgress, validState } from './day10-mechanics'
import { emptyProgress, parseProgress } from '../game/progress'
describe('trasmissione del giorno 10',()=>{
 it('valida ruote, geometria e rapporto esatto',()=>{
  expect(inspect(emptyGears()).complete).toBe(false)
  expect(validState([40,40,null,null,null,null])).toBe(false)
  expect(inspect([40,44,28,36,24,20]).meshes[3]).toBeLessThan(0)
  expect(inspect([40,44,28,36,24,48]).meshes[3]).toBeGreaterThan(0)
  expect(inspect([40,24,48,32,28,20]).solved).toBe(false)
  const wrong=[40,20,52,24,36,32]; expect(inspect(wrong).complete).toBe(true); expect(inspect(wrong).meshes.every(x=>x===0)).toBe(true); expect(inspect(wrong).solved).toBe(false)
  expect(inspect([40,44,28,36,24,32]).solved).toBe(true)
 })
 it('preserva storia e progressi, rifiutando dati malformati',()=>{
  const start=emptyGearProgress(); const first=recordGear(start,putGear(start.history[0],0,40)!); const second=recordGear(first,putGear(first.history[1],1,44)!)
  expect(putGear(second.history[2],2,40)).toBeNull()
  const undo={...second,cursor:1}; expect(undo.history[undo.cursor]).toEqual([40,null,null,null,null,null])
  const branch=recordGear(undo,putGear(undo.history[1],1,24)!); expect(branch.history).toHaveLength(3); expect(validGearProgress(branch)).toBe(true)
  expect(validGearProgress({history:[emptyGears(),[40,44,null,null,null,null]],cursor:1})).toBe(false)
  expect(parseProgress(JSON.stringify({...emptyProgress(),day10Gears:branch}))?.day10Gears).toEqual(branch)
  expect(parseProgress(JSON.stringify({...emptyProgress(),day10Gears:{history:[[...pool]],cursor:0}}))).toBeNull()
 })
})
