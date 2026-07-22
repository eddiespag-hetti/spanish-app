import { useMemo } from 'react'
import { useProgress } from '../../context/ProgressContext'
import { useSettings } from '../../context/SettingsContext'
import { useSrsRecords } from '../../hooks/useSrsRecords'
import { ACHIEVEMENTS } from '../../engine/achievements'
import { ActivityCalendar } from './ActivityCalendar'

export function ProfileScreen() {
  const progress = useProgress()
  const { records } = useSrsRecords()
  const { soundEnabled, toggleSound } = useSettings()

  const wordsLearned = useMemo(() => records.filter((r) => r.timesCorrect > 0).length, [records])

  const stats = {
    longestStreak: progress.longestStreak,
    perfectLessonCount: progress.perfectLessonCount,
    completedLessonIds: progress.completedLessonIds,
    wordsLearned,
  }

  return (
    <div className="flex flex-col items-center gap-6 px-6 py-8">
      <div className="flex flex-col items-center gap-1">
        <span className="text-5xl">🙋</span>
        <h1 className="text-xl font-bold text-neutral-800">Level {progress.level}</h1>
        <p className="text-sm text-neutral-500">Learning Spanish since {progress.joinDate}</p>
      </div>

      <div className="grid w-full max-w-sm grid-cols-2 gap-3">
        <div className="rounded-2xl border-2 border-neutral-200 p-3 text-center">
          <div className="text-2xl font-bold text-amber-500">{progress.totalXp}</div>
          <div className="text-sm text-neutral-500">Total XP</div>
        </div>
        <div className="rounded-2xl border-2 border-neutral-200 p-3 text-center">
          <div className="text-2xl font-bold text-orange-500">🔥 {progress.streakCount}</div>
          <div className="text-sm text-neutral-500">Current streak</div>
        </div>
        <div className="rounded-2xl border-2 border-neutral-200 p-3 text-center">
          <div className="text-2xl font-bold text-neutral-700">{progress.longestStreak}</div>
          <div className="text-sm text-neutral-500">Longest streak</div>
        </div>
        <div className="rounded-2xl border-2 border-neutral-200 p-3 text-center">
          <div className="text-2xl font-bold text-neutral-700">{progress.completedLessonIds.size}</div>
          <div className="text-sm text-neutral-500">Lessons done</div>
        </div>
      </div>

      <div className="w-full max-w-sm">
        <h2 className="mb-2 text-lg font-bold text-neutral-700">Activity</h2>
        <ActivityCalendar activityLog={progress.activityLog} />
      </div>

      <div className="w-full max-w-sm">
        <h2 className="mb-2 text-lg font-bold text-neutral-700">Settings</h2>
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundEnabled}
          className="flex w-full items-center justify-between rounded-2xl border-2 border-neutral-200 px-4 py-3 font-semibold text-neutral-700"
        >
          <span>Sound effects</span>
          <span>{soundEnabled ? '🔊 On' : '🔇 Off'}</span>
        </button>
      </div>

      <div className="w-full max-w-sm">
        <h2 className="mb-2 text-lg font-bold text-neutral-700">Achievements</h2>
        <div className="flex flex-col gap-2">
          {ACHIEVEMENTS.map((a) => {
            const earned = a.check(stats)
            return (
              <div
                key={a.id}
                className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 ${
                  earned ? 'border-amber-300 bg-amber-50' : 'border-neutral-200 bg-neutral-50 opacity-50'
                }`}
              >
                <span className="text-2xl">{a.emoji}</span>
                <div>
                  <div className="font-bold text-neutral-800">{a.title}</div>
                  <div className="text-sm text-neutral-500">{a.description}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
