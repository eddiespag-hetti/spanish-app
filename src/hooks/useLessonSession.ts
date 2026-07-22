import { useState } from 'react'
import type { Exercise } from '../engine/types'

interface AnswerResult {
  correct: boolean
  correctAnswerText: string
}

interface QueueItem {
  exercise: Exercise
  requeued: boolean
}

const STARTING_HEARTS = 5
const REQUEUE_OFFSET = 4

export function useLessonSession(initialExercises: Exercise[]) {
  const [queue, setQueue] = useState<QueueItem[]>(() =>
    initialExercises.map((exercise) => ({ exercise, requeued: false })),
  )
  const [pos, setPos] = useState(0)
  const [hearts, setHearts] = useState(STARTING_HEARTS)
  const [result, setResult] = useState<AnswerResult | null>(null)
  const [correctAttempts, setCorrectAttempts] = useState(0)
  const [totalAttempts, setTotalAttempts] = useState(0)
  const [firstTryCorrect, setFirstTryCorrect] = useState(0)

  const total = initialExercises.length
  const current = queue[pos]?.exercise
  const isFailed = hearts <= 0
  const isComplete = !isFailed && pos >= queue.length

  function submitResult(correct: boolean, correctAnswerText: string) {
    setResult({ correct, correctAnswerText })
    setTotalAttempts((t) => t + 1)
    const wasFirstTry = !queue[pos].requeued

    if (correct) {
      setCorrectAttempts((c) => c + 1)
      if (wasFirstTry) setFirstTryCorrect((f) => f + 1)
      return
    }

    setHearts((h) => Math.max(0, h - 1))
    if (wasFirstTry) {
      setQueue((q) => {
        const item = q[pos]
        const insertAt = Math.min(pos + 1 + REQUEUE_OFFSET, q.length)
        const next = [...q]
        next.splice(insertAt, 0, { exercise: item.exercise, requeued: true })
        return next
      })
    }
  }

  function next() {
    setResult(null)
    setPos((p) => p + 1)
  }

  return {
    pos,
    total,
    queueLength: queue.length,
    current,
    isComplete,
    isFailed,
    hearts,
    result,
    correctAttempts,
    totalAttempts,
    firstTryCorrect,
    submitResult,
    next,
  }
}
