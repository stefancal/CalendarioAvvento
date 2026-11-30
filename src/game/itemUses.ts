import { itemUses, type ItemUse } from '../content/itemUses'
import type { InventoryItem } from './types'
import type { Progress } from './progress'

export function applyItemUse(progress:Progress, use:ItemUse, item:InventoryItem | undefined): Progress {
  if (!item || !itemUses.some(candidate => candidate.id === use.id && candidate.day === use.day && candidate.itemId === use.itemId) || item.id !== use.itemId || !progress.completedDayIds.includes(item.acquiredByDay) || progress.completedDayIds.includes(use.day) || progress.completedItemUseIds?.includes(use.id)) return progress
  return {...progress, version:2, completedItemUseIds:[...(progress.completedItemUseIds ?? []), use.id]}
}
export function itemInventoryState(item:InventoryItem, progress:Progress): 'undiscovered' | 'active' | 'exhausted' {
  if (!progress.completedDayIds.includes(item.acquiredByDay)) return 'undiscovered'
  const uses = itemUses.filter(use => use.itemId === item.id)
  return uses.length > 0 && uses.every(use => progress.completedItemUseIds?.includes(use.id)) ? 'exhausted' : 'active'
}
