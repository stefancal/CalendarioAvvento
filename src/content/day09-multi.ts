// I lati sono numerati in senso orario: nord, est, sud, ovest.
export const boards: (number[] | null)[][] = [
 [[0,2],[0,2],[0,3],[1],null,null,null,[0,2],null,null,null,null,[2,3],[1,3],[2,3],null,null,[0],null,[1,3],null,null,null,[0],[2,3]],
 [[0,2,3],[1,3],[0,2],[0,2],[0,1],[0,2],null,null,null,[0,2],[0,1],[0,2],[2,3],null,[1,3],null,null,[0,2],null,[1,3],null,null,[1,2],[0,2],[0,1,2]],
 [[1,2],[0],null,null,null,[1,3],null,null,null,null,[2,3],[1,3],[1,2],null,null,[2],null,[0,2],null,[2],null,null,[0,3],[1,3],[1,3]],
]
export const links = [{label:'A',cells:[35,47]},{label:'B',cells:[2,3]},{label:'C',cells:[60,65]}]
export type MultiProgress = {actions:number[];cursor:number}
export const emptyMulti = ():MultiProgress => ({actions:[],cursor:0})
export function rotateMulti(s:number[],i:number):number[] {const next=[...s];const linked=links.find(link=>link.cells.includes(i))?.cells ?? [i];for(const cell of linked)next[cell]=(next[cell]+1)%4;return next}
export function multiState(p:MultiProgress):number[] {return p.actions.slice(0,p.cursor).reduce(rotateMulti,Array<number>(75).fill(0))}
export function multiPorts(floor:number,cell:number,s:number[]):number[] {return (boards[floor]?.[cell] ?? []).map(port=>(port+s[floor*25+cell])%4)}
export function floorConnected(floor:number,s:number[]):boolean {
 if(!multiPorts(floor,0,s).includes(3))return false
 const queue=[0],seen=new Set([0]),dr=[-1,0,1,0],dc=[0,1,0,-1]
 while(queue.length){const cell=queue.shift()!, ports=multiPorts(floor,cell,s);if(cell===24 && ports.includes(1))return true
  for(const side of ports){const r=Math.floor(cell/5)+dr[side],c=cell%5+dc[side];if(r<0||r>=5||c<0||c>=5)continue;const next=r*5+c;if(!seen.has(next)&&multiPorts(floor,next,s).includes((side+2)%4)){seen.add(next);queue.push(next)}}}
 return false
}
export function multiSolved(s:number[]):boolean {return Array.isArray(s)&&s.length===75&&s.every((n,i)=>Number.isInteger(n)&&n>=0&&n<4&&(boards[Math.floor(i/25)][i%25]!==null||n===0))&&links.every(({cells:[a,b]})=>s[a]===s[b])&&[0,1,2].every(f=>floorConnected(f,s))}
export function validMulti(v:unknown):v is MultiProgress {if(!v||typeof v!=='object')return false;const p=v as MultiProgress;return Array.isArray(p.actions)&&p.actions.length<=10000&&Number.isInteger(p.cursor)&&p.cursor>=0&&p.cursor<=p.actions.length&&p.actions.every(i=>Number.isInteger(i)&&i>=0&&i<75&&boards[Math.floor(i/25)][i%25]!==null)}
