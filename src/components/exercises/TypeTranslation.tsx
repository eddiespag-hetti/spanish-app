import { useState } from 'react'
import type { TypeTranslationExercise } from '../../engine/types'
import { isCorrectTypeTranslation } from '../../engine/grading'

interface Props {
  exercise: TypeTranslationExercise
  onResult: (correct: boolean, correctAnswerText: string) => void
}

export function TypeTranslation({ exercise, onResult }: Props) {
  const [value, setValue] = useState('')
  const [checked, setChecked] = useState(false)

  function check() {
    if (checked || value.trim().length === 0) return
    setChecked(true)
    const correct = isCorrectTypeTranslation(value, exercise.correctAnswer, exercise.acceptableAnswers)
    onResult(correct, exercise.correctAnswer)
  }

  return (
    <div className="flex flex-col gap-6 px-6 py-8">
      <p className="text-sm font-semibold text-neutral-500">
        {exercise.promptLang === 'es' ? 'Type this in English' : 'Type this in Spanish'}
      </p>
      <p className="text-2xl font-bold text-neutral-800">{exercise.promptText}</p>
      <input
        type="text"
        value={value}
        disabled={checked}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type your answer"
        className="rounded-2xl border-2 border-neutral-200 px-4 py-3 text-lg disabled:opacity-60"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
      />
      <button
        type="button"
        disabled={value.trim().length === 0 || checked}
        onClick={check}
        className="rounded-2xl bg-emerald-500 px-4 py-3 text-lg font-bold text-white disabled:opacity-40"
      >
        Check
      </button>
    </div>
  )
}
