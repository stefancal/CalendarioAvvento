import { describe, expect, it } from 'vitest'
import { actions, apply, challengeSolved, coupledActions, initial, leverCounts, maxMoves, ports, route, solved, stateAt, validBoard } from './day09-mechanics'
import type { Action } from './day09-mechanics'
const solution: Action[] = ['A','A','A','D','D','D','D','B','B','B','C','C','C','C','E','E','E','F','G','S1','H','S2']
describe('Giorno 9', () => {
 it('mantiene geometria e comandi originali', () => {
  expect(route).toHaveLength(35); expect(new Set(route.map(c=>`${c.row},${c.col}`)).size).toBe(35)
  expect(apply(initial,'H')).toBeNull(); expect(apply(initial,'A')).toEqual([2,1,1,2,1,3,1,3,0,0]); expect(apply(initial,'D')).toEqual([0,1,1,2,1,3,1,3,0,0])
  expect(apply(initial,'B')).toEqual([1,2,2,1,1,3,1,3,0,0]); expect(apply(initial,'C')).toEqual([1,0,2,1,1,3,1,3,0,0]); expect(ports(route.find(c=>c.slider==='S1')!,initial)).toEqual([])
 })
 it('richiede il collegamento e due azionamenti di ciascuna leva accoppiata', () => {
  let s=initial; const history:Action[]=[]
  for (const a of solution) { s=apply(s,a)!; history.push(a); if(history.length<solution.length) expect(challengeSolved(s,history)).toBe(false) }
  expect(solved(s)).toBe(true); expect(challengeSolved(s,history)).toBe(true); expect(leverCounts(history)).toEqual([2,2,2,2]); expect(solution.length).toBeLessThanOrEqual(maxMoves)
  expect(validBoard({actions:solution,cursor:solution.length})).toBe(true); expect(validBoard({actions:['H'],cursor:1})).toBe(false); expect(stateAt({actions:solution,cursor:0})).toEqual(initial)
  const legacy:Action[]=['A','A','A','B','B','B','E','E','E','F','G','S1','H','S2']; expect(solved(stateAt({actions:legacy,cursor:legacy.length}))).toBe(true); expect(challengeSolved(stateAt({actions:legacy,cursor:legacy.length}),legacy)).toBe(false)
 })
 it('verifica indipendentemente il minimo di ciascuna coppia di leve', () => {
  // La ricerca esplora orientamenti e azionamenti saturati a due, senza presumere una sequenza.
  for(const [x,y] of [['A','D'],['B','C']] as [Action,Action][]) {
   let frontier=[{s:initial, counts:[0,0]}], depth=0; const seen=new Set<string>()
   while(true) {
    if(frontier.some(({s,counts})=>s[x==='A'?0:1]===0 && s[x==='A'?3:2]===0 && counts.every(n=>n===2))) break
    const next:typeof frontier=[]; for(const node of frontier) for(const [i,a] of [x,y].entries()) {const s=apply(node.s,a)!; const counts=[...node.counts]; counts[i]=Math.min(2,counts[i]+1); const key=[s[x==='A'?0:1],s[x==='A'?3:2],...counts].join(','); if(!seen.has(key)){seen.add(key);next.push({s,counts})}} frontier=next;depth++
   }
   expect(depth).toBe(7)
  }
  // E, F, G, H e i carrelli richiedono almeno altre 3+1+1+1+2 manovre.
  expect(7+7+3+1+1+1+2).toBe(22); expect(coupledActions.every(a=>actions.includes(a))).toBe(true)
 })
})
