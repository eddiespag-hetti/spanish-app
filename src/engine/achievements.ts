export interface AchievementStats {
  longestStreak: number
  perfectLessonCount: number
  completedLessonIds: Set<string>
  wordsLearned: number
}

export interface Achievement {
  id: string
  emoji: string
  title: string
  description: string
  check: (stats: AchievementStats) => boolean
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'streak7',
    emoji: '🔥',
    title: '7-Day Streak',
    description: 'Practice 7 days in a row.',
    check: (s) => s.longestStreak >= 7,
  },
  {
    id: 'perfect1',
    emoji: '🏆',
    title: 'First Perfect Lesson',
    description: 'Complete a lesson with no mistakes.',
    check: (s) => s.perfectLessonCount >= 1,
  },
  {
    id: 'unit1',
    emoji: '🥇',
    title: 'Unit 1 Complete',
    description: 'Finish the Greetings & Basics checkpoint.',
    check: (s) => s.completedLessonIds.has('u1-checkpoint'),
  },
  {
    id: 'words100',
    emoji: '📚',
    title: '100 Words Learned',
    description: 'Practice 100 distinct words.',
    check: (s) => s.wordsLearned >= 100,
  },
]
