export interface StreakState {
  count: number
  lastActivityDate: string | null
  freezeAvailable: boolean
}

const FREEZE_EARN_INTERVAL = 10
const MS_PER_DAY = 86_400_000

export function todayDateString(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10)
}

function daysBetween(a: string, b: string): number {
  return Math.round(
    (new Date(`${b}T00:00:00Z`).getTime() - new Date(`${a}T00:00:00Z`).getTime()) / MS_PER_DAY,
  )
}

export function recordActivity(state: StreakState, today: string = todayDateString()): StreakState {
  if (state.lastActivityDate === today) return state

  if (state.lastActivityDate === null) {
    return { count: 1, lastActivityDate: today, freezeAvailable: state.freezeAvailable }
  }

  const gap = daysBetween(state.lastActivityDate, today)
  let nextCount: number
  let freezeAvailable = state.freezeAvailable

  if (gap === 1) {
    nextCount = state.count + 1
  } else if (gap === 2 && state.freezeAvailable) {
    nextCount = state.count + 1
    freezeAvailable = false
  } else {
    nextCount = 1
  }

  if (nextCount % FREEZE_EARN_INTERVAL === 0) {
    freezeAvailable = true
  }

  return { count: nextCount, lastActivityDate: today, freezeAvailable }
}
