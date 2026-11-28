import { describe, expect, it } from 'vitest'
import { day07 } from './day07'
import { items } from './items'
import { completeDay, earnedDays, itemState, revealHint, validateAnswer } from '../game/engine'
import { emptyProgress, parseProgress } from '../game/progress'
import { assetManifest } from './assets'

describe('Giorno 7', () => {
  if (day07.status !== 'ready') throw new Error('Giorno 7 non pronto')
  const day = day07
  it('conserva gli indizi distinti e il loro ordine cronologico', () => {
    const photos = day.documents.find(d => d.id === 'photos')!.text
    const catalog = day.documents.find(d => d.id === 'catalog')!.text
    const negative = day.documents.find(d => d.id === 'negatives')!.text
    expect(photos).toContain('FOTO 041: cabina dei segnali, targhetta 1')
    expect(negative).toContain('reperto 041: la cabina dei segnali reca una targhetta con la cifra 4')
    const rows = [['041','23:18'], ['042','23:05'], ['043','23:24'], ['044','23:12']]
    rows.forEach(([id, time]) => expect(catalog).toContain(`FOTO ${id}: ${time}`))
    expect([...rows].sort((a,b) => a[1].localeCompare(b[1])).map(row => row[0])).toEqual(['042','044','041','043'])
    expect(day.documents.map(d => d.id)).toEqual(['photos','catalog','negatives'])
    expect(assetManifest.scenes?.[7]).toContain('/day-07/scene.png')
    for (const id of ['photos','catalog','negatives']) expect(assetManifest.documents[7]?.[id]).toContain(`/day-07/${id}.png`)
    expect(assetManifest.items['recovered-photo'].image).toContain('/day-07/photo.png')
  })
  it('accetta solo il codice corretto e conserva ricompensa, diario e indizio', () => {
    const item = items.find(i => i.id === 'recovered-photo')!
    let progress = {...emptyProgress(), completedDayIds:[1, 6]}
    expect(itemState(item, progress.completedDayIds)).toBe('undiscovered')
    for (const answer of ['2719', '0000', '274', '27490']) {
      expect(validateAnswer(day.puzzle, answer)).toBe(false)
      expect(completeDay(progress, day, answer)).toBe(progress)
    }
    progress = completeDay(revealHint(progress, day), day, '2749')
    expect(completeDay(progress, day, '2749')).toBe(progress)
    const restored = parseProgress(JSON.stringify(progress))!
    expect(restored.completedDayIds).toEqual([1,6,7])
    expect(restored.revealedHintDayIds).toEqual([7])
    expect(itemState(item, restored.completedDayIds)).toBe('active')
    expect(earnedDays([day], restored)).toEqual([day])
    expect(day.diarySections?.at(-1)).toEqual({type:'narration', text:day.success})
    expect(day.hintTitle).toBe('La memoria della luce')
    expect(day.hint).toContain('cerca l’ombra sulla pellicola salvata.')
  })
})
