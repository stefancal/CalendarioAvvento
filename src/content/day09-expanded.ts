import tileData from './day09-expanded-data.json'
export const size=9
export const area=size*size
// Due ulteriori quadri capovolti mantengono la complessità delle griglie originali.
const turnedBoard=(board:(number[]|null)[])=>[...board].reverse().map(tile=>tile?.map(port=>(port+2)%4)??null)
export const boards:(number[]|null)[][]=[...tileData,turnedBoard(tileData[0]),turnedBoard(tileData[1])]
export const floorCount=boards.length
export const links=[{label:'A',cells:[area+24,area+8]},{label:'B',cells:[40,6]},{label:'C',cells:[2*area+26,2*area+18]},{label:'D',cells:[3*area+40,3*area+74]},{label:'E',cells:[4*area+56,4*area+72]}]
export type ExpandedProgress={actions:number[];cursor:number}
export const emptyExpanded=():ExpandedProgress=>({actions:[],cursor:0})
export function rotateExpanded(s:number[],i:number):number[]{const next=[...s];for(const cell of links.find(link=>link.cells.includes(i))?.cells??[i])next[cell]=(next[cell]+1)%4;return next}
export function expandedState(p:ExpandedProgress):number[]{return p.actions.slice(0,p.cursor).reduce(rotateExpanded,Array<number>(area*floorCount).fill(0))}
export function expandedPorts(floor:number,cell:number,s:number[]):number[]{return (boards[floor]?.[cell]??[]).map(port=>(port+s[floor*area+cell])%4)}
export function expandedFloorConnected(floor:number,s:number[]):boolean {
 if(!expandedPorts(floor,0,s).includes(3))return false
 const queue=[0],seen=new Set([0]),dr=[-1,0,1,0],dc=[0,1,0,-1]
 while(queue.length){const cell=queue.shift()!,ports=expandedPorts(floor,cell,s);if(cell===area-1&&ports.includes(1))return true
  for(const side of ports){const row=Math.floor(cell/size)+dr[side],col=cell%size+dc[side];if(row<0||row>=size||col<0||col>=size)continue;const next=row*size+col;if(!seen.has(next)&&expandedPorts(floor,next,s).includes((side+2)%4)){seen.add(next);queue.push(next)}}}
 return false
}
export function expandedSolved(s:number[]):boolean{return Array.isArray(s)&&s.length===area*floorCount&&s.every((n,i)=>Number.isInteger(n)&&n>=0&&n<4&&(boards[Math.floor(i/area)][i%area]!==null||n===0))&&links.every(({cells:[a,b]})=>s[a]===s[b])&&boards.every((_,f)=>expandedFloorConnected(f,s))}
export function validExpanded(v:unknown):v is ExpandedProgress{if(!v||typeof v!=='object')return false;const p=v as ExpandedProgress;return Array.isArray(p.actions)&&p.actions.length<=10000&&Number.isInteger(p.cursor)&&p.cursor>=0&&p.cursor<=p.actions.length&&p.actions.every(i=>Number.isInteger(i)&&i>=0&&i<area*floorCount&&boards[Math.floor(i/area)][i%area]!==null)}
