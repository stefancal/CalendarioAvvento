export type Cell = readonly [number, number]
export const SIZE = 10
export const crates: readonly Cell[] = [[0,2],[0,7],[1,9],[2,3],[3,2],[3,5],[3,7],[3,9],[4,9],[5,5],[6,1],[6,8],[7,4],[7,6],[8,9],[9,1],[9,3],[9,7]]
export const blocked: readonly Cell[] = [[1,8],[2,0],[2,1],[4,5],[5,7],[6,3],[8,7]]
export const rowCounts = [3,1,2,1,1,2,2,2,1,3] as const
export const columnCounts = [1,1,1,3,2,1,2,2,1,4] as const
export const keyOf = ([row,col]:Cell) => row*SIZE+col
export const crateKeys = new Set(crates.map(keyOf))
export const blockedKeys = new Set(blocked.map(keyOf))
export const free = (key:number) => Number.isInteger(key) && key>=0 && key<SIZE*SIZE && !crateKeys.has(key) && !blockedKeys.has(key)
export type Mark = 0 | 1 | 2
export type MapDraft = { cells: Mark[]; history: { index:number; previous:Mark; next:Mark }[] }
export const emptyMap = ():MapDraft => ({cells:Array<Mark>(100).fill(0),history:[]})
const isMark = (v:unknown):v is Mark => v===0||v===1||v===2
export function validMapDraft(value:unknown):value is MapDraft {
 if(!value||typeof value!=='object') return false
 const p=value as MapDraft
 if(!Array.isArray(p.cells)||p.cells.length!==100||!p.cells.every((v,i)=>isMark(v)&&(free(i)||v===0))||!Array.isArray(p.history)||p.history.length>10000)return false
 const state=Array<Mark>(100).fill(0)
 for(const h of p.history){if(!h||!free(h.index)||!isMark(h.previous)||!isMark(h.next)||h.previous===h.next||state[h.index]!==h.previous)return false;state[h.index]=h.next}
 return state.every((v,i)=>v===p.cells[i])
}
export function perfectMatching(lights:readonly Cell[], boxes:readonly Cell[]=crates):boolean {
 if(lights.length!==boxes.length)return false
 const assigned=Array<number>(lights.length).fill(-1)
 function augment(box:number,seen:boolean[]):boolean {
  for(let i=0;i<lights.length;i++) {
   if(seen[i]||Math.abs(boxes[box][0]-lights[i][0])+Math.abs(boxes[box][1]-lights[i][1])!==1)continue
   seen[i]=true
   if(assigned[i]===-1||augment(assigned[i],seen)){assigned[i]=box;return true}
  }
  return false
 }
 return boxes.every((_,i)=>augment(i,Array<boolean>(lights.length).fill(false)))
}
export function validLights(value:unknown):boolean {
 if(!Array.isArray(value)||value.length!==crates.length)return false
 if(!value.every(cell=>Array.isArray(cell)&&cell.length===2&&cell.every((n:unknown)=>Number.isInteger(n)&&Number(n)>=0&&Number(n)<SIZE)))return false
 const lights=value as Cell[], keys=lights.map(keyOf)
 if(new Set(keys).size!==keys.length||keys.some(key=>!free(key)))return false
 for(let i=0;i<lights.length;i++)for(let j=i+1;j<lights.length;j++)if(Math.abs(lights[i][0]-lights[j][0])<=1&&Math.abs(lights[i][1]-lights[j][1])<=1)return false
 if(rowCounts.some((n,r)=>lights.filter(cell=>cell[0]===r).length!==n)||columnCounts.some((n,c)=>lights.filter(cell=>cell[1]===c).length!==n))return false
 return perfectMatching(lights)
}
