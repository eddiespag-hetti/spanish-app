const COMBINING_MARKS = /[̀-ͯ]/g

export function normalizeAnswer(input: string): string {
  return input
    .normalize('NFD')
    .replace(COMBINING_MARKS, '')
    .toLowerCase()
    .replace(/[¿¡?.,!]/g, '')
    .trim()
    .replace(/\s+/g, ' ')
}

export function answersMatch(a: string, b: string): boolean {
  return normalizeAnswer(a) === normalizeAnswer(b)
}

export function isCorrectMultipleChoice(selected: string, correct: string): boolean {
  return answersMatch(selected, correct)
}

export function isCorrectWordBank(selectedTokens: string[], correctTokens: string[]): boolean {
  if (selectedTokens.length !== correctTokens.length) return false
  return selectedTokens.every((token, i) => answersMatch(token, correctTokens[i]))
}

export function isCorrectTypeTranslation(
  input: string,
  correct: string,
  alternates: string[] = [],
): boolean {
  return [correct, ...alternates].some((accepted) => answersMatch(input, accepted))
}
