import { useEffect } from 'react'
import type { Exercise } from '../../engine/types'
import { getExerciseItemIds } from '../../engine/types'
import { applyAnswer, createSrsRecord } from '../../engine/srs'
import { getSrsRecord, putSrsRecord } from '../../storage/db'
import { useLessonSession } from '../../hooks/useLessonSession'
import { MultipleChoice } from '../exercises/MultipleChoice'
import { WordBank } from '../exercises/WordBank'
import { Matching } from '../exercises/Matching'
import { TypeTranslation } from '../exercises/TypeTranslation'
import { TrueFalse } from '../exercises/TrueFalse'
import { Listening } from '../exercises/Listening'
import { FeedbackBanner } from '../ui/FeedbackBanner'
import { ProgressBar } from './ProgressBar'
import { HeartsBar } from './HeartsBar'

export interface LessonFinishResult {
  failed: boolean
  correctAttempts: number
  totalAttempts: number
  firstTryCorrect: number
  total: number
}

interface Props {
  exercises: Exercise[]
  onFinish: (result: LessonFinishResult) => void
}

async function recordSrsForExercise(exercise: Exercise, correct: boolean) {
  const itemIds = getExerciseItemIds(exercise)
  await Promise.all(
    itemIds.map(async (id) => {
      const existing = (await getSrsRecord(id)) ?? createSrsRecord(id)
      await putSrsRecord(applyAnswer(existing, correct))
    }),
  )
}

export function LessonPlayer({ exercises, onFinish }: Props) {
  const session = useLessonSession(exercises)

  useEffect(() => {
    if (session.isComplete) {
      onFinish({
        failed: false,
        correctAttempts: session.correctAttempts,
        totalAttempts: session.totalAttempts,
        firstTryCorrect: session.firstTryCorrect,
        total: session.total,
      })
    } else if (session.isFailed) {
      onFinish({
        failed: true,
        correctAttempts: session.correctAttempts,
        totalAttempts: session.totalAttempts,
        firstTryCorrect: session.firstTryCorrect,
        total: session.total,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.isComplete, session.isFailed])

  if (session.isComplete || session.isFailed || !session.current) {
    return null
  }

  const exercise = session.current

  function handleResult(correct: boolean, correctAnswerText: string) {
    void recordSrsForExercise(exercise, correct)
    session.submitResult(correct, correctAnswerText)
  }

  return (
    <div className="pb-40">
      <div className="flex items-center gap-4 px-6 pt-6">
        <ProgressBar index={session.pos} total={session.queueLength} />
        <HeartsBar hearts={session.hearts} />
      </div>

      {exercise.kind === 'multiple_choice' && (
        <MultipleChoice key={session.pos} exercise={exercise} onResult={handleResult} />
      )}
      {exercise.kind === 'word_bank' && (
        <WordBank key={session.pos} exercise={exercise} onResult={handleResult} />
      )}
      {exercise.kind === 'matching' && (
        <Matching key={session.pos} exercise={exercise} onResult={handleResult} />
      )}
      {exercise.kind === 'type_translation' && (
        <TypeTranslation key={session.pos} exercise={exercise} onResult={handleResult} />
      )}
      {exercise.kind === 'true_false' && (
        <TrueFalse key={session.pos} exercise={exercise} onResult={handleResult} />
      )}
      {exercise.kind === 'listening' && (
        <Listening key={session.pos} exercise={exercise} onResult={handleResult} />
      )}

      {session.result && (
        <FeedbackBanner
          correct={session.result.correct}
          correctAnswerText={session.result.correctAnswerText}
          onContinue={session.next}
        />
      )}
    </div>
  )
}
