import { useState } from 'react'
import { assetManifest } from '../content/assets'
import type { ItemUse } from '../content/itemUses'
import type { InventoryItem } from '../game/types'
import type { Progress } from '../game/progress'
import { itemInventoryState, applyItemUse } from '../game/itemUses'

function ItemPreview({item}: {item: InventoryItem}) {
  const [failed, setFailed] = useState(false)
  const src = assetManifest.items[item.id]?.image ?? item.image
  return <span className="item-use-art" aria-hidden="true">{src && !failed ? <img src={src} alt="" loading="lazy" onError={() => setFailed(true)}/> : <span className="image-fallback">◇</span>}</span>
}

export function ItemUseGate({use, items, progress, update}:{use:ItemUse; items:InventoryItem[]; progress:Progress; update:(next:Progress)=>void}) {
  const [selected, setSelected] = useState('')
  const [message, setMessage] = useState('')
  const available = items.filter(item => itemInventoryState(item, progress) === 'active')
  const required = items.find(item => item.id === use.itemId)
  const missingRequired = required && itemInventoryState(required, progress) === 'undiscovered'
  return <section className="item-use-gate" aria-label={use.target}>
    <div className="item-use-intro"><p className="eyebrow">Un oggetto del viaggio</p><h2>{use.target}</h2><p>{use.before}</p></div>
    {missingRequired ? <p className="item-use-missing">Non hai ancora l’oggetto necessario. Torna al calendario e completa la giornata {required.acquiredByDay} per ottenerlo.</p> : <><fieldset><legend>Scegli un oggetto da usare</legend><div className="item-use-options">{available.length ? available.map(item => <label className={`item-use-choice${selected === item.id ? ' is-selected' : ''}`} key={item.id}><input type="radio" name={`item-${use.id}`} checked={selected === item.id} onChange={() => { setSelected(item.id); setMessage('') }}/><ItemPreview item={item}/><span className="item-use-name">{item.title}</span></label>) : <p>Non hai ancora oggetti da usare. Puoi tornare al calendario per recuperare le tappe precedenti.</p>}</div></fieldset>
    <button className="primary" type="button" disabled={!selected} onClick={() => {const next=applyItemUse(progress,use,items.find(item => item.id === selected)); if (next === progress) setMessage('Qui questo oggetto non sembra servire.'); else {setMessage('');update(next)}}}>Usa oggetto</button>
    <p role="status" aria-live="polite">{message}</p></>}
  </section>
}
