import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { isLessonUnlocked } from '../data/course'
import { PROGRESS_KEY, readJson, writeJson } from '../storage/localStorageKeys'
import { recordActivity, todayDateString, type StreakState } from '../engine/streak'

interface PersistedProgress {
  totalXp: number
  completedLessonIds: string[]
  streak: StreakState
  longestStreak: number
  todayXp: number
  todayDate: string | null
  dailyGoalXp: number
  activityLog: Record<string, number>
  perfectLessonCount: number
  joinDate: string
}

const DEFAULT_PROGRESS: PersistedProgress = {
  totalXp: 0,
  completedLessonIds: [],
  streak: { count: 0, lastActivityDate: null, freezeAvailable: false },
  longestStreak: 0,
  todayXp: 0,
  todayDate: null,
  dailyGoalXp: 20,
  activityLog: {},
  perfectLessonCount: 0,
  joinDate: todayDateString(),
}

interface ProgressContextValue {
  totalXp: number
  level: number
  completedLessonIds: Set<string>
  streakCount: number
  longestStreak: number
  freezeAvailable: boolean
  todayXp: number
  dailyGoalXp: number
  activityLog: Record<string, number>
  perfectLessonCount: number
  joinDate: string
  isLessonComplete: (lessonId: string) => boolean
  isLessonUnlocked: (lessonId: string) => boolean
  completeLesson: (lessonId: string, xpEarned: number, isPerfect: boolean) => void
  recordReviewSession: (xpEarned?: number) => void
  setDailyGoalXp: (xp: number) => void
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function levelForXp(totalXp: number): number {
  return Math.max(1, Math.floor(Math.sqrt(totalXp / 50)) + 1)
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<PersistedProgress>(() => ({
    ...DEFAULT_PROGRESS,
    ...readJson(PROGRESS_KEY, DEFAULT_PROGRESS),
  }))

  const completedLessonIds = useMemo(
    () => new Set(progress.completedLessonIds),
    [progress.completedLessonIds],
  )

  function addXpAndActivity(prev: PersistedProgress, xpEarned: number): PersistedProgress {
    const today = todayDateString()
    const todayXp = prev.todayDate === today ? prev.todayXp + xpEarned : xpEarned
    const streak = recordActivity(prev.streak, today)
    return {
      ...prev,
      totalXp: prev.totalXp + xpEarned,
      streak,
      longestStreak: Math.max(prev.longestStreak, streak.count),
      todayXp,
      todayDate: today,
      activityLog: { ...prev.activityLog, [today]: (prev.activityLog[today] ?? 0) + xpEarned },
    }
  }

  function completeLesson(lessonId: string, xpEarned: number, isPerfect: boolean) {
    setProgress((prev) => {
      const withActivity = addXpAndActivity(prev, xpEarned)
      const next: PersistedProgress = {
        ...withActivity,
        completedLessonIds: prev.completedLessonIds.includes(lessonId)
          ? prev.completedLessonIds
          : [...prev.completedLessonIds, lessonId],
        perfectLessonCount: prev.perfectLessonCount + (isPerfect ? 1 : 0),
      }
      writeJson(PROGRESS_KEY, next)
      return next
    })
  }

  function recordReviewSession(xpEarned: number = 0) {
    setProgress((prev) => {
      const next = addXpAndActivity(prev, xpEarned)
      writeJson(PROGRESS_KEY, next)
      return next
    })
  }

  function setDailyGoalXp(xp: number) {
    setProgress((prev) => {
      const next = { ...prev, dailyGoalXp: xp }
      writeJson(PROGRESS_KEY, next)
      return next
    })
  }

  const today = todayDateString()
  const value: ProgressContextValue = {
    totalXp: progress.totalXp,
    level: levelForXp(progress.totalXp),
    completedLessonIds,
    streakCount: progress.streak.count,
    longestStreak: progress.longestStreak,
    freezeAvailable: progress.streak.freezeAvailable,
    todayXp: progress.todayDate === today ? progress.todayXp : 0,
    dailyGoalXp: progress.dailyGoalXp,
    activityLog: progress.activityLog,
    perfectLessonCount: progress.perfectLessonCount,
    joinDate: progress.joinDate,
    isLessonComplete: (lessonId) => completedLessonIds.has(lessonId),
    isLessonUnlocked: (lessonId) => isLessonUnlocked(lessonId, completedLessonIds),
    completeLesson,
    recordReviewSession,
    setDailyGoalXp,
  }

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within a ProgressProvider')
  return ctx
}
