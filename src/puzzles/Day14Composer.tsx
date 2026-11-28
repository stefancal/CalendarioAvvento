import { useState } from 'react'
import { emptyMemory } from '../content/day14-mechanics'
import type { MemoryDraft } from '../content/day14-mechanics'
const tiles=['MER','TA','NE','OR','VEK','SIL','EL','DAL','SU','NUR']
type Row = 'first'|'second'
export function Day14Composer({value,change,submit}:{value?:MemoryDraft;change:(v:MemoryDraft)=>void;submit:(v:MemoryDraft)=>void}) {
 const [active,setActive]=useState<Row>('first'); const draft=value??emptyMemory()
 const update=(row:Row,text:string)=>change({...draft,[row]:text.slice(0,200)})
 const add=(token:string)=>{const current=draft[active];const next=current.trimEnd() ? `${current.trimEnd()} ${token}` : token;if(next.length<=200)update(active,next)}
 const remove=(row:Row,index:number)=>{const words=draft[row].trim().split(/\s+/).filter(Boolean);update(row,words.filter((_,i)=>i!==index).join(' '))}
 return <div className="memory-composer">
  <div className="memory-intro"><span aria-hidden="true">✦</span><p>Scegli una memoria e tocca le tessere per comporre la sua istruzione. Tocca una tessera inserita per rimuoverla.</p></div>
  <div className="memory-sheets">{(['first','second'] as Row[]).map((row,i)=>{
   const label=i===0?'Prima memoria':'Seconda memoria'; const words=draft[row].trim().split(/\s+/).filter(Boolean)
   return <section className={`memory-row${active===row?' is-active':''}`} key={row} aria-labelledby={`memory-title-${row}`} onClick={()=>setActive(row)}>
    <div className="memory-row-header"><div><p className="memory-eyebrow">Istruzione {i+1}</p><h3 id={`memory-title-${row}`}>{label}</h3></div><button type="button" className="memory-activate" aria-pressed={active===row} aria-label={`Seleziona ${label.toLowerCase()}`} onClick={()=>setActive(row)}>{active===row?'In composizione':'Componi'}</button></div>
    <p className="memory-target">{i===0?'Il custode non libererà il ricordo perduto.':'Elia custodiva la luce perduta.'}</p>
    <div className="memory-composition" role="group" aria-label={`Tessere composte: ${label}`}>{words.length?words.map((word,index)=><button type="button" key={index} onClick={()=>remove(row,index)} aria-label={`Rimuovi ${word}, posizione ${index+1}, ${label.toLowerCase()}`}><span>{word}</span><span aria-hidden="true">×</span></button>):<span className="memory-empty">Le tessere scelte appariranno qui.</span>}</div>
    <div className="memory-row-tools"><details className="memory-typing"><summary>Scrivi con la tastiera</summary><label className="memory-text-label">{`Scrivi ${label.toLowerCase()}`}<textarea rows={2} maxLength={200} value={draft[row]} onFocus={()=>setActive(row)} onChange={event=>update(row,event.target.value)}/></label></details><button className="memory-clear" type="button" disabled={!draft[row]} onClick={()=>update(row,'')}>{`Svuota ${label.toLowerCase()}`}</button></div>
   </section>
  })}</div>
  <section className="memory-keyboard" aria-label="Tessere disponibili"><div className="memory-keyboard-heading"><div><p className="memory-eyebrow">La lingua della macchina</p><h3>Tessere disponibili</h3></div><p className="memory-destination" aria-live="polite">Inserisci nella <strong>{active==='first'?'prima':'seconda'} memoria</strong></p></div><div className="memory-tiles">{tiles.map(token=><button type="button" key={token} onClick={()=>add(token)} aria-label={`Aggiungi ${token} alla ${active==='first'?'prima':'seconda'} memoria`}>{token}</button>)}</div></section>
  <div className="memory-actions"><button type="button" className="primary" onClick={()=>submit(draft)}>Verifica entrambe le memorie</button><button type="button" disabled={!draft.first&&!draft.second} onClick={()=>change(emptyMemory())}>Svuota entrambe</button></div>
 </div>
}
