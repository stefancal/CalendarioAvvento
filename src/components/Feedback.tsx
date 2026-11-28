export type FeedbackKind = 'error' | 'warning' | 'success' | 'info'
export function Feedback({message,kind='error'}:{message:string;kind?:FeedbackKind}) {
 const title:Record<FeedbackKind,string>={error:'Da controllare',warning:'Attenzione',success:'Operazione riuscita',info:'Aggiornamento'}
 return <div role="status" aria-live="polite" className={`game-feedback${message?` game-feedback--${kind}`:''}`}>{message&&<><span className="game-feedback-icon" aria-hidden="true">{kind==='success'?'✓':kind==='info'?'i':'!'}</span><div className="game-feedback-copy"><strong>{title[kind]}</strong>{message.split(/(?<=\.)\s+/).map((line,index)=><p key={index}>{line}</p>)}</div></>}</div>
}
