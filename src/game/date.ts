export function romeDate(now = new Date()): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(now)
  const get = (type: string) => Number(parts.find(part => part.type === type)?.value)
  return { year: get('year'), month: get('month'), day: get('day') }
}
export function isUnlocked(day: number, now = new Date()): boolean {
  if (!Number.isInteger(day) || day < 1 || day > 24) return false
  const date = romeDate(now)
  return date.year > 2026 || (date.year === 2026 && date.month === 12 && date.day >= day)
}
export type DayAccess = { status: 'available' | 'completed' | 'future' } | { status: 'blocked'; missingDay: number }

export function dayAccess(day: number, completedDays: readonly number[], now = new Date()): DayAccess {
  if (!Number.isInteger(day) || day < 1 || day > 24) return { status: 'future' }
  if (completedDays.includes(day)) return { status: 'completed' }
  if (!isUnlocked(day, now)) return { status: 'future' }
  for (let previous = 1; previous < day; previous++) {
    if (!completedDays.includes(previous)) return { status: 'blocked', missingDay: previous }
  }
  return { status: 'available' }
}
export function currentDay(now = new Date()): number | null {
  const date = romeDate(now)
  if (date.year < 2026 || (date.year === 2026 && date.month < 12)) return null
  return date.year > 2026 ? 24 : Math.min(date.day, 24)
}
