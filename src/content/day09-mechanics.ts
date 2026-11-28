import { route } from './day09-route'
export { route } from './day09-route'
export type State = number[]
export type Action = 'A'|'B'|'C'|'D'|'E'|'F'|'G'|'H'|'S1'|'S2'
export const actions: Action[] = ['A','B','C','D','E','F','G','H','S1','S2']
export const initial = [1,1,1,1,1,3,1,3,0,0]

export const maxMoves = 24
export const coupledActions: Action[] = ['A','B','C','D']
export function leverCounts(history: Action[]): number[] { return coupledActions.map(a => Math.min(2, history.filter(x => x === a).length)) }
export function challengeSolved(s: State, history: Action[]): boolean { return solved(s) && leverCounts(history).every(n => n === 2) }
const dirs = ['N','E','S','W']
export function apply(s: State, action: Action): State | null {
 const n = [...s]; const turn = (i:number, amount:number) => { n[i] = (n[i] + amount + 4) % 4 }
 switch(action) {
 case 'A': turn(0,1); turn(3,1); break; case 'D': turn(3,1); turn(0,-1); break
 case 'B': turn(1,1); turn(2,1); break; case 'C': turn(2,1); turn(1,-1); break
 case 'E': turn(4,1); break; case 'F': turn(5,1); break; case 'G': turn(6,1); break
 case 'H': if (!n[8]) return null; turn(7,1); break
 case 'S1': n[8] = 1-n[8]; break; case 'S2': n[9] = 1-n[9]; break
 }
 return n
}
export function ports(cell: typeof route[number], s: State): string[] {
 if (cell.slider && !s[cell.slider === 'S1' ? 8 : 9]) return []
 const idx = cell.control ? actions.indexOf(cell.control as Action) : -1
 return cell.ports.map(p => dirs[(dirs.indexOf(p) + (idx < 0 ? 0 : s[idx])) % 4])
}
export function solved(s: State): boolean {
 if (!s[8] || !s[9]) return false
 let row = 0, col = 0, incoming = 'W'
 const seen = new Set<string>()
 while (true) {
  const key = `${row},${col}`; if (seen.has(key)) return false; seen.add(key)
  const cell = route.find(c => c.row === row && c.col === col); if (!cell) return false
  const p = ports(cell,s); if (!p.includes(incoming) || p.length !== 2) return false
  const out = p.find(x => x !== incoming); if (!out) return false
  if (row === 6 && col === 0 && out === 'W') return true
  const i = dirs.indexOf(out); row += [-1,0,1,0][i]; col += [0,1,0,-1][i]; incoming = dirs[(i+2)%4]
 }
}
export type BoardProgress = { actions: Action[]; cursor: number }
export function validBoard(v: unknown): v is BoardProgress {
 if (!v || typeof v !== 'object') return false
 const p = v as BoardProgress
 if (!Array.isArray(p.actions) || p.actions.length > maxMoves || !Number.isInteger(p.cursor) || p.cursor < 0 || p.cursor > p.actions.length) return false
 let s = initial
 const previous: Action[] = []
 for (const a of p.actions) { if (!actions.includes(a) || challengeSolved(s, previous)) return false; const next = apply(s,a); if (!next) return false; s = next; previous.push(a) }
 return true
}
export function stateAt(p: BoardProgress): State { return p.actions.slice(0,p.cursor).reduce((s,a) => apply(s,a)!, initial) }
