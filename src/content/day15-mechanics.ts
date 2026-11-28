export const frequencies = ['W','R','B','G','Y','P'] as const
export type Frequency = typeof frequencies[number]
export const frequencyInfo:Record<Frequency,{name:string;symbol:string;shape:string}>={W:{name:'Avorio',symbol:'○',shape:'cerchio'},R:{name:'Rosso',symbol:'△',shape:'triangolo'},B:{name:'Blu',symbol:'◇',shape:'rombo'},G:{name:'Verde',symbol:'✚',shape:'croce'},Y:{name:'Oro',symbol:'★',shape:'stella'},P:{name:'Viola',symbol:'☾',shape:'mezzaluna'}}
export const composition:Record<Frequency,Record<Frequency,Frequency>>={W:{W:'W',R:'R',B:'B',G:'G',Y:'Y',P:'P'},R:{W:'R',R:'B',B:'W',G:'Y',Y:'P',P:'G'},B:{W:'B',R:'W',B:'R',G:'P',Y:'G',P:'Y'},G:{W:'G',R:'P',B:'Y',G:'W',Y:'B',P:'R'},Y:{W:'Y',R:'G',B:'P',G:'R',Y:'W',P:'B'},P:{W:'P',R:'Y',B:'G',G:'B',Y:'R',P:'W'}}
export const mosaic:Frequency[][]=[['R','G','B','Y','R','P'],['P','R','G','W','Y','B'],['G','B','P','R','Y','G'],['Y','G','R','P','B','Y'],['B','P','G','Y','R','B'],['R','R','Y','B','P','G']]
export const experiments:[Frequency,Frequency,Frequency][]=[['W','R','R'],['G','W','G'],['R','R','B'],['B','B','R'],['R','B','W'],['G','G','W'],['Y','Y','W'],['P','P','W'],['R','G','Y'],['G','R','P'],['R','Y','P'],['G','B','Y'],['G','Y','B'],['Y','G','R'],['P','G','B'],['Y','R','G'],['R','P','G'],['B','P','Y'],['P','B','G']]
export const reduceRow=(row:Frequency[]):Frequency=>row.reduce<Frequency>((current,next)=>composition[current][next],'W')
export const solution=mosaic.map(reduceRow)
export type FrequencyDraft=(Frequency|null)[]
export const emptyFrequencies=():FrequencyDraft=>Array(6).fill(null)
export function validFrequencyDraft(value:unknown):value is FrequencyDraft{return Array.isArray(value)&&value.length===6&&value.every(v=>v===null||frequencies.includes(v))}
export function validateFrequencies(value:unknown):boolean{return validFrequencyDraft(value)&&value.every((v,i)=>v===solution[i])}
