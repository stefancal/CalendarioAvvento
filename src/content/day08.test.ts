import { describe, expect, it } from 'vitest'
import { day08 } from './day08'
import { items } from './items'
import { assetManifest } from './assets'
import { completeDay, earnedDays, itemState, revealHint, validateAnswer } from '../game/engine'
import { emptyProgress, parseProgress } from '../game/progress'

describe('Giorno 8', () => {
  if (day08.status !== 'ready') throw new Error('Giorno 8 non pronto')
  const day = day08
  it('ricostruisce il codice dai testi dei tre reperti', () => {
    const telegrams = day.documents.find(d => d.id === 'telegrams')!.text
    const records = [...telegrams.matchAll(/(T-\d\d), ricevuto (\d\d:\d\d), ([a-z ]+), (SERVIZIO|PROVA)/g)].map(m => ({id:m[1], time:m[2], pulses:m[3].split(' ').map(p => p === 'punto' ? '.' : '-').join(''), stamp:m[4]}))
    expect(records).toHaveLength(5)
    expect(records.filter(r => r.stamp === 'PROVA').map(r => r.id)).toEqual(['T-05'])
    const service = records.filter(r => r.stamp === 'SERVIZIO').sort((a,b) => a.time.localeCompare(b.time))
    expect(service.map(r => r.id)).toEqual(['T-02','T-04','T-01','T-03'])
    const decoder = day.documents.find(d => d.id === 'decoder')!.text
    const codes = new Map([...decoder.matchAll(/(\d) ([.-]{5})/g)].map(m => [m[2], m[1]]))
    expect(codes.size).toBe(10)
    expect(service.map(r => codes.get(r.pulses))).toEqual(['4','8','2','6'])
    const protocol = day.documents.find(d => d.id === 'protocol')!.text
    expect(protocol).toContain('Escludere le trasmissioni di PROVA')
    expect(protocol).toContain('secondo l’ora di ricezione')
    expect(assetManifest.scenes?.[8]).toContain('/day-08/scene.png')
    for (const id of ['telegrams','decoder','protocol']) expect(assetManifest.documents[8]?.[id]).toContain(`/day-08/${id}.png`)
    expect(assetManifest.items['cabin-token'].image).toContain('/day-08/token.png')
  })
  it('consente tentativi, assegna una sola ricompensa e conserva diario e indizio', () => {
    const token = items.find(i => i.id === 'cabin-token')!
    const photo = items.find(i => i.id === 'recovered-photo')!
    let progress = {...emptyProgress(), completedDayIds:[1, 7]}
    expect(itemState(token, progress.completedDayIds)).toBe('undiscovered')
    for (const answer of ['4820','0000','482','48260']) {
      expect(validateAnswer(day.puzzle, answer)).toBe(false)
      expect(completeDay(progress, day, answer)).toBe(progress)
    }
    progress = completeDay(revealHint(progress, day), day, '4826')
    expect(completeDay(progress, day, '4826')).toBe(progress)
    const restored = parseProgress(JSON.stringify(progress))!
    expect(restored.completedDayIds).toEqual([1,7,8])
    expect(restored.revealedHintDayIds).toEqual([8])
    expect(itemState(token, restored.completedDayIds)).toBe('active')
    expect(itemState(photo, restored.completedDayIds)).toBe('active')
    expect(earnedDays([day], restored)).toEqual([day])
    expect(day.diarySections?.at(-1)).toEqual({type:'narration', text:day.success})
    expect(day.hintTitle).toBe('Il sussurro dei fili')
  })
})
