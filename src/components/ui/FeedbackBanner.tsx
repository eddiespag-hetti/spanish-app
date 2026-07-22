import { useEffect } from 'react'
import { useSound } from '../../hooks/useSound'

interface Props {
  correct: boolean
  correctAnswerText: string
  onContinue: () => void
}

export function FeedbackBanner({ correct, correctAnswerText, onContinue }: Props) {
  const { playCorrect, playIncorrect } = useSound()

  useEffect(() => {
    if (correct) playCorrect()
    else playIncorrect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-x-0 bottom-0 flex flex-col gap-3 border-t-2 p-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] ${
        correct ? 'border-emerald-300 bg-emerald-50' : 'border-rose-300 bg-rose-50'
      }`}
    >
      <div className={`text-lg font-extrabold ${correct ? 'text-emerald-600' : 'text-rose-600'}`}>
        {correct ? 'Correct!' : 'Incorrect'}
      </div>
      {!correct && (
        <div className="text-neutral-700">
          Correct answer: <span className="font-semibold">{correctAnswerText}</span>
        </div>
      )}
      <button
        type="button"
        autoFocus
        onClick={onContinue}
        className={`rounded-2xl px-4 py-3 text-lg font-bold text-white ${
          correct ? 'bg-emerald-500' : 'bg-rose-500'
        }`}
      >
        Continue
      </button>
    </div>
  )
}
