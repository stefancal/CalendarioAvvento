export const tiles: (number[] | null)[] = [[0,3],[2],[0,1,2],[1,3],[0,1,2],[0,1,3],[1,3],[2,3],[0,2],null,[0,2],[2,3],[1,2,3],[0,2,3],null,[0,2],[0,2],null,[3],[1,2,3],[0,1,3],[0,1],null,[1,3],[1,2],[0,1],null,[0,1,3],[0,1,3],null,[1,2],[1,2,3],[0,3],[0,1],null,[1,2,3],[1,2],null,[0,3],[1,2,3],[0,2],null,[0,1],[0,2,3],[1,2],[1],null,[1,3],[1,3],null,[0,1,2],[1,2],[0,1,3],[0,1,2],null,[1,3],[0,3],[0,2],[0,1],[0,3],[1,2,3],[0,2,3],[1,3],[0,1,3]]
export type MazeProgress = { actions:number[]; cursor:number }
export const emptyMaze = (): MazeProgress => ({actions:[],cursor:0})
export const initialMaze = (): number[] => Array(64).fill(0)
export function mazeState(p:MazeProgress):number[] { const s=initialMaze(); for(const i of p.actions.slice(0,p.cursor)) s[i]=(s[i]+1)%4; return s }
export function mazePorts(index:number,s:number[]):number[] { return (tiles[index] ?? []).map(p=>(p+s[index])%4) }
export function mazeSolved(s:number[]):boolean {
 if (!Array.isArray(s) || s.length!==64 || s.some((n,i)=>!Number.isInteger(n) || n<0 || n>3 || (!tiles[i] && n!==0))) return false
 if (!mazePorts(0,s).includes(3)) return false
 const queue=[0], seen=new Set([0]); const dr=[-1,0,1,0],dc=[0,1,0,-1]
 while(queue.length) {const i=queue.shift()!; const ps=mazePorts(i,s); if(i===63 && ps.includes(1))return true
  for(const d of ps){const row=Math.floor(i/8)+dr[d],col=i%8+dc[d]; if(row<0||row>=8||col<0||col>=8)continue; const j=row*8+col; if(!seen.has(j) && mazePorts(j,s).includes((d+2)%4)){seen.add(j);queue.push(j)}}
 }
 return false
}
export function validMaze(v:unknown):v is MazeProgress {
 if(!v || typeof v!=='object')return false
 const p=v as MazeProgress
 if(!Array.isArray(p.actions)||p.actions.length>10000||!Number.isInteger(p.cursor)||p.cursor<0||p.cursor>p.actions.length)return false
 return p.actions.every(i=>Number.isInteger(i)&&i>=0&&i<64&&tiles[i]!==null)
}
