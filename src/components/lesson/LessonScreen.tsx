import { useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { findLesson, getUnitVocabIds } from '../../data/course'
import { getVocabItem } from '../../data/vocab'
import { buildLessonSession } from '../../engine/lessonBuilder'
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis'
import { useProgress } from '../../context/ProgressContext'
import { LessonPlayer, type LessonFinishResult } from './LessonPlayer'

const BASE_XP = 10

export function LessonScreen() {
  const { lessonId } = useParams<{ lessonId: string }>()
  const navigate = useNavigate()
  const found = lessonId ? findLesson(lessonId) : undefined
  const { supported: listeningSupported } = useSpeechSynthesis()
  const progress = useProgress()
  const unlocked = lessonId ? progress.isLessonUnlocked(lessonId) : false

  const exercises = useMemo(() => {
    if (!found) return []
    const unitPool = getUnitVocabIds(found.unit.id).map(getVocabItem)
    return buildLessonSession(found.lesson, unitPool, { allowListening: listeningSupported })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId, listeningSupported])

  if (!found) {
    return <div className="px-6 py-10 text-center text-neutral-500">Lesson not found.</div>
  }

  if (!unlocked) {
    return (
      <div className="flex flex-col items-center gap-4 px-6 py-10 text-center">
        <span className="text-5xl">🔒</span>
        <p className="text-neutral-500">Complete earlier lessons to unlock this one.</p>
        <Link to="/" className="rounded-2xl bg-emerald-500 px-4 py-3 text-lg font-bold text-white">
          Back to path
        </Link>
      </div>
    )
  }

  function handleFinish(result: LessonFinishResult) {
    if (!result.failed) {
      const xpEarned = BASE_XP + Math.min(result.firstTryCorrect, result.total)
      const isPerfect = result.correctAttempts === result.totalAttempts
      progress.completeLesson(lessonId!, xpEarned, isPerfect)
      navigate(`/lesson/${lessonId}/summary`, {
        replace: true,
        state: {
          failed: false,
          correctCount: result.correctAttempts,
          total: result.totalAttempts,
          xpEarned,
        },
      })
    } else {
      navigate(`/lesson/${lessonId}/summary`, {
        replace: true,
        state: {
          failed: true,
          correctCount: result.correctAttempts,
          total: result.totalAttempts,
          xpEarned: 0,
        },
      })
    }
  }

  return <LessonPlayer exercises={exercises} onFinish={handleFinish} />
}
