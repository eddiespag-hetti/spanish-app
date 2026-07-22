export type PartOfSpeech = 'noun' | 'verb' | 'adjective' | 'phrase' | 'pronoun' | 'other'

export interface VocabItem {
  id: string
  es: string
  en: string
  altEn?: string[]
  pos: PartOfSpeech
  audioHint?: string
  imageEmoji?: string
  note?: string
}

export type ExerciseType =
  | 'multiple_choice'
  | 'word_bank'
  | 'matching'
  | 'type_translation'
  | 'true_false'
  | 'listening'

export interface Lesson {
  id: string
  unitId: string
  title: string
  vocabIds: string[]
  allowedExerciseTypes?: ExerciseType[]
  isCheckpoint?: boolean
}

export interface Unit {
  id: string
  title: string
  description: string
  colorTheme: string
  lessons: Lesson[]
}

export interface Course {
  id: string
  title: string
  units: Unit[]
}
