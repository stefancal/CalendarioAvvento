import { describe, expect, it } from 'vitest'
import { boards, emptyMulti, floorConnected, links, multiPorts, multiSolved, multiState, rotateMulti, validMulti } from './day09-multi'
import { emptyProgress, parseProgress } from '../game/progress'
const trueRoutes=[[0,1,2,7,12,13,14,19,24],[0,1,2,3,4,9,14,19,24],[0,5,10,11,12,17,22,23,24]]
const falseRoute=[0,5,10,11,12,17,22,23,24]
const dr=[-1,0,1,0],dc=[0,1,0,-1]
function direction(a:number,b:number){return dr.findIndex((x,i)=>Math.floor(a/5)+x===Math.floor(b/5)&&a%5+dc[i]===b%5)}
function options(floor:number,path:number[]) {return path.map((cell,i)=>{const incoming=i===0?3:direction(cell,path[i-1]),outgoing=i===path.length-1?1:direction(cell,path[i+1]);return [0,1,2,3].filter(turn=>{const s=Array<number>(75).fill(0);s[floor*25+cell]=turn;const ports=multiPorts(floor,cell,s);return ports.includes(incoming)&&ports.includes(outgoing)})})}
function allPaths(floor:number):number[][] {const result:number[][]=[];const walk=(cell:number,path:number[])=>{if(cell===24){result.push(path);return}for(let d=0;d<4;d++){const r=Math.floor(cell/5)+dr[d],c=cell%5+dc[d],next=r*5+c;if(r>=0&&r<5&&c>=0&&c<5&&boards[floor][next]&&!path.includes(next))walk(next,[...path,next])}};walk(0,[0]);return result}
function possible(floor:number,path:number[],respectLinks:boolean) {const opts=options(floor,path);if(opts.some(x=>!x.length))return false;if(!respectLinks)return true;return links.every(link=>{const indices=link.cells.map(i=>i-floor*25).map(i=>path.indexOf(i));return indices.some(i=>i<0)||opts[indices[0]].some(x=>opts[indices[1]].includes(x))})}
function solveRoutes(){let state=Array<number>(75).fill(0);const actions:number[]=[];trueRoutes.forEach((path,floor)=>{path.forEach((cell,i)=>{const wanted=options(floor,path)[i][0],index=floor*25+cell;while(state[index]!==wanted){state=rotateMulti(state,index);actions.push(index)}})});return {state,actions}}
describe('quadro a tre piani',()=>{
 it('ha un solo percorso realizzabile per piano',()=>{for(let floor=0;floor<3;floor++){const paths=allPaths(floor).filter(path=>possible(floor,path,true));expect(paths).toEqual([trueRoutes[floor]])}})
 it('mostra un percorso alternativo impossibile per effetto delle tessere accoppiate',()=>{expect(possible(1,falseRoute,false)).toBe(true);expect(possible(1,falseRoute,true)).toBe(false);expect(links.find(x=>x.label==='A')?.cells).toEqual([35,47])})
 it('consente di collegare i tre piani e non completa un piano interrotto',()=>{const {state,actions}=solveRoutes();expect(multiSolved(state)).toBe(true);expect([0,1,2].every(i=>floorConnected(i,state))).toBe(true);expect(multiState({actions,cursor:actions.length})).toEqual(state);const broken=rotateMulti(state,0);expect(multiSolved(broken)).toBe(false)})
 it('ruota le due celle e conserva cronologia e vecchi progressi',()=>{const p={actions:[35],cursor:1};const s=multiState(p);expect(s[35]).toBe(1);expect(s[47]).toBe(1);expect(multiState({...p,cursor:0})).toEqual(multiState(emptyMulti()));expect(validMulti({actions:[6],cursor:1})).toBe(false);const old={actions:[0],cursor:1};expect(parseProgress(JSON.stringify({...emptyProgress(),day09Maze:old,day09Multi:p}))?.day09Multi).toEqual(p)})
})
