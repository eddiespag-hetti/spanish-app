import { Link, useLocation, useParams } from 'react-router-dom'

interface SummaryState {
  failed: boolean
  correctCount: number
  total: number
  xpEarned: number
}

export function LessonSummaryScreen() {
  const { lessonId } = useParams<{ lessonId: string }>()
  const location = useLocation()
  const state = location.state as SummaryState | null
  const failed = state?.failed ?? false
  const correctCount = state?.correctCount ?? 0
  const total = state?.total ?? 0
  const xpEarned = state?.xpEarned ?? 0
  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0
  const isPerfect = !failed && total > 0 && correctCount === total

  if (failed) {
    return (
      <div className="flex flex-col items-center gap-4 px-6 py-10 text-center">
        <span className="text-6xl">💔</span>
        <h1 className="text-2xl font-bold text-neutral-800">Out of hearts!</h1>
        <p className="text-neutral-500">Don't worry — hearts refill every time you start a lesson.</p>
        <div className="mt-4 flex w-full max-w-xs flex-col gap-3">
          <Link
            to={`/lesson/${lessonId}`}
            replace
            className="rounded-2xl bg-emerald-500 px-4 py-3 text-lg font-bold text-white"
          >
            Try again
          </Link>
          <Link
            to="/"
            className="rounded-2xl border-2 border-neutral-200 px-4 py-3 text-lg font-bold text-neutral-700"
          >
            Back to path
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-4 px-6 py-10 text-center">
      <span className="text-6xl">{isPerfect ? '🏆' : '✅'}</span>
      <h1 className="text-2xl font-bold text-neutral-800">Lesson complete!</h1>
      {isPerfect && <p className="font-semibold text-amber-500">Perfect lesson — no mistakes!</p>}
      <div className="flex gap-8 text-lg">
        <div>
          <div className="text-2xl font-bold text-emerald-600">{accuracy}%</div>
          <div className="text-neutral-500">Accuracy</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-emerald-600">
            {correctCount}/{total}
          </div>
          <div className="text-neutral-500">Correct</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-amber-500">+{xpEarned}</div>
          <div className="text-neutral-500">XP</div>
        </div>
      </div>
      <div className="mt-4 flex w-full max-w-xs flex-col gap-3">
        <Link to="/" className="rounded-2xl bg-emerald-500 px-4 py-3 text-lg font-bold text-white">
          Continue
        </Link>
        <Link
          to={`/lesson/${lessonId}`}
          replace
          className="rounded-2xl border-2 border-neutral-200 px-4 py-3 text-lg font-bold text-neutral-700"
        >
          Practice again
        </Link>
      </div>
    </div>
  )
}
