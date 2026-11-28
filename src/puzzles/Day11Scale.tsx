import { Feedback } from '../components/Feedback'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { useState } from 'react'
import { ids, maxWeighings, newSession, validPans, weigh } from '../content/day11-mechanics'
import type { Hypothesis, ScaleSession } from '../content/day11-mechanics'
function Suitcase({id}:{id:string}) {
 const leather=`case-leather-${id}`
 return <svg viewBox="0 0 120 90" aria-hidden="true">
  <defs><linearGradient id={leather} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#bd7836"/><stop offset=".4" stopColor="#71401f"/><stop offset="1" stopColor="#371d14"/></linearGradient></defs>
  <ellipse cx="60" cy="80" rx="51" ry="5" fill="#100905" opacity=".55"/>
  <path d="M44 23v-5q0-9 9-9h14q9 0 9 9v5h-6v-5q0-3-3-3H53q-3 0-3 3v5z" fill="#a47540" stroke="#392416" strokeWidth="2"/>
  <rect x="7" y="22" width="106" height="55" rx="6" fill={`url(#${leather})`} stroke="#29170e" strokeWidth="3"/>
  <path d="M9 35h102M10 26q50-5 100 0" fill="none" stroke="#d3934d" strokeOpacity=".6" strokeWidth="1.5"/>
  <path d="M23 24v50M97 24v50" stroke="#342016" strokeWidth="11"/><path d="M23 24v50M97 24v50" stroke="#c08a4b" strokeWidth="6"/>
  <path d="M18 38h10v8H18zM92 38h10v8H92z" fill="#d4a05a" stroke="#4a2b18" strokeWidth="2"/>
  <path d="M11 58q7 0 7 15M109 58q-7 0-7 15M11 35q7 0 7-10M109 35q-7 0-7-10" fill="none" stroke="#d09a54" strokeWidth="2"/>
  <rect x="48" y="40" width="24" height="21" rx="2" fill="#e7cda0" stroke="#684729" strokeWidth="2"/><text x="60" y="56" textAnchor="middle" fill="#3d2920" fontSize="15" fontFamily="Georgia, serif" fontWeight="bold">{id}</text>
  <circle cx="13" cy="28" r="1.5" fill="#e0af68"/><circle cx="107" cy="28" r="1.5" fill="#e0af68"/><circle cx="13" cy="71" r="1.5" fill="#e0af68"/><circle cx="107" cy="71" r="1.5" fill="#e0af68"/>
 </svg>
}
function Balance({result}:{result:-1|0|1|null}) {
 return <svg className="scale-illustration" viewBox="0 0 500 210" role="img" aria-label={result===null?'Bilancia in attesa':result===0?'Bilancia in equilibrio':result===1?'Piatto sinistro più pesante':'Piatto destro più pesante'}>
  <defs><linearGradient id="scale-brass" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f4cb78"/><stop offset=".35" stopColor="#a06b27"/><stop offset=".7" stopColor="#e1b25d"/><stop offset="1" stopColor="#634019"/></linearGradient></defs>
  <ellipse cx="250" cy="196" rx="150" ry="8" fill="#100b08" opacity=".7"/>
  <path d="M153 191h194l-9-12H162z M172 177h156l-8-10H180z" fill="url(#scale-brass)" stroke="#513415" strokeWidth="3"/>
  <path d="M227 166h46l-9-12-5-93h-18l-5 93z" fill="url(#scale-brass)" stroke="#65431c" strokeWidth="3"/>
  <path d="M247 70v78M237 159h26" fill="none" stroke="#f7d790" strokeWidth="2" opacity=".7"/>
  <g className={`scale-beam ${result===1?'scale-left':result===-1?'scale-right':''}`}>
   <path d="M45 57Q250 36 455 57l-2 8Q250 52 47 65z" fill="url(#scale-brass)" stroke="#5a3919" strokeWidth="3"/>
   <path d="M53 59Q250 43 447 59" fill="none" stroke="#f6d492" strokeWidth="2"/>
   <path d="M89 60L58 130M89 60l31 70M411 60l-31 70M411 60l31 70" fill="none" stroke="#d6ae72" strokeWidth="2.5"/>
   <path d="M39 130q50 29 100 0z M361 130q50 29 100 0z" fill="url(#scale-brass)" stroke="#513415" strokeWidth="3"/>
   <ellipse cx="89" cy="130" rx="50" ry="6" fill="#d7a75b" stroke="#f0cf8e" strokeWidth="2"/><ellipse cx="411" cy="130" rx="50" ry="6" fill="#d7a75b" stroke="#f0cf8e" strokeWidth="2"/>
   <circle cx="250" cy="55" r="12" fill="url(#scale-brass)" stroke="#513415" strokeWidth="3"/><circle cx="250" cy="55" r="4" fill="#f7d999"/>
  </g>
 </svg>
}
export function Day11Scale({value,change,complete}:{value?:ScaleSession;change:(p:ScaleSession)=>void;complete:(answer:Hypothesis,p:ScaleSession)=>void}) {
 const [selected,setSelected]=useState<string|null>(null),[answerId,setAnswerId]=useState(''),[delta,setDelta]=useState(''),[message,setMessage]=useState(''),[confirmReset,setConfirmReset]=useState(false)
 if(!value)return <div className="luggage-start"><p>La bilancia consente tre pesate. Ogni nuova procedura sceglie una valigia speciale.</p><button className="primary" type="button" onClick={()=>change(newSession())}>Inizia la procedura</button></div>
 const p=value; const last=p.history.at(-1)?.outcome ?? null; const left=p.left,right=p.right
 const place=(side:'left'|'right'|'tray')=>{if(!selected)return;const l=left.filter(id=>id!==selected),r=right.filter(id=>id!==selected);if(side==='left'&&l.length>=5||side==='right'&&r.length>=5){setMessage('Il piatto contiene già cinque valigie.');return}if(side==='left')l.push(selected);if(side==='right')r.push(selected);change({...p,left:l,right:r});setSelected(null);setMessage('')}
 const confirmAnswer=()=>{if(!answerId||(delta!=='1'&&delta!=='-1')){setMessage('Seleziona una valigia e indica se è più pesante o più leggera.');return}complete({id:answerId,delta:Number(delta) as -1|1},p)}
 return <div className="luggage-puzzle">
  <div className="luggage-section-heading"><span>01</span><div><h3>Scegli le valigie</h3><p>Tocca una valigia, poi scegli su quale piatto metterla.</p></div></div>
  <div className="luggage-cabinet"><div className="luggage-cabinet-title" aria-hidden="true"><span>LINEA 24</span><strong>DEPOSITO BAGAGLI</strong><span>ARCHIVIO</span></div><div className="luggage-shelf" role="group" aria-label="Valigie da A a J">{ids.map(id=><button type="button" key={id} aria-pressed={selected===id} onClick={()=>setSelected(selected===id?null:id)} aria-label={`Valigia ${id}, ${left.includes(id)?'sul piatto sinistro':right.includes(id)?'sul piatto destro':'sullo scaffale'}`}><Suitcase id={id}/><span>{id}</span></button>)}</div></div>
  <p className={`luggage-selection${selected?' has-selection':''}`} aria-live="polite">{selected?`Valigia ${selected} selezionata: scegli dove metterla.`:'Seleziona una valigia per iniziare.'}</p>
  <div className="scale-stage"><Balance result={last}/></div>
  <div className="luggage-pans">{([{side:'left',title:'Piatto sinistro',items:left,button:'Metti a sinistra'}, {side:'right',title:'Piatto destro',items:right,button:'Metti a destra'}] as const).map(pan=><section key={pan.side}><div className="luggage-pan-heading"><span className="luggage-pan-mark" aria-hidden="true">◇</span><h3>{pan.title}</h3><span className="luggage-pan-count">{pan.items.length} / 5</span></div><div className="luggage-pan-contents" aria-label={`${pan.title}: ${pan.items.length ? pan.items.join(', ') : 'nessuna valigia'}`}>{pan.items.length ? pan.items.map(id=><span className="luggage-pan-tag" key={id} aria-hidden="true">{id}</span>) : <span className="luggage-pan-empty">Nessuna valigia</span>}</div><button type="button" disabled={!selected} onClick={()=>place(pan.side)}>{pan.button}</button></section>)}</div>
  <div className="luggage-tray-action"><button type="button" disabled={!selected} onClick={()=>place('tray')}>Riporta sullo scaffale</button></div>
  <section className="luggage-weigh-section"><div className="luggage-section-heading"><span>02</span><div><h3>Effettua la pesata</h3><p>Metti lo stesso numero di valigie sui due piatti, almeno una per lato.</p></div></div><div className="luggage-weigh"><button type="button" className="primary" disabled={p.history.length>=maxWeighings||!validPans(left,right)} onClick={()=>{const next=weigh(p);if(next){change(next);setMessage('');setSelected(null)}}}>Pesa</button><span>Pesate effettuate <strong>{p.history.length} / {maxWeighings}</strong></span></div></section>
  <section className="luggage-log"><div className="luggage-log-title"><span aria-hidden="true">◇</span><h3>Registro delle pesate</h3></div>{p.history.length===0?<p>Nessuna pesata registrata.</p>:<ol>{p.history.map((w,i)=><li key={i}><strong>Sinistra: {w.left.join(', ')} · Destra: {w.right.join(', ')}</strong><span>{w.outcome===0?'Equilibrio':w.outcome===1?'Sinistra più pesante':'Destra più pesante'}</span></li>)}</ol>}</section>
  <section className="luggage-answer-section"><div className="luggage-section-heading"><span>03</span><div><h3>Individua la valigia</h3><p>Quando le pesate ti permettono di riconoscerla, indica la tua risposta.</p></div></div><fieldset className="luggage-answer"><legend>Qual è la valigia speciale?</legend><fieldset className="luggage-answer-cases"><legend>Scegli una valigia</legend><div className="luggage-answer-grid">{ids.map(id=><label key={id} className={answerId===id?'is-chosen':''}><input type="radio" name="day11-answer-case" value={id} checked={answerId===id} onChange={()=>setAnswerId(id)} aria-label={`Valigia ${id}`}/><span aria-hidden="true">{id}</span></label>)}</div></fieldset><div className="luggage-answer-choices" role="group" aria-label="Differenza di peso"><label className={delta==='1'?'is-chosen':''}><input type="radio" name="day11-difference" value="1" checked={delta==='1'} onChange={e=>setDelta(e.target.value)}/> Più pesante</label><label className={delta==='-1'?'is-chosen':''}><input type="radio" name="day11-difference" value="-1" checked={delta==='-1'} onChange={e=>setDelta(e.target.value)}/> Più leggera</label></div><button type="button" className="primary" onClick={confirmAnswer}>Conferma risposta</button></fieldset></section>
  <Feedback message={message} kind="error"/>
  <div className="luggage-reset"><button type="button" onClick={()=>setConfirmReset(true)}>Ricomincia la procedura</button></div>{confirmReset && <ConfirmDialog title="Ricominciare la procedura?" description="Le pesate registrate saranno cancellate e verrà scelta una nuova valigia speciale." confirmLabel="Ricomincia" onCancel={()=>setConfirmReset(false)} onConfirm={()=>{change(newSession());setSelected(null);setAnswerId('');setDelta('');setMessage('');setConfirmReset(false)}}/>}
 </div>
}
