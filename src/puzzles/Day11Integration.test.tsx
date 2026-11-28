// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup,render,screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { DayPanel } from '../components/Game'
import { day11 } from '../content/day11'
import { weigh } from '../content/day11-mechanics'
import { emptyProgress,parseProgress } from '../game/progress'
import type { Progress } from '../game/progress'
import type { ScaleSession } from '../content/day11-mechanics'
afterEach(cleanup)
it('completa solo con una deduzione dimostrata e conserva il risultato',async()=>{
 let p:ScaleSession={secret:{id:'A',delta:1},history:[],left:[],right:[]}
 for(const [left,right] of [['ABCD','EFGH'],['ABEF','CDGH'],['AC','BD']])p=weigh({...p,left:[...left],right:[...right]})!
 function Harness(){const [progress,update]=useState<Progress>({...emptyProgress(),day11Scale:p});return <><DayPanel day={day11} progress={progress} update={update}/><output data-testid="backup">{JSON.stringify(progress)}</output></>}
 const user=userEvent.setup();render(<Harness/>);await user.click(screen.getByRole('radio',{name:'Valigia A'}));await user.click(screen.getByLabelText('Più leggera'));await user.click(screen.getByRole('button',{name:'Conferma risposta'}));expect(screen.queryByText('Tappa completata')).toBeNull()
 await user.click(screen.getByLabelText('Più pesante'));await user.click(screen.getByRole('button',{name:'Conferma risposta'}));expect(screen.getByText('Tappa completata')).toBeTruthy();const saved=parseProgress(screen.getByTestId('backup').textContent!);expect(saved?.completedDayIds).toEqual([11]);expect(saved?.day11Scale).toEqual(p)
})
