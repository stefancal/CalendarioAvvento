import { useState } from 'react'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { Feedback } from '../components/Feedback'
import { blockedKeys, columnCounts, crateKeys, emptyMap, free, rowCounts, SIZE, validLights } from '../content/day18-mechanics'
import type { MapDraft, Mark } from '../content/day18-mechanics'

function Lantern() { return <svg viewBox="0 0 40 48" aria-hidden="true"><path d="M15 9V6a5 5 0 0 1 10 0v3M11 12h18l-2 5v20l3 4H10l3-4V17z" fill="#654020" stroke="#e6c07d" strokeWidth="2"/><path d="M16 19h8v17h-8z" fill="#f4c864"/><path d="M20 33c-4-2-3-6 0-10 3 4 4 8 0 10Z" fill="#fff2bd"/><path d="M10 42h20" stroke="#efd095" strokeWidth="2"/></svg> }
function Crate() { return <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="5" width="38" height="38" rx="2" fill="#87461f" stroke="#d59c5d" strokeWidth="2"/><path d="M7 9h34M7 39h34M10 6v36M38 6v36M11 11l26 26M37 11 11 37" fill="none" stroke="#b87b43" strokeWidth="3"/><circle cx="10" cy="10" r="1.5" fill="#f1c789"/><circle cx="38" cy="38" r="1.5" fill="#f1c789"/></svg> }

export function Day18Map({value,change,complete,finished=false}:{value?:MapDraft;change:(value:MapDraft)=>void;complete:(value:MapDraft)=>void;finished?:boolean}) {
 const p=value??emptyMap(), [tool,setTool]=useState<1|2>(1), [error,setError]=useState(''), [confirm,setConfirm]=useState(false)
 const lights=p.cells.flatMap((mark,index)=>mark===1?[[Math.floor(index/SIZE),index%SIZE]]:[])
 const apply=(edits:{index:number;next:Mark}[])=>{
  const cells=[...p.cells],history=[...p.history]
  for(const edit of edits){const previous=cells[edit.index];if(previous!==edit.next){history.push({index:edit.index,previous,next:edit.next});cells[edit.index]=edit.next}}
  if(history.length>10000)return
  setError('');change({cells,history})
 }
 const undo=()=>{const last=p.history[p.history.length-1];if(!last)return;const cells=[...p.cells];cells[last.index]=last.previous;setError('');change({cells,history:p.history.slice(0,-1)})}
 const check=()=>{if(validLights(lights)){setError('');complete(p)}else setError('Le ombre non si sono ancora dissolte. Alcune luci non hanno trovato il proprio posto.')}
 const countRow=(row:number)=>p.cells.slice(row*SIZE,(row+1)*SIZE).filter(x=>x===1).length
 const countCol=(col:number)=>p.cells.filter((x,i)=>i%SIZE===col&&x===1).length
 return <div className={`shadow-map${finished?' is-illuminated':''}`}>
  <div className="shadow-heading"><p>Strumento cartografico · Linea 24</p><h3>La mappa delle ombre</h3><p>Una luce per ogni cassa. I numeri indicano quante lanterne collocare in ogni riga e colonna.</p></div>
  <div className="shadow-legend" aria-label="Legenda della mappa"><span><Crate/> Cassa</span><span><Lantern/> Lanterna</span><span><b aria-hidden="true">?</b> Casella inaccessibile</span></div>
  {!finished&&<div className="shadow-tools" role="group" aria-label="Strumento per la mappa"><button type="button" aria-pressed={tool===1} onClick={()=>setTool(1)}><Lantern/>Posiziona lanterna</button><button type="button" aria-pressed={tool===2} onClick={()=>setTool(2)}><span aria-hidden="true">×</span>Segna casella</button></div>}
  <p className="shadow-counter" aria-live="polite">Lanterne posizionate: <strong>{lights.length} / 18</strong></p>
  <div className="shadow-scroll" tabIndex={0} aria-label="Scorri la mappa per vedere tutte le caselle"><div className="shadow-frame"><div className="shadow-grid" role="grid" aria-label="Mappa delle ombre, dieci righe e dieci colonne">
   <span className="shadow-corner" aria-hidden="true">✦</span>{columnCounts.map((number,col)=><span key={`c${col}`} className={`shadow-number${countCol(col)===number?' is-matched':''}`} aria-label={`Colonna ${col+1}: ${number} lanterne richieste`}>{number}</span>)}
   {rowCounts.map((number,row)=><div className="shadow-row" role="row" key={row}><span className={`shadow-number${countRow(row)===number?' is-matched':''}`} aria-label={`Riga ${row+1}: ${number} lanterne richieste`}>{number}</span>{Array.from({length:SIZE},(_,col)=>{const index=row*SIZE+col,mark=p.cells[index],crate=crateKeys.has(index),obstacle=blockedKeys.has(index);return <div role="gridcell" key={index} className="shadow-cell-wrap">{free(index)?<button type="button" className={`shadow-cell${mark===1?' has-lantern':mark===2?' has-mark':''}`} disabled={finished} aria-label={`Riga ${row+1}, colonna ${col+1}: ${mark===1?'lanterna':mark===2?'contrassegno':'vuota'}`} onClick={()=>apply([{index,next:mark===tool?0:tool}])}>{mark===1?<Lantern/>:mark===2?<span aria-hidden="true">×</span>:null}</button>:<div className={`shadow-cell shadow-fixed ${crate?'is-crate':'is-blocked'}`} role="img" aria-label={`Riga ${row+1}, colonna ${col+1}: ${crate?'cassa':'casella inaccessibile'}`}>{crate?<Crate/>:obstacle?<span aria-hidden="true">×</span>:null}</div>}</div>})}</div>)}
  </div></div></div>
  {!finished&&<><div className="shadow-actions"><button type="button" className="primary" onClick={check}>Illumina la mappa</button><button type="button" disabled={!p.history.length} onClick={undo}>Annulla ultima modifica</button><button type="button" disabled={!lights.length} onClick={()=>apply(p.cells.flatMap((mark,index)=>mark===1?[{index,next:0 as Mark}]:[]))}>Rimuovi lanterne</button><button type="button" disabled={!p.cells.includes(2)} onClick={()=>apply(p.cells.flatMap((mark,index)=>mark===2?[{index,next:0 as Mark}]:[]))}>Rimuovi contrassegni</button><button type="button" disabled={!p.history.length} onClick={()=>setConfirm(true)}>Ripristina griglia</button></div><Feedback message={error} kind="error"/></>}
  {confirm&&<ConfirmDialog title="Ripristinare la mappa?" description="Tutte le lanterne e i contrassegni inseriti saranno rimossi." confirmLabel="Ripristina" onCancel={()=>setConfirm(false)} onConfirm={()=>{change(emptyMap());setError('');setConfirm(false)}}/>}
 </div>
}
