// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { itemUses } from '../content/itemUses'
import { items } from '../content/items'
import { applyItemUse, itemInventoryState } from './itemUses'
import { emptyProgress, loadProgress, MIGRATION_BACKUP_KEY, parseProgress, saveProgress, STORAGE_KEY } from './progress'
import { days } from '../content/days'

afterEach(() => { vi.unstubAllGlobals(); localStorage.clear() })
describe('utilizzo degli oggetti', () => {
  it('collega ogni bersaglio a un punto narrativo e a un oggetto acquisibile in precedenza', () => {
    for (const use of itemUses) {
      const day=days.find(day => day.day === use.day), item=items.find(item => item.id === use.itemId)
      expect(day?.status).toBe('ready')
      if (day?.status !== 'ready' || !item) throw Error('Configurazione incompleta')
      expect(day.intro.split(use.splitAt)).toHaveLength(2)
      expect(item.acquiredByDay).toBeLessThan(use.day)
      if (use.replace) expect(use.replace).toBe(use.splitAt)
    }
  })
  it('richiede acquisizione, oggetto corretto e registrazione intenzionale idempotente', () => {
    const use=itemUses[0], token=items.find(item => item.id === use.itemId)!, wrong=items.find(item => item.id === 'ticket-046')!
    const empty=emptyProgress()
    expect(itemInventoryState(token,empty)).toBe('undiscovered')
    expect(applyItemUse(empty,use,token)).toBe(empty)
    const progress={...empty,completedDayIds:[1,2]}
    expect(itemInventoryState(token,progress)).toBe('active')
    expect(applyItemUse(progress,use,wrong)).toBe(progress)
    const used=applyItemUse(progress,use,token)
    expect(used.completedItemUseIds).toEqual(['U-T01'])
    expect(itemInventoryState(token,used)).toBe('exhausted')
    expect(applyItemUse(used,use,token)).toBe(used)
    expect(applyItemUse({...progress,completedDayIds:[1,2,3]},use,token).completedItemUseIds).toBeUndefined()
  })
  it('registra gli usi senza archiviare gli oggetti con funzione ancora aperta', () => {
    let progress={...emptyProgress(),completedDayIds:[1,2,3,4,5,6,7,8]}
    for (const use of itemUses.slice(1)) {
      const eligible={...progress,completedDayIds:progress.completedDayIds.filter(day => day !== use.day)}
      const next=applyItemUse(eligible,use,items.find(item => item.id === use.itemId))
      expect(next.completedItemUseIds).toContain(use.id)
      progress={...next,completedDayIds:[1,2,3,4,5,6,7,8]}
    }
    for (const id of ['ticket-046','watch-37','recovered-photo']) expect(itemInventoryState(items.find(item => item.id === id)!,progress)).toBe('active')
  })
  it('migra il salvataggio solo dopo backup, conserva i campi e supporta export e import', () => {
    const old={...emptyProgress(),completedDayIds:[1,2],revealedHintDayIds:[1],lastVisitedDay:2,switchStates:{'4':[true,false,false,false,false,false,false,false]}}
    localStorage.setItem(STORAGE_KEY,JSON.stringify(old))
    const next=applyItemUse(loadProgress(),itemUses[0],items[0])
    expect(saveProgress(next)).toBe(true)
    expect(JSON.parse(localStorage.getItem(MIGRATION_BACKUP_KEY)!)).toEqual(old)
    expect(loadProgress()).toEqual(next)
    expect(parseProgress(JSON.stringify(next))).toEqual(next)
    expect(parseProgress(JSON.stringify(old))).toEqual(old)
    expect(parseProgress(JSON.stringify({...next,completedItemUseIds:[42]}))).toBeNull()
    expect(loadProgress().completedDayIds).toEqual([1,2])
  })
  it('non sovrascrive il progresso v1 se il backup di migrazione non può essere scritto', () => {
    const raw=JSON.stringify({...emptyProgress(),completedDayIds:[1,2]})
    vi.stubGlobal('localStorage',{getItem:(key:string)=>key === STORAGE_KEY ? raw : null,setItem:(key:string)=>{if(key === MIGRATION_BACKUP_KEY) throw Error('quota');throw Error('non deve scrivere')}})
    expect(saveProgress(applyItemUse(parseProgress(raw)!,itemUses[0],items[0]))).toBe(false)
  })
})
