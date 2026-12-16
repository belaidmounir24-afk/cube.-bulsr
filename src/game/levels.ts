import { LinguaLevel } from './types';
import { VOCABULARY_DB } from './vocabulary';

export const TOTAL_WORDS_IN_LEVEL = 22;

export const LEVELS: LinguaLevel[] = [
  {
    id: 'fruits_en',
    title: '01. Food (English)',
    cibleLabel: 'HIT: FOOD',
    langVoice: 'en-US',
    color: '#38bdf8',
    bons: VOCABULARY_DB.fruits_en_bons,
    intrus: VOCABULARY_DB.fruits_en_intrus,
  },
  {
    id: 'verbes_en',
    title: '02. Action Verbs (English)',
    cibleLabel: 'HIT: ACTION VERBS',
    langVoice: 'en-US',
    color: '#a855f7',
    bons: VOCABULARY_DB.verbes_en_bons,
    intrus: VOCABULARY_DB.verbes_en_intrus,
  },
  {
    id: 'animals_en',
    title: '03. Animals (English)',
    cibleLabel: 'HIT: ANIMALS',
    langVoice: 'en-US',
    color: '#10b981',
    bons: VOCABULARY_DB.animals_en_bons,
    intrus: VOCABULARY_DB.animals_en_intrus,
  },
];
