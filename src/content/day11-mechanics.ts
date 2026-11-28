import config from './day11-config.json'
export const ids=config.cases
export const maxWeighings=config.maxWeighings
export type Hypothesis={id:string;delta:-1|1}
export type Weighing={left:string[];right:string[];outcome:-1|0|1}
export type ScaleSession={secret:Hypothesis;history:Weighing[];left:string[];right:string[]}
const isHypothesis=(value:unknown):value is Hypothesis=>{if(!value||typeof value!=='object')return false;const h=value as Hypothesis;return ids.includes(h.id)&&(h.delta===-1||h.delta===1)}
export const hypotheses:Hypothesis[]=ids.flatMap(id=>[{id,delta:-1 as const},{id,delta:1 as const}])
export function validPlacement(left:unknown,right:unknown):boolean {if(!Array.isArray(left)||!Array.isArray(right)||left.length>5||right.length>5)return false;const all=[...left,...right];return all.every(x=>typeof x==='string'&&ids.includes(x))&&new Set(all).size===all.length}
export function validPans(left:unknown,right:unknown):boolean {return validPlacement(left,right)&&Array.isArray(left)&&Array.isArray(right)&&left.length>0&&left.length===right.length}
export function outcome(h:Hypothesis,left:string[],right:string[]):-1|0|1 {return Math.sign(h.delta*(Number(left.includes(h.id))-Number(right.includes(h.id)))) as -1|0|1}
export function candidates(history:Weighing[]):Hypothesis[]{return hypotheses.filter(h=>history.every(w=>outcome(h,w.left,w.right)===w.outcome))}
export function validSession(v:unknown):v is ScaleSession {if(!v||typeof v!=='object')return false;const p=v as ScaleSession;if(!isHypothesis(p.secret)||!Array.isArray(p.history)||p.history.length>maxWeighings||!validPlacement(p.left,p.right))return false;return p.history.every(w=>w&&typeof w==='object'&&validPans(w.left,w.right)&&[-1,0,1].includes(w.outcome)&&outcome(p.secret,w.left,w.right)===w.outcome)}
export function checkAnswer(p:ScaleSession,answer:Hypothesis):boolean {if(!validSession(p)||!isHypothesis(answer)||!p.history.length)return false;const c=candidates(p.history);return c.length===1&&c[0].id===answer.id&&c[0].delta===answer.delta&&answer.id===p.secret.id&&answer.delta===p.secret.delta}
export function newSession():ScaleSession {let n:number;if(globalThis.crypto?.getRandomValues){const v=new Uint32Array(1);do{globalThis.crypto.getRandomValues(v)}while(v[0]>=4294967280);n=v[0]%20}else n=Math.floor(Math.random()*20);return {secret:{...hypotheses[n]},history:[],left:[],right:[]}}
export function weigh(p:ScaleSession):ScaleSession|null {if(!validSession(p)||p.history.length>=maxWeighings||!validPans(p.left,p.right))return null;const record:Weighing={left:[...p.left],right:[...p.right],outcome:outcome(p.secret,p.left,p.right)};return {...p,history:[...p.history,record],left:[],right:[]}}
