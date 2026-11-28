import { describe, expect, it } from 'vitest'
import { initialMaze, mazePorts, mazeSolved, mazeState, tiles, validMaze } from './day09-maze'
import { emptyProgress, parseProgress } from '../game/progress'
const route: [number,number][] = [[0,3],[8,0],[16,0],[24,3],[25,2],[33,3],[32,2],[40,0],[48,1],[56,1],[57,1],[58,3],[50,0],[51,1],[59,1],[60,0],[61,1],[62,0],[63,0]]
function stateFrom(path:[number,number][]) {const s=initialMaze(); for(const [i,turns] of path)s[i]=turns;return s}
// Independent shortest-path search over an entering side and a chosen orientation.
function shortest(banned=-1):{cost:number;path:[number,number][]}|null {
 const queue:{cost:number;i:number;entry:number;path:[number,number][]}[]=[{cost:0,i:0,entry:3,path:[]}], seen=new Set<string>(), dr=[-1,0,1,0],dc=[0,1,0,-1]; let result:{cost:number;path:[number,number][]}|null=null
 while(queue.length){queue.sort((a,b)=>a.cost-b.cost);const node=queue.shift()!;if(result && node.cost>=result.cost)break;const key=`${node.i},${node.entry}`;if(seen.has(key))continue;seen.add(key)
  for(let rotation=0;rotation<4;rotation++){const ports=tiles[node.i]!.map(d=>(d+rotation)%4);if(!ports.includes(node.entry))continue
   for(const out of ports){if(out===node.entry)continue;const cost=node.cost+rotation,path:[number,number][]=[...node.path,[node.i,rotation]];if(node.i===63 && out===1){if(!result || cost<result.cost) result={cost,path};continue}const r=Math.floor(node.i/8)+dr[out],c=node.i%8+dc[out],next=r*8+c;if(r>=0&&r<8&&c>=0&&c<8&&tiles[next] && next!==banned)queue.push({cost,i:next,entry:(out+2)%4,path})}
  }
 }
 return result
}
describe('nuovo quadro dei binari',()=>{
 it('contiene bivi e vicoli ciechi e parte scollegato',()=>{expect(tiles).toHaveLength(64);expect(tiles.filter(Boolean)).toHaveLength(52);expect(tiles.filter(t=>t?.length===3).length).toBeGreaterThan(5);expect(tiles.some(t=>t?.length===1)).toBe(true);expect(mazeSolved(initialMaze())).toBe(false)})
 it('collega solo giunti reciproci e ammette un percorso verificato',()=>{const s=stateFrom(route);expect(mazeSolved(s)).toBe(true);s[0]=(s[0]+2)%4;expect(mazePorts(0,s)).not.toContain(3);expect(mazeSolved(s)).toBe(false)})
 it('rifiuta un giunto o un terminale non collegato',()=>{const s=stateFrom(route); s[16]=(s[16]+1)%4; expect(mazeSolved(s)).toBe(false); const end=stateFrom(route);end[63]=3;expect(mazePorts(63,end)).not.toContain(1);expect(mazeSolved(end)).toBe(false)})
 it('ha almeno due percorsi praticabili e richiede almeno 22 rotazioni',()=>{const first=shortest()!;expect(first.cost).toBe(22);expect(mazeSolved(stateFrom(first.path))).toBe(true);const other=shortest(51)!;expect(other).not.toBeNull();expect(mazeSolved(stateFrom(other.path))).toBe(true);expect(other.path.some(([i])=>i===51)).toBe(false)})
 it('salva la cronologia e rifiuta tessere bloccate o dati malformati',()=>{const p={actions:[0,1,2],cursor:2};expect(validMaze(p)).toBe(true);expect(mazeState(p).slice(0,3)).toEqual([1,1,0]);expect(validMaze({actions:[9],cursor:1})).toBe(false);expect(parseProgress(JSON.stringify({...emptyProgress(),day09Maze:p}))?.day09Maze).toEqual(p)})
})

