import { useEffect, useState } from 'react'
import type { ListeningExercise } from '../../engine/types'
import { isCorrectMultipleChoice } from '../../engine/grading'
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis'

interface Props {
  exercise: ListeningExercise
  onResult: (correct: boolean, correctAnswerText: string) => void
}

export function Listening({ exercise, onResult }: Props) {
  const [selected, setSelected] = useState<string | null>(null)
  const { speak } = useSpeechSynthesis()

  useEffect(() => {
    speak(exercise.audioText)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise.audioText])

  function choose(option: string) {
    if (selected) return
    setSelected(option)
    onResult(isCorrectMultipleChoice(option, exercise.correctOption), exercise.correctOption)
  }

  return (
    <div className="flex flex-col gap-6 px-6 py-8">
      <p className="text-sm font-semibold text-neutral-500">Tap the speaker and select the meaning</p>
      <button
        type="button"
        onClick={() => speak(exercise.audioText)}
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sky-500 text-4xl text-white"
        aria-label="Play audio"
      >
        🔊
      </button>
      <div className="flex flex-col gap-3">
        {exercise.options.map((option) => {
          const isSelected = selected === option
          const isCorrectOption = option === exercise.correctOption
          let style = 'border-neutral-200 bg-white text-neutral-800'
          if (selected) {
            if (isCorrectOption) style = 'border-emerald-500 bg-emerald-50 text-emerald-700'
            else if (isSelected) style = 'border-rose-500 bg-rose-50 text-rose-700'
          }
          return (
            <button
              key={option}
              type="button"
              disabled={!!selected}
              onClick={() => choose(option)}
              className={`rounded-2xl border-2 px-4 py-3 text-left text-lg font-semibold transition-colors ${style}`}
            >
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}
