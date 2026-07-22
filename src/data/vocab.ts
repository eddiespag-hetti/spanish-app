import type { VocabItem } from './types'

export const vocab: Record<string, VocabItem> = {
  'u1-hola': { id: 'u1-hola', es: 'hola', en: 'hello', pos: 'phrase', imageEmoji: '👋' },
  'u1-adios': { id: 'u1-adios', es: 'adiós', en: 'goodbye', pos: 'phrase', imageEmoji: '👋' },
  'u1-porfavor': { id: 'u1-porfavor', es: 'por favor', en: 'please', pos: 'phrase' },
  'u1-gracias': {
    id: 'u1-gracias',
    es: 'gracias',
    en: 'thank you',
    altEn: ['thanks'],
    pos: 'phrase',
  },
  'u1-si': { id: 'u1-si', es: 'sí', en: 'yes', pos: 'other' },
  'u1-no': { id: 'u1-no', es: 'no', en: 'no', pos: 'other' },
  'u1-buenosdias': { id: 'u1-buenosdias', es: 'buenos días', en: 'good morning', pos: 'phrase' },
  'u1-comoestas': {
    id: 'u1-comoestas',
    es: '¿Cómo estás?',
    en: 'How are you?',
    pos: 'phrase',
    note: 'Informal "you" (tú form) — used with friends/family.',
  },

  // Unit 2: People & Family
  'u2-familia': { id: 'u2-familia', es: 'la familia', en: 'family', pos: 'noun', imageEmoji: '👪' },
  'u2-madre': { id: 'u2-madre', es: 'la madre', en: 'mother', pos: 'noun', imageEmoji: '👩' },
  'u2-padre': { id: 'u2-padre', es: 'el padre', en: 'father', pos: 'noun', imageEmoji: '👨' },
  'u2-hermano': { id: 'u2-hermano', es: 'el hermano', en: 'brother', pos: 'noun' },
  'u2-hermana': { id: 'u2-hermana', es: 'la hermana', en: 'sister', pos: 'noun' },
  'u2-nino': { id: 'u2-nino', es: 'el niño', en: 'boy', pos: 'noun' },
  'u2-nina': { id: 'u2-nina', es: 'la niña', en: 'girl', pos: 'noun' },
  'u2-amigo': { id: 'u2-amigo', es: 'el amigo', en: 'friend', altEn: ['boyfriend'], pos: 'noun' },

  // Unit 3: Food & Drink
  'u3-agua': { id: 'u3-agua', es: 'el agua', en: 'water', pos: 'noun', imageEmoji: '💧' },
  'u3-pan': { id: 'u3-pan', es: 'el pan', en: 'bread', pos: 'noun', imageEmoji: '🍞' },
  'u3-manzana': { id: 'u3-manzana', es: 'la manzana', en: 'apple', pos: 'noun', imageEmoji: '🍎' },
  'u3-cafe': { id: 'u3-cafe', es: 'el café', en: 'coffee', pos: 'noun', imageEmoji: '☕' },
  'u3-leche': { id: 'u3-leche', es: 'la leche', en: 'milk', pos: 'noun', imageEmoji: '🥛' },
  'u3-comer': { id: 'u3-comer', es: 'comer', en: 'to eat', pos: 'verb' },
  'u3-beber': { id: 'u3-beber', es: 'beber', en: 'to drink', pos: 'verb' },
  'u3-delicioso': { id: 'u3-delicioso', es: 'delicioso', en: 'delicious', pos: 'adjective' },

  // Unit 4: Numbers & Time
  'u4-uno': { id: 'u4-uno', es: 'uno', en: 'one', pos: 'other' },
  'u4-dos': { id: 'u4-dos', es: 'dos', en: 'two', pos: 'other' },
  'u4-tres': { id: 'u4-tres', es: 'tres', en: 'three', pos: 'other' },
  'u4-cuatro': { id: 'u4-cuatro', es: 'cuatro', en: 'four', pos: 'other' },
  'u4-cinco': { id: 'u4-cinco', es: 'cinco', en: 'five', pos: 'other' },
  'u4-seis': { id: 'u4-seis', es: 'seis', en: 'six', pos: 'other' },
  'u4-siete': { id: 'u4-siete', es: 'siete', en: 'seven', pos: 'other' },
  'u4-ocho': { id: 'u4-ocho', es: 'ocho', en: 'eight', pos: 'other' },
  'u4-nueve': { id: 'u4-nueve', es: 'nueve', en: 'nine', pos: 'other' },
  'u4-diez': { id: 'u4-diez', es: 'diez', en: 'ten', pos: 'other' },
  'u4-quehora': { id: 'u4-quehora', es: '¿Qué hora es?', en: 'What time is it?', pos: 'phrase' },
  'u4-hoy': { id: 'u4-hoy', es: 'hoy', en: 'today', pos: 'other' },
  'u4-manana': { id: 'u4-manana', es: 'mañana', en: 'tomorrow', pos: 'other' },
  'u4-ayer': { id: 'u4-ayer', es: 'ayer', en: 'yesterday', pos: 'other' },
  'u4-semana': { id: 'u4-semana', es: 'la semana', en: 'week', pos: 'noun' },

  // Unit 5: Everyday Verbs
  'u5-ser': {
    id: 'u5-ser',
    es: 'ser',
    en: 'to be',
    pos: 'verb',
    note: 'Used for permanent traits (who/what something is).',
  },
  'u5-estar': {
    id: 'u5-estar',
    es: 'estar',
    en: 'to be',
    pos: 'verb',
    note: 'Used for temporary states and location.',
  },
  'u5-tener': { id: 'u5-tener', es: 'tener', en: 'to have', pos: 'verb' },
  'u5-querer': { id: 'u5-querer', es: 'querer', en: 'to want', pos: 'verb' },
  'u5-ir': { id: 'u5-ir', es: 'ir', en: 'to go', pos: 'verb' },
  'u5-hacer': { id: 'u5-hacer', es: 'hacer', en: 'to do', altEn: ['to make'], pos: 'verb' },

  // Unit 6: Places & Directions
  'u6-casa': { id: 'u6-casa', es: 'la casa', en: 'house', pos: 'noun', imageEmoji: '🏠' },
  'u6-escuela': { id: 'u6-escuela', es: 'la escuela', en: 'school', pos: 'noun', imageEmoji: '🏫' },
  'u6-trabajo': { id: 'u6-trabajo', es: 'el trabajo', en: 'work', pos: 'noun' },
  'u6-aqui': { id: 'u6-aqui', es: 'aquí', en: 'here', pos: 'other' },
  'u6-alli': { id: 'u6-alli', es: 'allí', en: 'there', pos: 'other' },
  'u6-izquierda': { id: 'u6-izquierda', es: 'izquierda', en: 'left', pos: 'other' },
  'u6-derecha': { id: 'u6-derecha', es: 'derecha', en: 'right', pos: 'other' },

  // Unit 7: Colors & Descriptions
  'u7-rojo': { id: 'u7-rojo', es: 'rojo', en: 'red', pos: 'adjective', imageEmoji: '🔴' },
  'u7-azul': { id: 'u7-azul', es: 'azul', en: 'blue', pos: 'adjective', imageEmoji: '🔵' },
  'u7-grande': { id: 'u7-grande', es: 'grande', en: 'big', pos: 'adjective' },
  'u7-pequeno': { id: 'u7-pequeno', es: 'pequeño', en: 'small', pos: 'adjective' },
  'u7-feliz': { id: 'u7-feliz', es: 'feliz', en: 'happy', pos: 'adjective' },
  'u7-cansado': { id: 'u7-cansado', es: 'cansado', en: 'tired', pos: 'adjective' },

  // Unit 8: Questions & Common Phrases
  'u8-que': { id: 'u8-que', es: '¿Qué?', en: 'What?', pos: 'other' },
  'u8-donde': { id: 'u8-donde', es: '¿Dónde?', en: 'Where?', pos: 'other' },
  'u8-cuando': { id: 'u8-cuando', es: '¿Cuándo?', en: 'When?', pos: 'other' },
  'u8-porque': { id: 'u8-porque', es: '¿Por qué?', en: 'Why?', pos: 'other' },
  'u8-noentiendo': { id: 'u8-noentiendo', es: 'No entiendo', en: "I don't understand", pos: 'phrase' },
  'u8-puedesrepetir': {
    id: 'u8-puedesrepetir',
    es: '¿Puedes repetir?',
    en: 'Can you repeat?',
    pos: 'phrase',
  },
}

export function getVocabItem(id: string): VocabItem {
  const item = vocab[id]
  if (!item) throw new Error(`Unknown vocab id: ${id}`)
  return item
}
