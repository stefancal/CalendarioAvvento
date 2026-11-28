// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { DayPanel } from '../components/Game'
import { day09 } from '../content/day09'
import { emptyProgress, parseProgress } from '../game/progress'
import type { Progress } from '../game/progress'
afterEach(cleanup)
it('rende ripetibile la rete senza cancellare i progressi precedenti',async()=>{
 const previous={...emptyProgress(),completedDayIds:[9],day09Board:{actions:[],cursor:0}} as Progress
 function Harness(){const [p,setP]=useState(previous);return <><DayPanel day={day09} progress={p} update={setP}/><output data-testid="save">{JSON.stringify(p)}</output></>}
 const user=userEvent.setup();render(<Harness/>);await user.click(screen.getByRole('button',{name:'Prova la nuova sfida del quadro'}));
 await user.click(screen.getByRole('button',{name:/Piano 1, binario riga 1, colonna 1/}));
 const p=parseProgress(screen.getByTestId('save').textContent!);expect(p?.completedDayIds).toContain(9);expect(p?.day09Expanded?.actions).toEqual([0]);expect(p?.day09Board).toEqual(previous.day09Board)
 await user.click(screen.getByRole('button',{name:'Piano 2'}));expect(screen.getByRole('group',{name:/Quadro, piano 2/})).toBeTruthy();await user.click(screen.getByRole('button',{name:'Annulla'}));expect(screen.getByText(/Manovre: 0/)).toBeTruthy()
})
