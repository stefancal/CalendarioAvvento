import config from './day10-config.json'
export const pool = config.pool
export const slots = config.slots
export type GearState = (number | null)[]
export type GearProgress = { history: GearState[]; cursor: number }
export const emptyGears = (): GearState => [null,null,null,null,null,null]
export const emptyGearProgress = (): GearProgress => ({history:[emptyGears()],cursor:0})
export function validState(v: unknown): v is GearState {
 return Array.isArray(v) && v.length === 6 && v.every(x => x === null || (typeof x === 'number' && pool.includes(x))) && new Set(v.filter(x=>x!==null)).size === v.filter(x=>x!==null).length
}
export function validGearProgress(v: unknown): v is GearProgress {
 if (!v || typeof v !== 'object') return false
 const p = v as GearProgress
 if (!Array.isArray(p.history) || !p.history.length || !Number.isInteger(p.cursor) || p.cursor < 0 || p.cursor >= p.history.length || !p.history.every(validState)) return false
 if (p.history[0].some(x=>x!==null)) return false
 return p.history.every((s,i) => i===0 || s.filter((x,j)=>x!==p.history[i-1][j]).length===1)
}
export function putGear(s: GearState, index: number, gear: number | null): GearState | null {
 if (!validState(s) || !Number.isInteger(index) || index<0 || index>=6 || (gear!==null && (!pool.includes(gear) || s.includes(gear)))) return null
 if (s[index]===gear) return null
 const next=[...s]; next[index]=gear; return next
}
export function recordGear(p:GearProgress, s:GearState):GearProgress { return {history:[...p.history.slice(0,p.cursor+1),s],cursor:p.cursor+1} }
export function inspect(s: GearState) {
 if (!validState(s) || s.some(x=>x===null)) return {complete:false,meshes:[] as number[],solved:false}
 const [a,b,c,d,e,f]=s as number[]
 const differences=[20+a-60,b+c-72,d+e-60,f+28-60]
 return {complete:true,meshes:differences,solved:differences.every(x=>x===0) && 49*20*b*d*f===66*a*c*e*28}
}
