import type { VocabItem } from '../data/types'
import type {
  ListeningExercise,
  MatchingExercise,
  MultipleChoiceExercise,
  PromptLang,
  TrueFalseExercise,
  TypeTranslationExercise,
  WordBankExercise,
} from './types'

export function shuffle<T>(items: T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

export function pickDistractors(
  pool: VocabItem[],
  target: VocabItem,
  count: number,
): VocabItem[] {
  const candidates = pool.filter((v) => v.id !== target.id)
  const samePos = shuffle(candidates.filter((v) => v.pos === target.pos))
  const rest = shuffle(candidates.filter((v) => v.pos !== target.pos))
  return [...samePos, ...rest].slice(0, count)
}

export function buildMultipleChoiceExercise(
  target: VocabItem,
  unitPool: VocabItem[],
): MultipleChoiceExercise {
  const promptLang: PromptLang = pickRandom(['es', 'en'])
  const promptText = promptLang === 'es' ? target.es : target.en
  const correctOption = promptLang === 'es' ? target.en : target.es

  const distractors = pickDistractors(unitPool, target, 3).map((v) =>
    promptLang === 'es' ? v.en : v.es,
  )
  const options = shuffle([correctOption, ...distractors])

  return {
    kind: 'multiple_choice',
    itemId: target.id,
    promptLang,
    promptText,
    options,
    correctOption,
  }
}

export function buildWordBankExercise(target: VocabItem, unitPool: VocabItem[]): WordBankExercise {
  const promptLang: PromptLang = pickRandom(['es', 'en'])
  const promptText = promptLang === 'es' ? target.es : target.en
  const answerText = promptLang === 'es' ? target.en : target.es
  const correctTokens = answerText.split(' ')

  const fillerPool = pickDistractors(unitPool, target, 4)
  const fillerText = fillerPool.map((v) => (promptLang === 'es' ? v.en : v.es))
  const fillerTokens = fillerText.flatMap((t) => t.split(' '))
  const uniqueFillers = [...new Set(fillerTokens)].filter((t) => !correctTokens.includes(t))

  const bankTokens = shuffle([...correctTokens, ...uniqueFillers.slice(0, 4)])

  return {
    kind: 'word_bank',
    itemId: target.id,
    promptLang,
    promptText,
    correctTokens,
    bankTokens,
  }
}

export function buildTypeTranslationExercise(
  target: VocabItem,
  _unitPool: VocabItem[],
): TypeTranslationExercise {
  const promptLang: PromptLang = pickRandom(['es', 'en'])
  const promptText = promptLang === 'es' ? target.es : target.en
  const correctAnswer = promptLang === 'es' ? target.en : target.es
  const acceptableAnswers = promptLang === 'es' ? (target.altEn ?? []) : []

  return {
    kind: 'type_translation',
    itemId: target.id,
    promptLang,
    promptText,
    correctAnswer,
    acceptableAnswers,
  }
}

export function buildTrueFalseExercise(target: VocabItem, unitPool: VocabItem[]): TrueFalseExercise {
  const isTrue = Math.random() < 0.5
  if (isTrue) {
    return {
      kind: 'true_false',
      itemId: target.id,
      statementEs: target.es,
      statementEn: target.en,
      isTrue: true,
    }
  }

  const [decoy] = pickDistractors(unitPool, target, 1)
  return {
    kind: 'true_false',
    itemId: target.id,
    statementEs: target.es,
    statementEn: decoy ? decoy.en : target.en,
    isTrue: decoy === undefined,
  }
}

export function buildListeningExercise(target: VocabItem, unitPool: VocabItem[]): ListeningExercise {
  const distractors = pickDistractors(unitPool, target, 3).map((v) => v.en)
  const options = shuffle([target.en, ...distractors])

  return {
    kind: 'listening',
    itemId: target.id,
    audioText: target.audioHint ?? target.es,
    options,
    correctOption: target.en,
  }
}

export function buildMatchingExercise(items: VocabItem[]): MatchingExercise {
  return {
    kind: 'matching',
    itemIds: items.map((v) => v.id),
    pairs: items.map((v) => ({ id: v.id, es: v.es, en: v.en })),
  }
}
