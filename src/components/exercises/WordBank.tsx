import { useState } from 'react'
import type { WordBankExercise } from '../../engine/types'
import { isCorrectWordBank } from '../../engine/grading'

interface Props {
  exercise: WordBankExercise
  onResult: (correct: boolean, correctAnswerText: string) => void
}

export function WordBank({ exercise, onResult }: Props) {
  const [chosen, setChosen] = useState<string[]>([])
  const [checked, setChecked] = useState(false)
  const correctText = exercise.correctTokens.join(' ')

  // track bank tokens by index so duplicate words remain individually selectable
  const [usedIndices, setUsedIndices] = useState<Set<number>>(new Set())

  function pick(token: string, index: number) {
    if (checked || usedIndices.has(index)) return
    setChosen((prev) => [...prev, token])
    setUsedIndices((prev) => new Set(prev).add(index))
  }

  function removeAt(chosenIndex: number) {
    if (checked) return
    const token = chosen[chosenIndex]
    setChosen((prev) => prev.filter((_, i) => i !== chosenIndex))
    setUsedIndices((prev) => {
      const next = new Set(prev)
      for (const idx of next) {
        if (exercise.bankTokens[idx] === token) {
          next.delete(idx)
          break
        }
      }
      return next
    })
  }

  function check() {
    if (checked || chosen.length === 0) return
    setChecked(true)
    onResult(isCorrectWordBank(chosen, exercise.correctTokens), correctText)
  }

  return (
    <div className="flex flex-col gap-6 px-6 py-8">
      <p className="text-sm font-semibold text-neutral-500">
        {exercise.promptLang === 'es' ? 'Translate this into English' : 'Translate this into Spanish'}
      </p>
      <p className="text-2xl font-bold text-neutral-800">{exercise.promptText}</p>

      <div className="flex min-h-14 flex-wrap gap-2 rounded-xl border-2 border-dashed border-neutral-200 p-3">
        {chosen.map((token, i) => (
          <button
            key={`${token}-${i}`}
            type="button"
            disabled={checked}
            onClick={() => removeAt(i)}
            className="rounded-lg border-2 border-emerald-400 bg-emerald-50 px-3 py-1.5 text-lg font-semibold text-emerald-700"
          >
            {token}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {exercise.bankTokens.map((token, i) => (
          <button
            key={`${token}-${i}`}
            type="button"
            disabled={checked || usedIndices.has(i)}
            onClick={() => pick(token, i)}
            className={`rounded-lg border-2 px-3 py-1.5 text-lg font-semibold transition-opacity ${
              usedIndices.has(i)
                ? 'border-neutral-100 text-neutral-300 opacity-40'
                : 'border-neutral-200 bg-white text-neutral-800'
            }`}
          >
            {token}
          </button>
        ))}
      </div>

      <button
        type="button"
        disabled={chosen.length === 0 || checked}
        onClick={check}
        className="mt-2 rounded-2xl bg-emerald-500 px-4 py-3 text-lg font-bold text-white disabled:opacity-40"
      >
        Check
      </button>
    </div>
  )
}
