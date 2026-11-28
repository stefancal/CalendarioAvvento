import { validLab } from '../content/day16-mechanics'
import type { LabProgress } from '../content/day16-mechanics'
import { validFrequencyDraft } from '../content/day15-mechanics'
import type { FrequencyDraft } from '../content/day15-mechanics'
import { validMemoryDraft } from '../content/day14-mechanics'
import type { MemoryDraft } from '../content/day14-mechanics'
import { validExpanded } from '../content/day09-expanded'
import type { ExpandedProgress } from '../content/day09-expanded'
import { validSession } from '../content/day11-mechanics'
import type { ScaleSession } from '../content/day11-mechanics'
import { validMulti } from '../content/day09-multi'
import type { MultiProgress } from '../content/day09-multi'
import { validMaze } from '../content/day09-maze'
import type { MazeProgress } from '../content/day09-maze'
import { validGearProgress } from '../content/day10-mechanics'
import type { GearProgress } from '../content/day10-mechanics'
import { validBoard } from '../content/day09-mechanics'
import type { BoardProgress } from '../content/day09-mechanics'
export const STORAGE_KEY = 'linea24.progress.v1'
export type Progress = { version: 1; completedDayIds: number[]; revealedHintDayIds: number[]; lastVisitedDay: number | null; day16Lab?: LabProgress; day15Frequencies?: FrequencyDraft; day14Memory?: MemoryDraft; day11Scale?: ScaleSession; day09Expanded?: ExpandedProgress; day09Multi?: MultiProgress; day09Maze?: MazeProgress; day09Board?: BoardProgress; day09Challenge?: BoardProgress; day10Gears?: GearProgress; switchStates?: Record<string, boolean[]> }
export const emptyProgress = (): Progress => ({ version: 1, completedDayIds: [], revealedHintDayIds: [], lastVisitedDay: null })
const validDay = (n: unknown): n is number => Number.isInteger(n) && (n as number) >= 1 && (n as number) <= 24
export function parseProgress(raw: string): Progress | null {
  try {
    const value: unknown = JSON.parse(raw)
    if (!value || typeof value !== 'object') return null
    const p = value as Record<string, unknown>
    if (p.version !== 1 || !Array.isArray(p.completedDayIds) || !p.completedDayIds.every(validDay) || !Array.isArray(p.revealedHintDayIds) || !p.revealedHintDayIds.every(validDay) || !(p.lastVisitedDay === null || validDay(p.lastVisitedDay))) return null
    if (p.day16Lab !== undefined && !validLab(p.day16Lab)) return null
    if (p.day15Frequencies !== undefined && !validFrequencyDraft(p.day15Frequencies)) return null
    if (p.day14Memory !== undefined && !validMemoryDraft(p.day14Memory)) return null
    if (p.day11Scale !== undefined && !validSession(p.day11Scale)) return null
    if (p.day09Expanded !== undefined && !validExpanded(p.day09Expanded)) return null
    if (p.day09Multi !== undefined && !validMulti(p.day09Multi)) return null
    if (p.day09Maze !== undefined && !validMaze(p.day09Maze)) return null
    if (p.day09Board !== undefined && !validBoard(p.day09Board)) return null
    if (p.day09Challenge !== undefined && !validBoard(p.day09Challenge)) return null
    if (p.day10Gears !== undefined && !validGearProgress(p.day10Gears)) return null
    let switchStates: Record<string, boolean[]> | undefined
    if (p.switchStates !== undefined) {
      if (!p.switchStates || typeof p.switchStates !== 'object' || Array.isArray(p.switchStates)) return null
      const entries = Object.entries(p.switchStates)
      if (!entries.every(([key, states]) => /^(?:[1-9]|1[0-9]|2[0-4])$/.test(key) && Array.isArray(states) && states.length === 8 && states.every(value => typeof value === 'boolean'))) return null
      switchStates = Object.fromEntries(entries.map(([key, states]) => [key, [...states as boolean[]]]))
    }
    return { version: 1, completedDayIds: [...new Set(p.completedDayIds as number[])], revealedHintDayIds: [...new Set(p.revealedHintDayIds as number[])], lastVisitedDay: p.lastVisitedDay as number | null, ...(switchStates ? {switchStates} : {}), ...(p.day16Lab ? {day16Lab: p.day16Lab as LabProgress} : {}), ...(p.day15Frequencies ? {day15Frequencies: p.day15Frequencies as FrequencyDraft} : {}), ...(p.day14Memory ? {day14Memory: p.day14Memory as MemoryDraft} : {}), ...(p.day11Scale ? {day11Scale: p.day11Scale as ScaleSession} : {}), ...(p.day09Expanded ? {day09Expanded: p.day09Expanded as ExpandedProgress} : {}), ...(p.day09Multi ? {day09Multi: p.day09Multi as MultiProgress} : {}), ...(p.day09Maze ? {day09Maze: p.day09Maze as MazeProgress} : {}), ...(p.day09Board ? {day09Board: p.day09Board as BoardProgress} : {}), ...(p.day09Challenge ? {day09Challenge: p.day09Challenge as BoardProgress} : {}), ...(p.day10Gears ? {day10Gears: p.day10Gears as GearProgress} : {}) }
  } catch { return null }
}
export function loadProgress(): Progress {
  try { const raw = localStorage.getItem(STORAGE_KEY); return raw ? parseProgress(raw) ?? emptyProgress() : emptyProgress() } catch { return emptyProgress() }
}
export function saveProgress(progress: Progress): boolean {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); return true } catch { return false }
}
