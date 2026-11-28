import { describe,expect,it } from 'vitest'
import config from './day12-config.json'
import { day12, letterTranscript, registerTranscript, stampsTranscript } from './day12'
import { completeDay, earnedDays, revealHint, validateAnswer } from '../game/engine'
import { emptyProgress, parseProgress } from '../game/progress'
const permutations=(xs:string[]):string[][]=>xs.length?xs.flatMap((x,i)=>permutations(xs.filter((_,j)=>i!==j)).map(rest=>[x,...rest])):[[]]
describe('lettere mai spedite',()=>{
 it('conserva esattamente le tre righe di ogni lettera e tutti i dati dei reperti',()=>{
  expect(config.letters).toHaveLength(6)
  for(const l of config.letters){const rows=l.body.split('\n');expect(rows).toHaveLength(3);expect(letterTranscript).toContain(`${l.id} — ${l.recipient}`);expect(letterTranscript).toContain(l.address);expect(letterTranscript).toContain(l.stamp);rows.forEach((line,i)=>expect(letterTranscript).toContain(`Riga ${i+1}: ${line}`))}
  for(const clue of config.constraints)expect(registerTranscript).toContain(clue)
  for(const [name,rule] of Object.entries(config.stampRules))expect(stampsTranscript).toContain(`${name}: ${rule.join(' / ')}`)
 })
 it('ha un unico ordine e i timbri ricavano la risposta attesa',()=>{
  const orders=permutations(config.letters.map(l=>l.id)).filter(o=>o.indexOf('B')===o.indexOf('D')+1&&o[2]==='F'&&o.indexOf('A')===o.indexOf('F')+1&&o.indexOf('C')<o.indexOf('E')&&o.indexOf('D')<o.indexOf('F'))
  expect(orders).toHaveLength(1)
  const result=orders[0].map(id=>{const letter=config.letters.find(l=>l.id===id)!;const [line,word,char]=config.stampRules[letter.stamp as keyof typeof config.stampRules];return letter.body.split('\n')[line-1].split(/\s+/)[word-1].replace(/[.,;:!?]/g,'')[char-1].toUpperCase()}).join('')
  expect(result).toBe(config.solution)
 })
 it('accetta solo la risposta normalizzata, registra il completamento e un solo indizio',()=>{
  if(day12.status!=='ready')throw new Error('Giorno non pronto')
  expect(validateAnswer(day12.puzzle,'  cuPoLa  ')).toBe(true);expect(validateAnswer(day12.puzzle,'cupole')).toBe(false);expect(validateAnswer(day12.puzzle,'cupo la')).toBe(false)
  const initial=emptyProgress();expect(completeDay(initial,day12,'errore')).toBe(initial);const solved=completeDay(initial,day12,'  cupola ');expect(solved.completedDayIds).toEqual([12]);expect(completeDay(solved,day12,'CUPOLA')).toBe(solved)
  expect(earnedDays([day12],initial)).toHaveLength(0);expect(earnedDays([day12],solved)).toHaveLength(1);expect(parseProgress(JSON.stringify(solved))?.completedDayIds).toEqual([12]);const hinted=revealHint(initial,day12);expect(revealHint(hinted,day12)).toBe(hinted)
 })
})
