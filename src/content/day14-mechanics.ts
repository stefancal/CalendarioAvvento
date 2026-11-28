export type MemoryDraft = {first:string;second:string}
export const emptyMemory = ():MemoryDraft => ({first:'',second:''})
export function validMemoryDraft(value:unknown):value is MemoryDraft {if(!value||typeof value!=='object'||Array.isArray(value))return false;const p=value as Record<string,unknown>;return typeof p.first==='string'&&p.first.length<=200&&typeof p.second==='string'&&p.second.length<=200}
export const normalizeMemory = (value:string) => value.trim().replace(/\s+/g,' ').toUpperCase()
export function validMemoryAnswer(answer:Record<string,string>):boolean {return normalizeMemory(answer.first)==='SU OR MER SIL NE DAL'&&normalizeMemory(answer.second)==='TA EL NUR SIL VEK'}
