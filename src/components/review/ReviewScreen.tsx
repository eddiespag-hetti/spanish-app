import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getUnlockedVocabIds } from '../../data/course'
import { getVocabItem } from '../../data/vocab'
import type { Lesson } from '../../data/types'
import { buildLessonSession } from '../../engine/lessonBuilder'
import { effectiveStrength } from '../../engine/srs'
import type { Exercise } from '../../engine/types'
import { useProgress } from '../../context/ProgressContext'
import { useSrsRecords } from '../../hooks/useSrsRecords'
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis'
import { LessonPlayer, type LessonFinishResult } from '../lesson/LessonPlayer'

const REVIEW_SIZE = 15

export function ReviewScreen() {
  const progress = useProgress()
  const { records, loaded } = useSrsRecords()
  const { supported: listeningSupported } = useSpeechSynthesis()
  const [exercises, setExercises] = useState<Exercise[] | null>(null)
  const [result, setResult] = useState<LessonFinishResult | null>(null)

  const unlockedVocabIds = useMemo(
    () => getUnlockedVocabIds(progress.completedLessonIds),
    [progress.completedLessonIds],
  )

  const weakestIds = useMemo(() => {
    const now = Date.now()
    const recordMap = new Map(records.map((r) => [r.itemId, r]))
    return [...unlockedVocabIds]
      .map((id) => {
        const record = recordMap.get(id)
        return { id, strength: record ? effectiveStrength(record, now) : 0 }
      })
      .sort((a, b) => a.strength - b.strength)
      .slice(0, REVIEW_SIZE)
      .map((s) => s.id)
  }, [unlockedVocabIds, records])

  function start() {
    const reviewLesson: Lesson = {
      id: 'review',
      unitId: 'review',
      title: 'Review',
      vocabIds: weakestIds,
    }
    const unitPool = unlockedVocabIds.map(getVocabItem)
    const size = Math.min(REVIEW_SIZE, Math.max(weakestIds.length, 1) * 2)
    setExercises(buildLessonSession(reviewLesson, unitPool, { allowListening: listeningSupported, size }))
  }

  if (result) {
    const accuracy = result.totalAttempts > 0 ? Math.round((result.correctAttempts / result.totalAttempts) * 100) : 0
    return (
      <div className="flex flex-col items-center gap-4 px-6 py-10 text-center">
        <span className="text-6xl">{result.failed ? '💔' : '✅'}</span>
        <h1 className="text-2xl font-bold text-neutral-800">
          {result.failed ? 'Out of hearts!' : 'Review complete!'}
        </h1>
        {!result.failed && (
          <div className="flex gap-8 text-lg">
            <div>
              <div className="text-2xl font-bold text-emerald-600">{accuracy}%</div>
              <div className="text-neutral-500">Accuracy</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-600">
                {result.correctAttempts}/{result.totalAttempts}
              </div>
              <div className="text-neutral-500">Correct</div>
            </div>
          </div>
        )}
        <div className="mt-4 flex w-full max-w-xs flex-col gap-3">
          <button
            type="button"
            onClick={() => {
              setResult(null)
              setExercises(null)
            }}
            className="rounded-2xl bg-emerald-500 px-4 py-3 text-lg font-bold text-white"
          >
            Back to review
          </button>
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

  if (exercises) {
    return (
      <LessonPlayer
        exercises={exercises}
        onFinish={(r) => {
          if (!r.failed) progress.recordReviewSession()
          setResult(r)
        }}
      />
    )
  }

  return (
    <div className="flex flex-col items-center gap-4 px-6 py-10 text-center">
      <span className="text-5xl">🔁</span>
      <h1 className="text-2xl font-bold text-neutral-800">Review</h1>
      {!loaded ? (
        <p className="text-neutral-500">Loading your practice history…</p>
      ) : weakestIds.length === 0 ? (
        <p className="text-neutral-500">Complete a lesson first, then come back to review weak words.</p>
      ) : (
        <>
          <p className="text-neutral-500">
            {weakestIds.length} word{weakestIds.length === 1 ? '' : 's'} could use some practice.
          </p>
          <button
            type="button"
            onClick={start}
            className="rounded-2xl bg-sky-500 px-6 py-3 text-lg font-bold text-white"
          >
            Start practice
          </button>
        </>
      )}
    </div>
  )
}
