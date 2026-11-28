import { useState } from 'react'
import { area, boards, emptyExpanded, expandedFloorConnected, expandedPorts, expandedSolved, expandedState, links, size } from '../content/day09-expanded'
import type { ExpandedProgress } from '../content/day09-expanded'
const position: Record<string,[number,number]> = {N:[50,0],E:[100,50],S:[50,100],W:[0,50]}
function Rails({connections}: {connections:string[]}) {
 if (connections.length !== 2) return <svg viewBox="0 0 100 100" aria-hidden="true">{connections.map(port => {const [x,y]=position[port]; const path=`M 50 50 L ${x} ${y}`; return <g key={port}><path className="rail-bed" d={path}/><path className="rail-metal" d={path}/><path className="rail-channel" d={path}/><path className="rail-shine" d={path}/></g>})}</svg>
 const [start,end] = connections.map(port => position[port])
 const straight = start[0] === end[0] || start[1] === end[1]
 const path = straight ? `M ${start[0]} ${start[1]} L ${end[0]} ${end[1]}` : `M ${start[0]} ${start[1]} Q 50 50 ${end[0]} ${end[1]}`
 const sleepers = [0.16,0.38,0.62,0.84].map(t => {
  const u = 1-t
  const x = straight ? u*start[0]+t*end[0] : u*u*start[0]+2*u*t*50+t*t*end[0]
  const y = straight ? u*start[1]+t*end[1] : u*u*start[1]+2*u*t*50+t*t*end[1]
  const dx = straight ? end[0]-start[0] : 2*(u*(50-start[0])+t*(end[0]-50))
  const dy = straight ? end[1]-start[1] : 2*(u*(50-start[1])+t*(end[1]-50))
  const length = Math.hypot(dx,dy); const nx = -dy/length*12; const ny = dx/length*12
  return <line key={t} x1={x-nx} y1={y-ny} x2={x+nx} y2={y+ny}/>
 })
 return <svg viewBox="0 0 100 100" aria-hidden="true"><path className="rail-bed" d={path}/><g className="rail-sleepers">{sleepers}</g><path className="rail-metal" d={path}/><path className="rail-channel" d={path}/><path className="rail-shine" d={path}/></svg>
}
export function Day09Board({value, change, complete, finished = false}:{value?: ExpandedProgress; change:(v:ExpandedProgress)=>void; complete:(answer:string,v:ExpandedProgress)=>void; finished?:boolean}) {
 const [floor,setFloor]=useState(0)
 const p=value ?? emptyExpanded(); const s=expandedState(p)
 const act=(index:number)=>{if(finished)return; const next={actions:[...p.actions.slice(0,p.cursor),index],cursor:p.cursor+1}; const state=expandedState(next); if(expandedSolved(state)) complete(state.join(''),next); else change(next)}
 const connected=boards.map((_,i)=>expandedFloorConnected(i,s))
 const dirs=['nord','est','sud','ovest']
 const blankCells=boards[floor].map((tile,i)=>tile===null?i:-1).filter(i=>i>=0).slice(0,3)
 return <div className="switchboard">
  <div className="switchboard-intro"><p>Collega i binari su tutti e cinque i piani: l'uscita a destra di ciascun piano porta all'ingresso a sinistra del successivo. Le tessere con la stessa lettera ruotano insieme.</p><p className="switchboard-status" aria-live="polite"><span className={`status-lamp ${finished?'is-lit':''}`} aria-hidden="true"/><strong>Manovre: {p.cursor}</strong><span>{finished?'Collegamento attivo':'Tocca un binario per ruotarlo'}</span></p></div>
  <div className="board-floor-selector" role="group" aria-label="Scegli il piano">{boards.map((_,i)=><button type="button" key={i} aria-pressed={floor===i} onClick={()=>setFloor(i)}>Piano {i+1}{connected[i] && <span className="floor-connected-mark" aria-label=" collegato"> ✓</span>}</button>)}</div>
  <p className={`floor-status${connected[floor]?' is-connected':''}`} role="status"><span className="floor-status-light" aria-hidden="true"/>{connected[floor]?`Piano ${floor+1} collegato: il percorso raggiunge l’uscita.`:`Piano ${floor+1}: collegamento da completare.`}</p>
  <div className="board-viewport" tabIndex={0} aria-label="Scorri il quadro orizzontalmente se necessario"><div className="switchboard-frame"><div className="switchboard-plate"><div className="switchboard-plate-heading"><span>LINEA 24</span><strong>PIANO {floor+1} / {boards.length}</strong><span>UFFICIO ORDINI</span></div><div className={`board-grid board-grid-nine${finished?' board-lit':''}`} role="group" aria-label={`Quadro, piano ${floor+1}, nove righe per nove colonne`}>{boards[floor].map((tile,i)=>{
   const row=Math.floor(i/size),col=i%size,index=floor*area+i,ps=expandedPorts(floor,i,s),names=ps.map(d=>dirs[d]),link=links.find(x=>x.cells.includes(index)); const art=<><Rails connections={ps.map(d=>['N','E','S','W'][d])}/>{link && <span className="switch-label-plate">{link.label}</span>}{i===0&&<b className="track-marker">IN</b>}{i===area-1&&<b className="track-marker">OUT</b>}</>
   return tile ? <button type="button" key={i} className="board-cell controlled" disabled={finished} aria-label={`Piano ${floor+1}, binario riga ${row+1}, colonna ${col+1}, ${names.join(', ')}${link?`, accoppiato ${link.label}`:''}. Ruota in senso orario`} title={link?`Accoppiato ${link.label}: ruota anche l'altra tessera ${link.label}`:'Ruota il binario'} onClick={()=>act(index)}>{art}</button> : <div key={i} className="board-cell empty" aria-hidden="true">{blankCells.includes(i) && <span className={`board-decoration ${blankCells.indexOf(i)===1 ? 'warning' : 'crate'}`} />}</div>
  })}</div><div className="switchboard-plate-footer"><span>{floor===0?'INGRESSO':`DAL PIANO ${floor}`} <i aria-hidden="true">&#9679;</i></span><span>TRASMISSIONE MECCANICA</span><span><i aria-hidden="true">&#9679;</i> {floor===boards.length-1?'USCITA':`AL PIANO ${floor+2}`}</span></div></div></div></div>
  {!finished && <><p className="switchboard-legend">Le coppie A, B, C, D ed E sono contrassegnate sulle tessere: ciascuna coppia ruota insieme. Le frecce segnano ingresso e uscita di ogni piano. I binari devono incontrarsi su entrambi i lati di ogni giunto.</p><div className="board-controls board-actions"><button type="button" disabled={!p.cursor} onClick={()=>change({...p,cursor:p.cursor-1})}>Annulla</button><button type="button" onClick={()=>change(emptyExpanded())}>Ricomincia</button></div></>}
 </div>
}
