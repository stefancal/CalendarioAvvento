import { describe,expect,it } from 'vitest'
import data from './day14-data.json'
import { day14,registerTranscript,testsTranscript,commandTranscript } from './day14'
import { emptyMemory,normalizeMemory,validMemoryAnswer,validMemoryDraft } from './day14-mechanics'
import { completeDay,earnedDays,revealHint } from '../game/engine'
import { emptyProgress,parseProgress } from '../game/progress'
const first='SU OR MER SIL NE DAL',second='TA EL NUR SIL VEK'
describe('macchina delle memorie',()=>{
 it('conserva tutte le prove e le frasi dei reperti',()=>{expect(data.examples).toHaveLength(12);for(const pair of data.examples.slice(0,6))for(const text of pair)expect(registerTranscript).toContain(text);for(const pair of data.examples.slice(6))for(const text of pair)expect(testsTranscript).toContain(text);expect(commandTranscript).toContain('Il custode non libererà il ricordo perduto.');expect(commandTranscript).toContain('Elia custodiva la luce perduta.')})
 it('verifica entrambe le frasi senza accettare omissioni o ordine errato',()=>{expect(validMemoryAnswer({first:'  su  or mer sil ne dal ',second:'ta el nur sil vek'})).toBe(true);expect(normalizeMemory(' ta\n el ')).toBe('TA EL');for(const a of [{first:second,second:first},{first:'SU OR MER SIL DAL',second},{first:'SU OR MER NE DAL',second},{first,second:'TA EL NUR VEK'}])expect(validMemoryAnswer(a)).toBe(false)})
 it('conserva una bozza valida e respinge dati malformati',()=>{const draft={first:'TA NE',second:'  el  '};expect(validMemoryDraft(draft)).toBe(true);expect(validMemoryDraft({first:[],second:''})).toBe(false);expect(validMemoryDraft({first:'a'.repeat(201),second:''})).toBe(false);expect(parseProgress(JSON.stringify({...emptyProgress(),day14Memory:draft}))?.day14Memory).toEqual(draft);expect(parseProgress(JSON.stringify({...emptyProgress(),day14Memory:{first:3,second:''}}))).toBeNull();expect(emptyMemory()).toEqual({first:'',second:''})})
 it('completa solo dopo entrambe le risposte e aggiorna diario e indizio una volta',()=>{const p=emptyProgress();expect(completeDay(p,day14,{first,second:'errato'})).toBe(p);const done=completeDay(p,day14,{first,second});expect(done.completedDayIds).toEqual([14]);expect(completeDay(done,day14,{first,second})).toBe(done);expect(earnedDays([day14],p)).toHaveLength(0);expect(earnedDays([day14],done)).toHaveLength(1);const hinted=revealHint(p,day14);expect(revealHint(hinted,day14)).toBe(hinted)})
})
