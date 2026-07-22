export interface SrsRecord {
  itemId: string
  strength: number
  lastSeenAt: number
  timesCorrect: number
  timesIncorrect: number
  intervalDays: number
}

const PROGRESSION = [1, 3, 7, 16, 35, 75]
const MS_PER_DAY = 86_400_000
const CORRECT_STEP = 0.25
const INCORRECT_STEP = 0.34

export function createSrsRecord(itemId: string): SrsRecord {
  return {
    itemId,
    strength: 0,
    lastSeenAt: Date.now(),
    timesCorrect: 0,
    timesIncorrect: 0,
    intervalDays: PROGRESSION[0],
  }
}

export function applyAnswer(record: SrsRecord, correct: boolean, now: number = Date.now()): SrsRecord {
  const currentIndex = Math.max(0, PROGRESSION.indexOf(record.intervalDays))

  if (correct) {
    const nextIndex = Math.min(currentIndex + 1, PROGRESSION.length - 1)
    return {
      ...record,
      strength: Math.min(1, record.strength + CORRECT_STEP),
      intervalDays: PROGRESSION[nextIndex],
      timesCorrect: record.timesCorrect + 1,
      lastSeenAt: now,
    }
  }

  const nextIndex = Math.max(currentIndex - 1, 0)
  return {
    ...record,
    strength: Math.max(0, record.strength - INCORRECT_STEP),
    intervalDays: PROGRESSION[nextIndex],
    timesIncorrect: record.timesIncorrect + 1,
    lastSeenAt: now,
  }
}

export function effectiveStrength(record: SrsRecord, now: number = Date.now()): number {
  const daysSince = (now - record.lastSeenAt) / MS_PER_DAY
  if (daysSince <= record.intervalDays) return record.strength
  const overDays = daysSince - record.intervalDays
  const decayFactor = Math.max(0, 1 - overDays / record.intervalDays)
  return record.strength * decayFactor
}
