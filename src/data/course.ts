import type { Course } from './types'

export const course: Course = {
  id: 'es-for-en',
  title: 'Spanish for English Speakers',
  units: [
    {
      id: 'u1',
      title: 'Greetings & Basics',
      description: 'Say hello, goodbye, and be polite.',
      colorTheme: 'emerald',
      lessons: [
        {
          id: 'u1-l1',
          unitId: 'u1',
          title: 'Say hello',
          vocabIds: ['u1-hola', 'u1-adios', 'u1-si', 'u1-no'],
        },
        {
          id: 'u1-l2',
          unitId: 'u1',
          title: 'Be polite',
          vocabIds: ['u1-porfavor', 'u1-gracias', 'u1-buenosdias'],
        },
        {
          id: 'u1-l3',
          unitId: 'u1',
          title: 'Small talk',
          vocabIds: ['u1-comoestas', 'u1-hola', 'u1-gracias'],
        },
        {
          id: 'u1-checkpoint',
          unitId: 'u1',
          title: 'Checkpoint',
          isCheckpoint: true,
          vocabIds: [
            'u1-hola',
            'u1-adios',
            'u1-porfavor',
            'u1-gracias',
            'u1-si',
            'u1-no',
            'u1-buenosdias',
            'u1-comoestas',
          ],
        },
      ],
    },
    {
      id: 'u2',
      title: 'People & Family',
      description: 'Talk about your family and friends.',
      colorTheme: 'sky',
      lessons: [
        {
          id: 'u2-l1',
          unitId: 'u2',
          title: 'My family',
          vocabIds: ['u2-familia', 'u2-madre', 'u2-padre'],
        },
        {
          id: 'u2-l2',
          unitId: 'u2',
          title: 'Siblings',
          vocabIds: ['u2-hermano', 'u2-hermana'],
        },
        {
          id: 'u2-l3',
          unitId: 'u2',
          title: 'Kids & friends',
          vocabIds: ['u2-nino', 'u2-nina', 'u2-amigo'],
        },
        {
          id: 'u2-checkpoint',
          unitId: 'u2',
          title: 'Checkpoint',
          isCheckpoint: true,
          vocabIds: [
            'u2-familia',
            'u2-madre',
            'u2-padre',
            'u2-hermano',
            'u2-hermana',
            'u2-nino',
            'u2-nina',
            'u2-amigo',
          ],
        },
      ],
    },
    {
      id: 'u3',
      title: 'Food & Drink',
      description: 'Order food and talk about meals.',
      colorTheme: 'amber',
      lessons: [
        {
          id: 'u3-l1',
          unitId: 'u3',
          title: 'At the table',
          vocabIds: ['u3-agua', 'u3-pan', 'u3-manzana'],
        },
        {
          id: 'u3-l2',
          unitId: 'u3',
          title: 'Drinks',
          vocabIds: ['u3-cafe', 'u3-leche'],
        },
        {
          id: 'u3-l3',
          unitId: 'u3',
          title: 'Eating & drinking',
          vocabIds: ['u3-comer', 'u3-beber', 'u3-delicioso'],
        },
        {
          id: 'u3-checkpoint',
          unitId: 'u3',
          title: 'Checkpoint',
          isCheckpoint: true,
          vocabIds: [
            'u3-agua',
            'u3-pan',
            'u3-manzana',
            'u3-cafe',
            'u3-leche',
            'u3-comer',
            'u3-beber',
            'u3-delicioso',
          ],
        },
      ],
    },
    {
      id: 'u4',
      title: 'Numbers & Time',
      description: 'Count and talk about when things happen.',
      colorTheme: 'violet',
      lessons: [
        {
          id: 'u4-l1',
          unitId: 'u4',
          title: 'Numbers 1-5',
          vocabIds: ['u4-uno', 'u4-dos', 'u4-tres', 'u4-cuatro', 'u4-cinco'],
        },
        {
          id: 'u4-l2',
          unitId: 'u4',
          title: 'Numbers 6-10',
          vocabIds: ['u4-seis', 'u4-siete', 'u4-ocho', 'u4-nueve', 'u4-diez'],
        },
        {
          id: 'u4-l3',
          unitId: 'u4',
          title: 'Talking about time',
          vocabIds: ['u4-quehora', 'u4-hoy', 'u4-manana', 'u4-ayer', 'u4-semana'],
        },
        {
          id: 'u4-checkpoint',
          unitId: 'u4',
          title: 'Checkpoint',
          isCheckpoint: true,
          vocabIds: [
            'u4-uno',
            'u4-dos',
            'u4-tres',
            'u4-cuatro',
            'u4-cinco',
            'u4-seis',
            'u4-siete',
            'u4-ocho',
            'u4-nueve',
            'u4-diez',
            'u4-quehora',
            'u4-hoy',
            'u4-manana',
            'u4-ayer',
            'u4-semana',
          ],
        },
      ],
    },
    {
      id: 'u5',
      title: 'Everyday Verbs',
      description: 'Say what you have, want, and do.',
      colorTheme: 'rose',
      lessons: [
        {
          id: 'u5-l1',
          unitId: 'u5',
          title: 'Ser & estar',
          vocabIds: ['u5-ser', 'u5-estar'],
        },
        {
          id: 'u5-l2',
          unitId: 'u5',
          title: 'Have & want',
          vocabIds: ['u5-tener', 'u5-querer'],
        },
        {
          id: 'u5-l3',
          unitId: 'u5',
          title: 'Go & do',
          vocabIds: ['u5-ir', 'u5-hacer'],
        },
        {
          id: 'u5-checkpoint',
          unitId: 'u5',
          title: 'Checkpoint',
          isCheckpoint: true,
          vocabIds: ['u5-ser', 'u5-estar', 'u5-tener', 'u5-querer', 'u5-ir', 'u5-hacer'],
        },
      ],
    },
    {
      id: 'u6',
      title: 'Places & Directions',
      description: 'Find your way around.',
      colorTheme: 'teal',
      lessons: [
        {
          id: 'u6-l1',
          unitId: 'u6',
          title: 'Places',
          vocabIds: ['u6-casa', 'u6-escuela', 'u6-trabajo'],
        },
        {
          id: 'u6-l2',
          unitId: 'u6',
          title: 'Here & there',
          vocabIds: ['u6-aqui', 'u6-alli'],
        },
        {
          id: 'u6-l3',
          unitId: 'u6',
          title: 'Left & right',
          vocabIds: ['u6-izquierda', 'u6-derecha'],
        },
        {
          id: 'u6-checkpoint',
          unitId: 'u6',
          title: 'Checkpoint',
          isCheckpoint: true,
          vocabIds: [
            'u6-casa',
            'u6-escuela',
            'u6-trabajo',
            'u6-aqui',
            'u6-alli',
            'u6-izquierda',
            'u6-derecha',
          ],
        },
      ],
    },
    {
      id: 'u7',
      title: 'Colors & Descriptions',
      description: 'Describe people and things.',
      colorTheme: 'fuchsia',
      lessons: [
        {
          id: 'u7-l1',
          unitId: 'u7',
          title: 'Colors',
          vocabIds: ['u7-rojo', 'u7-azul'],
        },
        {
          id: 'u7-l2',
          unitId: 'u7',
          title: 'Big & small',
          vocabIds: ['u7-grande', 'u7-pequeno'],
        },
        {
          id: 'u7-l3',
          unitId: 'u7',
          title: 'How you feel',
          vocabIds: ['u7-feliz', 'u7-cansado'],
        },
        {
          id: 'u7-checkpoint',
          unitId: 'u7',
          title: 'Checkpoint',
          isCheckpoint: true,
          vocabIds: ['u7-rojo', 'u7-azul', 'u7-grande', 'u7-pequeno', 'u7-feliz', 'u7-cansado'],
        },
      ],
    },
    {
      id: 'u8',
      title: 'Questions & Common Phrases',
      description: 'Ask questions and get by in conversation.',
      colorTheme: 'orange',
      lessons: [
        {
          id: 'u8-l1',
          unitId: 'u8',
          title: 'What & where',
          vocabIds: ['u8-que', 'u8-donde'],
        },
        {
          id: 'u8-l2',
          unitId: 'u8',
          title: 'When & why',
          vocabIds: ['u8-cuando', 'u8-porque'],
        },
        {
          id: 'u8-l3',
          unitId: 'u8',
          title: 'Getting by',
          vocabIds: ['u8-noentiendo', 'u8-puedesrepetir'],
        },
        {
          id: 'u8-checkpoint',
          unitId: 'u8',
          title: 'Checkpoint',
          isCheckpoint: true,
          vocabIds: [
            'u8-que',
            'u8-donde',
            'u8-cuando',
            'u8-porque',
            'u8-noentiendo',
            'u8-puedesrepetir',
          ],
        },
      ],
    },
  ],
}

export function findLesson(lessonId: string) {
  for (const unit of course.units) {
    const lesson = unit.lessons.find((l) => l.id === lessonId)
    if (lesson) return { unit, lesson }
  }
  return undefined
}

export function getUnitVocabIds(unitId: string): string[] {
  const unit = course.units.find((u) => u.id === unitId)
  if (!unit) return []
  const ids = new Set<string>()
  for (const lesson of unit.lessons) {
    for (const id of lesson.vocabIds) ids.add(id)
  }
  return [...ids]
}

export function isLessonUnlocked(lessonId: string, completedLessonIds: ReadonlySet<string>): boolean {
  const unitIndex = course.units.findIndex((u) => u.lessons.some((l) => l.id === lessonId))
  if (unitIndex === -1) return false
  const unit = course.units[unitIndex]
  const lessonIndex = unit.lessons.findIndex((l) => l.id === lessonId)

  if (unitIndex === 0 && lessonIndex === 0) return true

  if (lessonIndex > 0) {
    return completedLessonIds.has(unit.lessons[lessonIndex - 1].id)
  }

  const previousUnit = course.units[unitIndex - 1]
  const previousUnitLastLesson = previousUnit.lessons[previousUnit.lessons.length - 1]
  return completedLessonIds.has(previousUnitLastLesson.id)
}

export function getUnlockedVocabIds(completedLessonIds: ReadonlySet<string>): string[] {
  const ids = new Set<string>()
  for (const unit of course.units) {
    for (const lesson of unit.lessons) {
      if (isLessonUnlocked(lesson.id, completedLessonIds)) {
        for (const id of lesson.vocabIds) ids.add(id)
      }
    }
  }
  return [...ids]
}
