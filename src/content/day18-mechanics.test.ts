import { describe, expect, it } from 'vitest'
import { blocked, columnCounts, crates, emptyMap, free, keyOf, perfectMatching, rowCounts, SIZE, validLights, validMapDraft } from './day18-mechanics'
import type { Cell } from './day18-mechanics'

const expected:Cell[]=[[0,1],[0,6],[0,9],[1,3],[2,5],[2,9],[3,3],[4,7],[5,4],[5,9],[6,0],[6,7],[7,3],[7,9],[8,6],[9,2],[9,4],[9,8]]

// Enumerazione per righe, confinata ai test; le associazioni non sono contate come disposizioni distinte.
function solve():Cell[][] {
 const masks=rowCounts.map((count,row)=>Array.from({length:1<<SIZE},(_,mask)=>mask).filter(mask=>{
  if((mask&(mask<<1))!==0||mask.toString(2).replace(/0/g,'').length!==count)return false
  return Array.from({length:SIZE},(_,col)=>col).every(col=>!(mask&(1<<col))||(free(row*SIZE+col)&&crates.some(([r,c])=>Math.abs(r-row)+Math.abs(c-col)===1)))
 }))
 const found:Cell[][]=[], counts=Array<number>(SIZE).fill(0)
 function visit(row:number,previous:number,lights:Cell[]) {
  if(row===SIZE){if(columnCounts.every((n,i)=>n===counts[i])&&perfectMatching(lights))found.push([...lights]);return}
  for(const mask of masks[row]) {
   if((mask&(previous|(previous<<1)|(previous>>1)))!==0)continue
   const cols=Array.from({length:SIZE},(_,i)=>i).filter(i=>mask&(1<<i))
   if(cols.some(i=>counts[i]+1>columnCounts[i]))continue
   cols.forEach(i=>counts[i]++)
   if(counts.every((n,i)=>n<=columnCounts[i]&&n+SIZE-row-1>=columnCounts[i]))visit(row+1,mask,[...lights,...cols.map(col=>[row,col] as Cell)])
   cols.forEach(i=>counts[i]--)
  }
 }
 visit(0,0,[]);return found
}
describe('mappa delle ombre',()=>{
 it('ha una sola disposizione e coincide con il riferimento',()=>{
  expect(new Set([...crates,...blocked].map(keyOf)).size).toBe(25)
  expect(solve()).toEqual([expected]);expect(validLights(expected)).toBe(true)
 })
 it('rifiuta duplicati, celle non valide e conteggi errati',()=>{
  expect(validLights([...expected.slice(0,-1),expected[0]])).toBe(false)
  expect(validLights([...expected.slice(0,-1),[-1,1]])).toBe(false)
  expect(validLights([...expected.slice(0,-1),crates[0]])).toBe(false)
  expect(validLights([...expected.slice(0,-1),blocked[0]])).toBe(false)
  expect(validLights(expected.slice(1))).toBe(false)
 })
 it('trova abbinamenti anche quando una scelta iniziale deve essere riassegnata',()=>{
  expect(perfectMatching([[0,1],[1,0]],[[0,0],[0,2]])).toBe(true)
  expect(perfectMatching([[0,1],[2,2]],[[0,0],[0,2]])).toBe(false)
 })
 it('valida le bozze e la cronologia',()=>{
  const draft=emptyMap();draft.cells[0]=1;draft.history.push({index:0,previous:0,next:1});expect(validMapDraft(draft)).toBe(true)
  draft.history[0].previous=2;expect(validMapDraft(draft)).toBe(false)
 })
})
