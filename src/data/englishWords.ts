import wordList from './english5.json'

/** Lowercase English 5-letter allow-list (Wordle-style) */
export const ENGLISH_5_LETTER = new Set(wordList as string[])

export function isEnglishWord(word: string): boolean {
  return ENGLISH_5_LETTER.has(word.trim().toLowerCase())
}
