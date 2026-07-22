import { useState } from 'react'
import type { TrueFalseExercise } from '../../engine/types'

interface Props {
  exercise: TrueFalseExercise
  onResult: (correct: boolean, correctAnswerText: string) => void
}

export function TrueFalse({ exercise, onResult }: Props) {
  const [answered, setAnswered] = useState<boolean | null>(null)

  function choose(guess: boolean) {
    if (answered !== null) return
    setAnswered(guess)
    onResult(guess === exercise.isTrue, exercise.isTrue ? 'True' : 'False')
  }

  return (
    <div className="flex flex-col gap-6 px-6 py-8">
      <p className="text-sm font-semibold text-neutral-500">Does this translation match?</p>
      <div className="flex flex-col gap-2 rounded-2xl border-2 border-neutral-200 p-4">
        <p className="text-xl font-bold text-neutral-800">{exercise.statementEs}</p>
        <p className="text-lg text-neutral-500">= {exercise.statementEn}</p>
      </div>
      <div className="flex gap-3">
        {[true, false].map((val) => {
          let style = 'border-neutral-200 bg-white text-neutral-800'
          if (answered !== null) {
            const isCorrectChoice = val === exercise.isTrue
            const isSelected = answered === val
            if (isCorrectChoice) style = 'border-emerald-500 bg-emerald-50 text-emerald-700'
            else if (isSelected) style = 'border-rose-500 bg-rose-50 text-rose-700'
          }
          return (
            <button
              key={String(val)}
              type="button"
              disabled={answered !== null}
              onClick={() => choose(val)}
              className={`flex-1 rounded-2xl border-2 px-4 py-4 text-lg font-bold ${style}`}
            >
              {val ? 'True' : 'False'}
            </button>
          )
        })}
      </div>
    </div>
  )
}
