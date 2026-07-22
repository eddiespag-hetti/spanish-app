import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { course, getUnitVocabIds } from '../../data/course'
import { useProgress } from '../../context/ProgressContext'
import { useSrsRecords } from '../../hooks/useSrsRecords'
import { effectiveStrength } from '../../engine/srs'

const COLOR_STYLES: Record<string, string> = {
  emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  sky: 'border-sky-200 bg-sky-50 text-sky-700',
  amber: 'border-amber-200 bg-amber-50 text-amber-700',
  violet: 'border-violet-200 bg-violet-50 text-violet-700',
  rose: 'border-rose-200 bg-rose-50 text-rose-700',
  teal: 'border-teal-200 bg-teal-50 text-teal-700',
  fuchsia: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700',
  orange: 'border-orange-200 bg-orange-50 text-orange-700',
}

function useUnitStrengths() {
  const { records } = useSrsRecords()
  return useMemo(() => {
    const now = Date.now()
    const recordMap = new Map(records.map((r) => [r.itemId, r]))
    const strengths: Record<string, number | null> = {}
    for (const unit of course.units) {
      const ids = getUnitVocabIds(unit.id)
      const seen = ids.map((id) => recordMap.get(id)).filter((r) => r !== undefined)
      strengths[unit.id] = seen.length === 0 ? null : seen.reduce((sum, r) => sum + effectiveStrength(r, now), 0) / seen.length
    }
    return strengths
  }, [records])
}

export function PathScreen() {
  const progress = useProgress()
  const unitStrengths = useUnitStrengths()
  const goalPct = progress.dailyGoalXp > 0 ? Math.min(100, Math.round((progress.todayXp / progress.dailyGoalXp) * 100)) : 0

  return (
    <div className="flex flex-col items-center gap-6 px-6 py-8">
      <div className="flex w-full max-w-sm items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-3xl">👋</span>
          <h1 className="text-xl font-bold text-neutral-800">Aprende</h1>
        </div>
        <div className="flex items-center gap-3 text-sm font-bold">
          <span className="flex items-center gap-1 text-orange-500">
            🔥 {progress.streakCount}
          </span>
          <span className="flex items-center gap-1 text-amber-500">
            ⭐ {progress.totalXp} XP
          </span>
        </div>
      </div>

      <div className="w-full max-w-sm rounded-2xl border-2 border-neutral-200 px-4 py-3">
        <div className="mb-1 flex justify-between text-sm font-semibold text-neutral-600">
          <span>Daily goal</span>
          <span>
            {progress.todayXp}/{progress.dailyGoalXp} XP
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-200">
          <div className="h-full rounded-full bg-amber-400" style={{ width: `${goalPct}%` }} />
        </div>
      </div>

      {course.units.map((unit) => {
        const style = COLOR_STYLES[unit.colorTheme] ?? COLOR_STYLES.emerald
        const strength = unitStrengths[unit.id]
        return (
          <div key={unit.id} className="w-full max-w-sm">
            <div className="mb-1 flex items-center justify-between">
              <h2 className="text-lg font-bold text-neutral-700">{unit.title}</h2>
              {strength !== null && (
                <span
                  className={`text-xs font-bold ${strength < 0.4 ? 'text-rose-500' : 'text-emerald-600'}`}
                  title="Unit strength"
                >
                  {strength < 0.4 ? '⚠️ needs practice' : `${Math.round(strength * 100)}% strong`}
                </span>
              )}
            </div>
            <p className="mb-3 text-sm text-neutral-500">{unit.description}</p>
            <div className="flex flex-col gap-3">
              {unit.lessons.map((lesson) => {
                const unlocked = progress.isLessonUnlocked(lesson.id)
                const complete = progress.isLessonComplete(lesson.id)
                if (!unlocked) {
                  return (
                    <div
                      key={lesson.id}
                      className="flex items-center gap-3 rounded-2xl border-2 border-neutral-200 bg-neutral-100 px-4 py-3 font-semibold text-neutral-400"
                    >
                      <span className="text-2xl">🔒</span>
                      {lesson.title}
                    </div>
                  )
                }
                return (
                  <Link
                    key={lesson.id}
                    to={`/lesson/${lesson.id}`}
                    className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 font-semibold ${style}`}
                  >
                    <span className="text-2xl">
                      {lesson.isCheckpoint ? '🏁' : complete ? '✅' : '📘'}
                    </span>
                    {lesson.title}
                  </Link>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
