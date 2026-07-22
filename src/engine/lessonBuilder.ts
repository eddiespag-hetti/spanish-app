import type { ExerciseType, Lesson, VocabItem } from '../data/types'
import { getVocabItem } from '../data/vocab'
import {
  buildListeningExercise,
  buildMatchingExercise,
  buildMultipleChoiceExercise,
  buildTrueFalseExercise,
  buildTypeTranslationExercise,
  buildWordBankExercise,
  pickRandom,
  shuffle,
} from './exerciseGenerators'
import { EXERCISE_KINDS, NON_LISTENING_KINDS, type Exercise } from './types'

const LESSON_SIZE = 12
const MAX_SAME_KIND_STREAK = 2
const MATCHING_SET_SIZE = 4

export interface BuildLessonOptions {
  size?: number
  allowListening?: boolean
}

function assignExerciseKinds(size: number, allowed: ExerciseType[]): ExerciseType[] {
  const kinds: ExerciseType[] = []
  let lastKind: ExerciseType | null = null
  let streak = 0

  for (let i = 0; i < size; i++) {
    const candidates = allowed.filter((k) => !(k === lastKind && streak >= MAX_SAME_KIND_STREAK))
    const kind = pickRandom(candidates.length > 0 ? candidates : allowed)
    kinds.push(kind)
    if (kind === lastKind) {
      streak++
    } else {
      lastKind = kind
      streak = 1
    }
  }
  return kinds
}

function buildSingleItemExercise(
  kind: Exclude<ExerciseType, 'matching'>,
  item: VocabItem,
  unitPool: VocabItem[],
): Exercise {
  switch (kind) {
    case 'multiple_choice':
      return buildMultipleChoiceExercise(item, unitPool)
    case 'word_bank':
      return buildWordBankExercise(item, unitPool)
    case 'type_translation':
      return buildTypeTranslationExercise(item, unitPool)
    case 'true_false':
      return buildTrueFalseExercise(item, unitPool)
    case 'listening':
      return buildListeningExercise(item, unitPool)
  }
}

export function buildLessonSession(
  lesson: Lesson,
  unitPool: VocabItem[],
  options: BuildLessonOptions = {},
): Exercise[] {
  const size = options.size ?? LESSON_SIZE
  const baseAllowed = options.allowListening ? EXERCISE_KINDS : NON_LISTENING_KINDS
  const allowed = (lesson.allowedExerciseTypes ?? baseAllowed).filter(
    (k) => options.allowListening || k !== 'listening',
  )

  const targets = lesson.vocabIds.map(getVocabItem)
  const kinds = assignExerciseKinds(size, allowed)

  // rotating cycle of shuffled single-item targets, consumed for every non-matching slot
  let singleItemQueue: VocabItem[] = []
  function nextSingleItem(): VocabItem {
    if (singleItemQueue.length === 0) singleItemQueue = shuffle(targets)
    return singleItemQueue.shift()!
  }

  return kinds.map((kind) => {
    if (kind === 'matching') {
      const setSize = Math.min(MATCHING_SET_SIZE, targets.length)
      const items = shuffle(targets).slice(0, setSize)
      return buildMatchingExercise(items)
    }
    return buildSingleItemExercise(kind, nextSingleItem(), unitPool)
  })
}
