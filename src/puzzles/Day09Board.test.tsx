// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { DayPanel } from '../components/Game'
import { day09 } from '../content/day09'
import { Day09Board } from './Day09Board'
import { area, boards, expandedPorts, expandedState, floorCount, rotateExpanded, size } from '../content/day09-expanded'
import { emptyProgress, parseProgress } from '../game/progress'
import type { Progress } from '../game/progress'
afterEach(cleanup)
it('segnala il piano collegato e aggiorna lo stato quando il percorso si interrompe', async()=>{
 const route=[0,1,2,3,4,13,22,23,24,25,26,35,44,43,42,41,40,49,58,59,60,69,78,79,80]
 const dr=[-1,0,1,0],dc=[0,1,0,-1]
 const direction=(a:number,b:number)=>dr.findIndex((d,i)=>Math.floor(a/size)+d===Math.floor(b/size)&&a%size+dc[i]===b%size)
 let state=Array<number>(area*floorCount).fill(0);const actions:number[]=[]
 route.forEach((cell,i)=>{const incoming=i===0?3:direction(cell,route[i-1]),outgoing=i===route.length-1?1:direction(cell,route[i+1]);while(!expandedPorts(0,cell,state).includes(incoming)||!expandedPorts(0,cell,state).includes(outgoing)){state=rotateExpanded(state,cell);actions.push(cell)}})
 function Harness(){const [p,setP]=useState({actions,cursor:actions.length});return <Day09Board value={p} change={setP} complete={()=>{}}/>}
 expect(boards).toHaveLength(5);expect(expandedState({actions,cursor:actions.length})).toEqual(state)
 const user=userEvent.setup();render(<Harness/>);expect(screen.getByText(/Piano 1 collegato: il percorso/)).toBeTruthy()
 await user.click(screen.getByRole('button',{name:/Piano 1, binario riga 1, colonna 1/}));expect(screen.getByText('Piano 1: collegamento da completare.')).toBeTruthy()
})
it('rende ripetibile la rete senza cancellare i progressi precedenti',async()=>{
 const previous={...emptyProgress(),completedDayIds:[9],day09Board:{actions:[],cursor:0}} as Progress
 function Harness(){const [p,setP]=useState(previous);return <><DayPanel day={day09} progress={p} update={setP}/><output data-testid="save">{JSON.stringify(p)}</output></>}
 const user=userEvent.setup();render(<Harness/>);await user.click(screen.getByRole('button',{name:'Prova la nuova sfida del quadro'}));
 await user.click(screen.getByRole('button',{name:/Piano 1, binario riga 1, colonna 1/}));
 const p=parseProgress(screen.getByTestId('save').textContent!);expect(p?.completedDayIds).toContain(9);expect(p?.day09Expanded?.actions).toEqual([0]);expect(p?.day09Board).toEqual(previous.day09Board)
 await user.click(screen.getByRole('button',{name:'Piano 2'}));expect(screen.getByRole('group',{name:/Quadro, piano 2/})).toBeTruthy();await user.click(screen.getByRole('button',{name:'Annulla'}));expect(screen.getByText(/Manovre: 0/)).toBeTruthy()
})
