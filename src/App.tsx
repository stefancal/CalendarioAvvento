import { ConfirmDialog } from './components/ConfirmDialog'
import { InstallHelp } from './components/InstallHelp'
import { useEffect, useRef, useState } from 'react'
import { useMusic } from './music'
import { MusicButton, MusicPlayer, MusicSettings } from './components/Music'
import { DayPanel, Inventory } from './components/Game'
import { ItemUseGate } from './components/ItemUseGate'
import { itemUseForDay } from './content/itemUses'
import { Diary } from './components/Diary'
import { Lumi } from './components/Lumi'
import { items } from './content/items'
import { assetManifest } from './content/assets'
import { ChapterHeader, DayScene, StoryChapter } from './components/DayChapter'
import { earnedDays, itemState } from './game/engine'
import { days } from './content/days'
import { currentDay, dayAccess } from './game/date'
import { parseRoute, routeHash, type Route } from './game/routes'
import { emptyProgress, hasInvalidSavedProgress, loadProgress, parseProgress, saveProgress, type Progress } from './game/progress'
import type { InventoryItem } from './game/types'

type View = 'calendario' | 'diario' | 'giorno'
type Overlay = 'sack' | 'settings' | null
// Inserire il nome dell'autore quando sarà disponibile.
const creator = ''
export default function App() {
  const music = useMusic()
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash))
  const view = route.view
  const [selected, setSelected] = useState<number | null>(() => { const p = loadProgress(); return p.lastVisitedDay ?? currentDay() })
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [notice, setNotice] = useState(() => hasInvalidSavedProgress() ? 'Il salvataggio presente non è leggibile o è incompatibile. Non verrà sovrascritto; puoi importare un backup o cancellarlo dopo conferma.' : '')
  const [confirmation, setConfirmation] = useState<{type:'reset'} | {type:'import'; progress:Progress} | null>(null)
  useEffect(() => {
    if (notice !== 'Progressi cancellati.') return
    const timer = window.setTimeout(() => setNotice(''), 5000)
    return () => window.clearTimeout(timer)
  }, [notice])
  const [reward, setReward] = useState<InventoryItem[]>([])
  const [rewardId, setRewardId] = useState(0)
  const [logoFailed, setLogoFailed] = useState(false)
  const [bannerFailed, setBannerFailed] = useState(false)
  const [sackIconFailed, setSackIconFailed] = useState(false)
  const [trainFailed, setTrainFailed] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const initialRouteSync = useRef(false)
  const [now, setNow] = useState(() => new Date())
  const [previewDays, setPreviewDays] = useState(false)
  useEffect(() => { if (!rewardId) return; const timer = window.setTimeout(() => setReward([]), 5500); return () => window.clearTimeout(timer) }, [rewardId])
  const showReward = (earned: InventoryItem[]) => { setReward(earned); setRewardId(id => id + 1) }
  const canOpen = (day: number) => (import.meta.env.DEV && previewDays) || ['available', 'completed'].includes(dayAccess(day, progress.completedDayIds, now).status)
  useEffect(() => {
    const refresh = () => { const next = new Date(); setNow(previous => currentDay(previous) === currentDay(next) ? previous : next) }
    const timer = window.setInterval(refresh, 1000)
    window.addEventListener('focus', refresh)
    window.addEventListener('pageshow', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => { window.clearInterval(timer); window.removeEventListener('focus', refresh); window.removeEventListener('pageshow', refresh); document.removeEventListener('visibilitychange', refresh) }
  }, [])
  const updateProgress = (next: Progress, replaceInvalid = false) => { setProgress(next); const saved = saveProgress(next, replaceInvalid); if (!saved) setNotice(hasInvalidSavedProgress() ? 'Il salvataggio presente non è leggibile o è incompatibile e non verrà sovrascritto. Importa un backup o cancellalo dopo conferma.' : 'Impossibile salvare nel browser. I progressi potrebbero andare persi.'); return saved }
  useEffect(() => { const dialog = dialogRef.current; if (!dialog) return; if (overlay && !dialog.open) dialog.showModal(); if (!overlay && dialog.open) dialog.close() }, [overlay])
  const applyRoute = (next: Route) => {
    setRoute(next)
    if (next.view === 'giorno' && next.day !== null && canOpen(next.day)) {
      setSelected(next.day)
    }
  }
  useEffect(() => {
    const sync = () => {
      const next = parseRoute(window.location.hash)
      setRoute(next)
      if (next.view !== 'giorno' || next.day === null) return
      const accessible = ['available', 'completed'].includes(dayAccess(next.day, progress.completedDayIds, new Date()).status)
      if (accessible || (import.meta.env.DEV && previewDays)) setSelected(next.day)
      if (accessible && progress.lastVisitedDay !== next.day) updateProgress({...progress, lastVisitedDay: next.day})
    }
    if (!initialRouteSync.current) { initialRouteSync.current = true; sync() }
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => { window.removeEventListener('popstate', sync); window.removeEventListener('hashchange', sync) }
  }, [previewDays, progress])
  const navigate = (next: Route) => {
    const hash = routeHash(next)
    if (window.location.hash !== hash) window.history.pushState(null, '', hash)
    applyRoute(next)
  }
  const setView = (view: View) => navigate(view === 'giorno' ? {view, day: selected && canOpen(selected) ? selected : days.find(day => canOpen(day.day) && !progress.completedDayIds.includes(day.day))?.day ?? currentDay(now)} : {view})
  const openDay = (day: number) => { if (!canOpen(day)) { if (dayAccess(day, progress.completedDayIds, now).status === 'blocked') navigate({view:'giorno', day}); return } if (['available', 'completed'].includes(dayAccess(day, progress.completedDayIds, now).status)) updateProgress({ ...progress, lastVisitedDay: day }); navigate({view:'giorno', day}) }
  const exportProgress = () => { const url = URL.createObjectURL(new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' })); const a = document.createElement('a'); a.href = url; a.download = 'linea24-progressi.json'; a.click(); URL.revokeObjectURL(url) }
  const importProgress = async (file: File | undefined) => {
    if (!file) return
    try { const parsed = parseProgress(await file.text()); if (!parsed) { setNotice('Backup non valido: nessun progresso è stato modificato.'); return } setConfirmation({type:'import',progress:parsed}) } catch { setNotice('Impossibile leggere il backup.') }
    finally { if (fileRef.current) fileRef.current.value = '' }
  }
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel=icon]')
    if (!link || !assetManifest.favicon) return
    link.href = assetManifest.favicon
    const fallback = () => { link.href = 'data:,' }
    link.addEventListener('error', fallback)
    return () => { link.removeEventListener('error', fallback); link.href = 'data:,' }
  }, [])
  const today = currentDay(now)
  const earnedAll = earnedDays(days, progress)
  const earned = earnedAll.filter(day => canOpen(day.day))
  const acquiredDays = earnedAll.map(day => day.day)
  const routeDay = route.view === 'giorno' ? route.day ?? selected ?? today : selected ?? today
  const selectedDay = days.find(day => day.day === routeDay)
  const background = view === 'calendario' ? assetManifest.calendar : view === 'diario' ? assetManifest.diary : null
  return <div className={`${background ? 'app has-backdrop' : 'app'}${view === 'giorno' ? ' app-day' : ''}`} style={background ? { backgroundImage: `linear-gradient(var(--backdrop-veil), var(--backdrop-veil)), url(${JSON.stringify(background)})` } : undefined}>
    <header className="topbar"><div className="brand">{assetManifest.logoBanner && !bannerFailed ? <img className="brand-banner" src={assetManifest.logoBanner} alt="L’ultimo treno per Natale — La Linea 24" onError={() => setBannerFailed(true)}/> : <>{assetManifest.logo && !logoFailed ? <img className="brand-logo" src={assetManifest.logo} alt="" onError={() => setLogoFailed(true)}/> : <span className="brand-mark" aria-hidden="true">24</span>}<div><span className="eyebrow">L’ultimo treno per Natale</span><strong>La Linea 24</strong></div></>}</div><nav aria-label="Navigazione principale">{(['calendario', 'diario', 'giorno'] as View[]).map(item => <button key={item} className={view === item ? 'nav-active' : ''} aria-current={view === item ? 'page' : undefined} onClick={() => setView(item)}>{item[0].toUpperCase() + item.slice(1)}</button>)}</nav><div className="nav-tools"><MusicButton music={music}/><div className="journey-plaque" role="status" aria-label={`Viaggio: ${progress.completedDayIds.length} giornate completate su 24`}><span>LINEA 24 &#183; VIAGGIO</span><strong><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M6 17h12M8 17l-2 3m10-3 2 3M7 14V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v9a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3Zm0-4h10M10 14h.01M14 14h.01"/></svg>{String(progress.completedDayIds.length).padStart(2, '0')} / 24</strong></div></div></header>
    <MusicPlayer music={music}/>
    <main className={view === 'giorno' ? 'day-main' : undefined}>
      {view === 'calendario' && <>{import.meta.env.DEV && <div className="preview-toggle"><button type="button" aria-pressed={previewDays} onClick={() => setPreviewDays(!previewDays)}>{previewDays ? 'Disattiva prova calendario' : 'Prova: apri tutte le giornate'}</button><span>Solo sviluppo: le giornate in preparazione non sono giocabili.</span></div>}<div className="page-heading"><div><p className="eyebrow">Dicembre 2026 · 24 tappe</p><h1>Calendario</h1><p>Una porta al giorno, dal 1° al 24 dicembre. Le tappe già aperte restano accessibili.</p></div><div className="heading-note">Il viaggio prende forma<br/><strong>un giorno alla volta</strong></div></div>{assetManifest.calendarIllustration && !trainFailed && <img className="calendar-illustration" src={assetManifest.calendarIllustration} alt="Un treno d'inverno illuminato, con la scritta Linea 24" onError={() => setTrainFailed(true)}/>}<div className="calendar-grid">{days.map(({ day }) => {
        const access = dayAccess(day, progress.completedDayIds, now)
        const unlocked = canOpen(day)
        const done = access.status === 'completed'
        const blocked = !unlocked && access.status === 'blocked'
        const label = done ? 'completato' : unlocked ? 'disponibile' : blocked ? `completa prima il giorno ${access.missingDay}` : `si apre il ${day} dicembre 2026`
        return <button className={'door ' + (done ? 'done' : unlocked ? 'open' : blocked ? 'sequence-blocked' : 'locked')} key={day} onClick={() => openDay(day)} disabled={!unlocked && !blocked} aria-label={`${day} dicembre, ${label}${today === day ? ', giorno corrente' : ''}`}><span className="door-top">{today === day ? 'GIORNO CORRENTE' : 'DICEMBRE'}</span><span className="door-number">{String(day).padStart(2, '0')}</span><span className="door-bottom">{done ? 'Completato' : unlocked ? 'Apri la tappa →' : blocked ? `Completa il giorno ${access.missingDay}` : `Dal ${day} dicembre`}</span></button>
      })}</div></>}
      {days.map(day => {
        const id = day.day, use = day.status === 'ready' ? itemUseForDay(id) : undefined, done = progress.completedDayIds.includes(id), used = !!use && !!progress.completedItemUseIds?.includes(use.id)
        const gated = !!use && !done && !used
        if (!canOpen(id)) return null
        const intro = day.status === 'ready' ? day.introWithoutRequiredItems && day.requiredItems?.some(required => { const item = items.find(candidate => candidate.id === required.itemId); return !item || itemState(item, acquiredDays) === 'undiscovered' }) && done && !used ? day.introWithoutRequiredItems : day.intro : ''
        const position = use ? intro.indexOf(use.splitAt) : -1
        const split = !!use && position >= 0 && (!done || used)
        const before = split ? intro.slice(0,position).trim() : intro
        const after = split ? intro.slice(position + (use.replace?.length ?? 0)).trim() : ''
        return <section key={id} className="day-page" hidden={view !== 'giorno' || routeDay !== id}><ChapterHeader day={id} title={day.status === 'ready' ? day.title : undefined}/>{day.status === 'ready' && <>{(!use?.sceneAfter || !split) && <DayScene day={id}/>}<StoryChapter text={split && use && !gated ? [before, use.before, use.success, ...(!use.sceneAfter ? [after] : [])].filter(Boolean).join('\n\n') : before}/>{split && use && (gated ? <ItemUseGate use={use} items={items} progress={progress} update={updateProgress}/> : use.sceneAfter && <><DayScene day={id}/><StoryChapter text={after}/></>)}</>}{!gated && <DayPanel day={day} progress={progress} update={updateProgress} inventory={items} completedDays={acquiredDays} onReward={showReward}/>}<div className="day-return"><button className="day-return-button" onClick={() => setView('calendario')}><span aria-hidden="true">&#8592;</span> Torna al calendario</button></div></section>
      })}
      {view === 'giorno' && (!selectedDay || !canOpen(selectedDay.day)) && <section className="content-page"><h1>Il tuo viaggio</h1><div className="paper">{selectedDay && dayAccess(selectedDay.day, progress.completedDayIds, now).status === 'blocked' ? <><h2>Il viaggio non può ancora proseguire</h2><p>Il viaggio non può ancora proseguire. Ci sono ricordi lungo la Linea 24 che attendono di essere ritrovati.</p><p>Completa prima la giornata {Array.from({length:selectedDay.day - 1}, (_, index) => index + 1).find(day => !progress.completedDayIds.includes(day))}.</p></> : <h2>{selectedDay ? `Questa tappa si apre il ${selectedDay.day} dicembre 2026` : 'La prima tappa si apre il 1° dicembre 2026'}</h2>}<p>Puoi tornare al calendario per consultare le tappe disponibili.</p><button className="primary" onClick={() => setView('calendario')}>Vai al calendario</button></div></section>}
      {view === 'diario' && <Diary earned={earned} openDay={openDay}/>}
    </main>
    {view !== 'giorno' && <footer className="site-footer">
      <div className="footer-brand">{assetManifest.logo && !logoFailed && <img src={assetManifest.logo} alt="" onError={() => setLogoFailed(true)}/>}<div><strong>La Linea 24</strong><p>L’ultimo treno per Natale</p>{creator && <p>Realizzato da {creator}</p>}</div></div>
      <button className="settings footer-settings" onClick={() => setOverlay('settings')}>Backup progressi</button>
    </footer>}
    {view === 'giorno' && selectedDay && canOpen(selectedDay.day) && <Lumi key={selectedDay.day} day={selectedDay} progress={progress} update={updateProgress}/>}
    <div className="reward-announcement" role="status" aria-live="polite">{reward.length > 0 && <div className="reward-notice" key={rewardId}><span className="reward-spark" aria-hidden="true">&#10022;</span><span><strong>{reward.length === 1 ? reward[0].title : reward.map(item => item.title).join(', ')}</strong><br/> {reward.length === 1 ? 'Aggiunto al sacchetto degli indizi' : 'Aggiunti al sacchetto degli indizi'}</span></div>}</div>
    {reward.length > 0 && <span className="reward-flight" key={rewardId} aria-hidden="true">{(assetManifest.items[reward[0].id]?.image ?? reward[0].image) ? <img src={assetManifest.items[reward[0].id]?.image ?? reward[0].image} alt="" onError={event => { event.currentTarget.style.display = 'none' }}/> : '✦'}</span>}
    <button className={`sack-button${reward.length ? ' sack-reward' : ''}`} onClick={() => setOverlay('sack')} aria-label="Apri sacchetto degli indizi">{assetManifest.sackIcon && !sackIconFailed ? <img className="sack-icon" src={assetManifest.sackIcon} alt="" onError={() => setSackIconFailed(true)}/> : <span className="sack-symbol" aria-hidden="true">◇</span>}</button>
    <dialog ref={dialogRef} className={overlay === 'sack' ? 'inventory-drawer' : 'settings-dialog'} aria-labelledby="overlay-title" onClose={() => setOverlay(null)} onClick={e => { if (e.target === e.currentTarget) setOverlay(null) }}><div className="dialog-header"><div><p className="eyebrow">La Linea 24</p><h2 id="overlay-title">{overlay === 'sack' ? 'Sacchetto degli indizi' : 'Aiuto e backup'}</h2></div><button className="close" onClick={() => setOverlay(null)} aria-label="Chiudi">×</button></div>{overlay === 'sack' ? <div className="dialog-body"><Inventory items={items} completed={acquiredDays} progress={progress}/></div> : <div className="dialog-body settings-body"><MusicSettings music={music}/><section className="settings-backup"><p className="settings-section-label">Il tuo viaggio</p><h3>Conserva i tuoi progressi</h3><p>I progressi sono salvati su questo browser. Puoi esportare un backup e importarlo su un altro dispositivo.</p><div className="actions"><button className="primary" onClick={exportProgress}>Esporta JSON</button><button className="secondary" onClick={() => fileRef.current?.click()}>Importa JSON</button><input ref={fileRef} hidden type="file" accept="application/json,.json" onChange={e => void importProgress(e.target.files?.[0])}/></div><button className="text-button" onClick={() => setConfirmation({type:'reset'})}>Cancella progressi</button></section><InstallHelp/></div>}{notice && <p className="notice" role="status">{notice}</p>}</dialog>
    {confirmation && <ConfirmDialog title={confirmation.type === 'reset' ? 'Cancellare i progressi?' : 'Importare il backup?'} description={confirmation.type === 'reset' ? 'I progressi salvati su questo browser saranno cancellati.' : 'I progressi attuali su questo browser saranno sostituiti da quelli del backup.'} confirmLabel={confirmation.type === 'reset' ? 'Cancella progressi' : 'Importa backup'} onCancel={() => setConfirmation(null)} onConfirm={() => { if (confirmation.type === 'reset') { const saved=updateProgress(emptyProgress(), true); setSelected(currentDay(now)); if(saved)setNotice('Progressi cancellati.') } else { const parsed=confirmation.progress; const saved=updateProgress(parsed, true); setSelected(parsed.lastVisitedDay && ['available', 'completed'].includes(dayAccess(parsed.lastVisitedDay, parsed.completedDayIds, now).status) ? parsed.lastVisitedDay : currentDay(now)); if(saved)setNotice('Backup importato.') } setConfirmation(null) }}/>}
    {notice && !overlay && <p className="floating-notice" role="status">{notice}</p>}
  </div>
}
