import { useMemo, useState } from 'react'
import type { MatchingExercise } from '../../engine/types'
import { shuffle } from '../../engine/exerciseGenerators'

interface Props {
  exercise: MatchingExercise
  onResult: (correct: boolean, correctAnswerText: string) => void
}

export function Matching({ exercise, onResult }: Props) {
  const leftItems = useMemo(() => shuffle(exercise.pairs.map((p) => ({ id: p.id, text: p.es }))), [
    exercise,
  ])
  const rightItems = useMemo(() => shuffle(exercise.pairs.map((p) => ({ id: p.id, text: p.en }))), [
    exercise,
  ])

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null)
  const [selectedRight, setSelectedRight] = useState<string | null>(null)
  const [matched, setMatched] = useState<Set<string>>(new Set())
  const [mistakeFlash, setMistakeFlash] = useState<{ left: string; right: string } | null>(null)
  const [hadMistake, setHadMistake] = useState(false)

  const isDone = matched.size === exercise.pairs.length

  function afterSelection(leftId: string, rightId: string) {
    if (leftId === rightId) {
      const next = new Set(matched)
      next.add(leftId)
      setMatched(next)
      setSelectedLeft(null)
      setSelectedRight(null)
      if (next.size === exercise.pairs.length) {
        onResult(!hadMistake, exercise.pairs.map((p) => `${p.es} = ${p.en}`).join(', '))
      }
    } else {
      setHadMistake(true)
      setMistakeFlash({ left: leftId, right: rightId })
      setTimeout(() => {
        setMistakeFlash(null)
        setSelectedLeft(null)
        setSelectedRight(null)
      }, 500)
    }
  }

  function pickLeft(id: string) {
    if (matched.has(id) || mistakeFlash || isDone) return
    setSelectedLeft(id)
    if (selectedRight) afterSelection(id, selectedRight)
  }

  function pickRight(id: string) {
    if (matched.has(id) || mistakeFlash || isDone) return
    setSelectedRight(id)
    if (selectedLeft) afterSelection(selectedLeft, id)
  }

  return (
    <div className="flex flex-col gap-6 px-6 py-8">
      <p className="text-sm font-semibold text-neutral-500">Tap the matching pairs</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-2">
          {leftItems.map((item) => {
            const isMatched = matched.has(item.id)
            const isFlashWrong = mistakeFlash?.left === item.id
            const isSelected = selectedLeft === item.id
            let style = 'border-neutral-200 bg-white text-neutral-800'
            if (isMatched) style = 'border-emerald-500 bg-emerald-50 text-emerald-700 opacity-50'
            else if (isFlashWrong) style = 'border-rose-500 bg-rose-50 text-rose-700'
            else if (isSelected) style = 'border-sky-500 bg-sky-50 text-sky-700'
            return (
              <button
                key={item.id}
                type="button"
                disabled={isMatched}
                aria-pressed={isSelected}
                aria-label={isMatched ? `${item.text}, matched` : item.text}
                onClick={() => pickLeft(item.id)}
                className={`rounded-xl border-2 px-3 py-3 text-base font-semibold ${style}`}
              >
                {item.text}
              </button>
            )
          })}
        </div>
        <div className="flex flex-col gap-2">
          {rightItems.map((item) => {
            const isMatched = matched.has(item.id)
            const isFlashWrong = mistakeFlash?.right === item.id
            const isSelected = selectedRight === item.id
            let style = 'border-neutral-200 bg-white text-neutral-800'
            if (isMatched) style = 'border-emerald-500 bg-emerald-50 text-emerald-700 opacity-50'
            else if (isFlashWrong) style = 'border-rose-500 bg-rose-50 text-rose-700'
            else if (isSelected) style = 'border-sky-500 bg-sky-50 text-sky-700'
            return (
              <button
                key={item.id}
                type="button"
                disabled={isMatched}
                aria-pressed={isSelected}
                aria-label={isMatched ? `${item.text}, matched` : item.text}
                onClick={() => pickRight(item.id)}
                className={`rounded-xl border-2 px-3 py-3 text-base font-semibold ${style}`}
              >
                {item.text}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
