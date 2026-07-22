import type { ExerciseType } from '../data/types'

export type PromptLang = 'es' | 'en'

export interface MultipleChoiceExercise {
  kind: 'multiple_choice'
  itemId: string
  promptLang: PromptLang
  promptText: string
  options: string[]
  correctOption: string
}

export interface WordBankExercise {
  kind: 'word_bank'
  itemId: string
  promptLang: PromptLang
  promptText: string
  correctTokens: string[]
  bankTokens: string[]
}

export interface MatchingPair {
  id: string
  es: string
  en: string
}

export interface MatchingExercise {
  kind: 'matching'
  itemIds: string[]
  pairs: MatchingPair[]
}

export interface TypeTranslationExercise {
  kind: 'type_translation'
  itemId: string
  promptLang: PromptLang
  promptText: string
  correctAnswer: string
  acceptableAnswers: string[]
}

export interface TrueFalseExercise {
  kind: 'true_false'
  itemId: string
  statementEs: string
  statementEn: string
  isTrue: boolean
}

export interface ListeningExercise {
  kind: 'listening'
  itemId: string
  audioText: string
  options: string[]
  correctOption: string
}

export type Exercise =
  | MultipleChoiceExercise
  | WordBankExercise
  | MatchingExercise
  | TypeTranslationExercise
  | TrueFalseExercise
  | ListeningExercise

export const EXERCISE_KINDS: ExerciseType[] = [
  'multiple_choice',
  'word_bank',
  'matching',
  'type_translation',
  'true_false',
  'listening',
]

export const NON_LISTENING_KINDS: ExerciseType[] = EXERCISE_KINDS.filter(
  (k) => k !== 'listening',
)

export function getExerciseItemIds(exercise: Exercise): string[] {
  return exercise.kind === 'matching' ? exercise.itemIds : [exercise.itemId]
}
