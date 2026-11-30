/** Asset facoltativi: percorsi pubblici a partire da /assets/. Nessun contenuto è pronto finché non viene approvato. */
export type AssetManifest = {
  logo: string | null
  logoBanner?: string | null
  sackIcon?: string | null
  lumi?: string | null
  favicon: string | null
  calendar: string | null
  calendarIllustration?: string | null
  diary: string | null
  diaryIllustrations?: Partial<Record<number, { src: string; alt: string }>>
  chapters: Partial<Record<number, string>>
  days: Partial<Record<number, string>>
  scenes?: Partial<Record<number, string>>
  documents: Partial<Record<number, Record<string, string>>>
  items: Record<string, { silhouette?: string; image?: string }>
}
export const assetManifest: AssetManifest = {
  logo: '/assets/ui/logo.png', logoBanner: '/assets/ui/logoBanner.png', sackIcon: '/assets/ui/sack.png', lumi: '/assets/ui/lumi.png', favicon: '/assets/ui/logo.png', calendar: null,
  calendarIllustration: '/assets/ui/24train.png', diary: null, diaryIllustrations: {},
  chapters: {}, days: {}, scenes: { 1: `${import.meta.env.BASE_URL}assets/days/day-01/day1.png`, 2: `${import.meta.env.BASE_URL}assets/days/day-02/day2.png`, 3: `${import.meta.env.BASE_URL}assets/days/day-03/day3.png`, 4: `${import.meta.env.BASE_URL}assets/days/day-04/day4.png`, 5: `${import.meta.env.BASE_URL}assets/days/day-05/day5.png`, 6: `${import.meta.env.BASE_URL}assets/days/day-06/day6.png`, 7: `${import.meta.env.BASE_URL}assets/days/day-07/scene.png`, 8: `${import.meta.env.BASE_URL}assets/days/day-08/scene.png` }, documents: { 18: { manual: `${import.meta.env.BASE_URL}assets/days/day-18/manual.png` }, 17: Object.fromEntries(['postcard1', 'postcard2', 'postcard3', 'postcard4', 'letter'].map(id => [id, `${import.meta.env.BASE_URL}assets/days/day-17/${id}.png`])), 16: Object.fromEntries(['ingredients', 'reactions', 'notes'].map(id => [id, `${import.meta.env.BASE_URL}assets/days/day-16/${id}.png`])), 15: Object.fromEntries(['mosaic', 'experiments', 'notes'].map(id => [id, `${import.meta.env.BASE_URL}assets/days/day-15/${id}.png`])), 14: Object.fromEntries(['register', 'tests', 'command'].map(id => [id, `${import.meta.env.BASE_URL}assets/days/day-14/${id}.png`])), 13: Object.fromEntries(['chart', 'atlas', 'notes'].map(id => [id, `${import.meta.env.BASE_URL}assets/days/day-13/${id}.png`])), 12: Object.fromEntries(['letters', 'register', 'stamps'].map(id => [id, `${import.meta.env.BASE_URL}assets/days/day-12/${id}.png`])), 11: { manual: `${import.meta.env.BASE_URL}assets/days/day-11/manual.png` }, 10: { manual: `${import.meta.env.BASE_URL}assets/days/day-10/manual.png` }, 9: { manual: `${import.meta.env.BASE_URL}assets/days/day-09/manual.png` }, 1: { letter: '/assets/days/day-01/letter.png', ticket: '/assets/days/day-01/ticket.png', register: '/assets/days/day-01/railway-register.png' }, 2: Object.fromEntries(['clocks', 'routes', 'tickets'].map(id => [id, `${import.meta.env.BASE_URL}assets/days/day-02/${id}.png`])), 3: Object.fromEntries(['board', 'register', 'notice'].map(id => [id, `${import.meta.env.BASE_URL}assets/days/day-03/${id}.png`])), 4: Object.fromEntries(['circuit', 'maintenance'].map(id => [id, `${import.meta.env.BASE_URL}assets/days/day-04/${id}.png`])), 5: Object.fromEntries(['card', 'manual', 'message'].map(id => [id, `${import.meta.env.BASE_URL}assets/days/day-05/${id}.png`])), 6: Object.fromEntries(['clocks', 'register', 'note1', 'note2'].map(id => [id, `${import.meta.env.BASE_URL}assets/days/day-06/${id}.png`])), 7: Object.fromEntries(['photos', 'catalog', 'negatives'].map(id => [id, `${import.meta.env.BASE_URL}assets/days/day-07/${id}.png`])), 8: Object.fromEntries(['telegrams', 'decoder', 'protocol'].map(id => [id, `${import.meta.env.BASE_URL}assets/days/day-08/${id}.png`])) }, items: { 'token-24': { image: `${import.meta.env.BASE_URL}assets/days/day-01/metal-token.png` }, 'ticket-046': { image: `${import.meta.env.BASE_URL}assets/days/day-02/sign.png` }, 'key-24': { image: `${import.meta.env.BASE_URL}assets/days/day-05/key.png` }, 'watch-37': { image: `${import.meta.env.BASE_URL}assets/days/day-06/watch.png` }, 'recovered-photo': { image: `${import.meta.env.BASE_URL}assets/days/day-07/photo.png` }, 'cabin-token': { image: `${import.meta.env.BASE_URL}assets/days/day-08/token.png` } },
}
/** Le sei fasce di quattro giornate sono provvisorie; le immagini del giorno hanno precedenza. */
export function dayBackground(day: number, manifest: AssetManifest = assetManifest): string | null {
  if (!Number.isInteger(day) || day < 1 || day > 24) return null
  return manifest.days[day] ?? manifest.chapters[Math.ceil(day / 4)] ?? null
}
