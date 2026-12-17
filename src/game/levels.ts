import { LinguaLevel, PlayerJourneyNode, TimelineNodeStatus } from './types';
import { VOCABULARY_DB } from './vocabulary';

export const TOTAL_WORDS_IN_LEVEL = 22;

export const LEVELS: LinguaLevel[] = [
  {
    id: 'fruits_en',
    title: '01. Food (English)',
    cibleLabel: 'HIT: FOOD',
    themeBg: 'kitchen-bg',
    themeName: 'Kitchen',
    lockedByDefault: false,
    langVoice: 'en-US',
    color: '#38bdf8',
    bons: VOCABULARY_DB.fruits_en_bons,
    intrus: VOCABULARY_DB.fruits_en_intrus,
  },
  {
    id: 'verbes_en',
    title: '02. Verbs (English)',
    cibleLabel: 'HIT: VERBS',
    themeBg: 'park-bg',
    themeName: 'Park',
    lockedByDefault: true,
    langVoice: 'en-US',
    color: '#a855f7',
    bons: VOCABULARY_DB.verbes_en_bons,
    intrus: VOCABULARY_DB.verbes_en_intrus,
  },
  {
    id: 'animals_en',
    title: '03. Animals (English)',
    cibleLabel: 'HIT: ANIMALS',
    themeBg: 'forest-bg',
    themeName: 'Forest',
    lockedByDefault: true,
    langVoice: 'en-US',
    color: '#10b981',
    bons: VOCABULARY_DB.animals_en_bons,
    intrus: VOCABULARY_DB.animals_en_intrus,
  },
  {
    id: 'transport_en',
    title: '04. Transport (English)',
    cibleLabel: 'HIT: TRANSPORT',
    themeBg: 'city-bg',
    themeName: 'City',
    lockedByDefault: true,
    langVoice: 'en-US',
    color: '#f59e0b',
    bons: VOCABULARY_DB.transport_en_bons,
    intrus: VOCABULARY_DB.transport_en_intrus,
  },
  {
    id: 'weather_en',
    title: '05. Weather (English)',
    cibleLabel: 'HIT: WEATHER',
    themeBg: 'sky-bg',
    themeName: 'Sky',
    lockedByDefault: true,
    langVoice: 'en-US',
    color: '#0ea5e9',
    bons: VOCABULARY_DB.weather_en_bons,
    intrus: VOCABULARY_DB.weather_en_intrus,
  },
  {
    id: 'colors_en',
    title: '06. Colors (English)',
    cibleLabel: 'HIT: COLORS',
    themeBg: 'abstract-bg',
    themeName: 'Abstract',
    lockedByDefault: true,
    langVoice: 'en-US',
    color: '#ec4899',
    bons: VOCABULARY_DB.colors_en_bons,
    intrus: VOCABULARY_DB.colors_en_intrus,
  },
  {
    id: 'family_en',
    title: '07. Family (English)',
    cibleLabel: 'HIT: FAMILY',
    themeBg: 'home-bg',
    themeName: 'Home',
    lockedByDefault: true,
    langVoice: 'en-US',
    color: '#fb923c',
    bons: VOCABULARY_DB.family_en_bons,
    intrus: VOCABULARY_DB.family_en_intrus,
  },
  {
    id: 'clothes_en',
    title: '08. Clothes (English)',
    cibleLabel: 'HIT: CLOTHES',
    themeBg: 'wardrobe-bg',
    themeName: 'Wardrobe',
    lockedByDefault: true,
    langVoice: 'en-US',
    color: '#8b5cf6',
    bons: VOCABULARY_DB.clothes_en_bons,
    intrus: VOCABULARY_DB.clothes_en_intrus,
  },
];

export function isLevelUnlocked(
  levelId: string,
  unlockedIds: ReadonlyArray<string>,
): boolean {
  const lvl = LEVELS.find((l) => l.id === levelId);
  if (!lvl) return false;
  return !lvl.lockedByDefault || unlockedIds.includes(lvl.id);
}

export function getNextLevel(levelId: string): LinguaLevel | null {
  const idx = LEVELS.findIndex((l) => l.id === levelId);
  if (idx < 0 || idx + 1 >= LEVELS.length) return null;
  return LEVELS[idx + 1];
}

function getShortLevelName(title: string): string {
  return title.replace(/^\d+\.\s*/, '').replace(/\s*\(English\)$/i, '');
}

export function buildPlayerJourneyTimeline(
  selectedLevelId: string,
  unlockedIds: ReadonlyArray<string>,
  bestPctById: Record<string, number>,
): {
  nodes: PlayerJourneyNode[];
  unlockedCount: number;
  completedCount: number;
  trackProgressPct: number;
} {
  let unlockedCount = 0;
  let completedCount = 0;

  const nodes: PlayerJourneyNode[] = LEVELS.map((lvl, index) => {
    const unlocked = isLevelUnlocked(lvl.id, unlockedIds);
    const bestPct = Math.max(0, Math.min(100, bestPctById[lvl.id] ?? 0));
    if (unlocked) unlockedCount += 1;
    if (unlocked && bestPct >= 100) completedCount += 1;

    let status: TimelineNodeStatus;
    if (!unlocked) {
      status = 'locked';
    } else if (bestPct >= 100) {
      status = 'completed';
    } else {
      status = 'current';
    }

    return {
      id: lvl.id,
      stepNumber: index + 1,
      title: lvl.title,
      shortName: getShortLevelName(lvl.title),
      themeBg: lvl.themeBg,
      themeName: lvl.themeName,
      wordsCount: lvl.bons.length,
      bestPct,
      unlocked,
      isSelected: unlocked && lvl.id === selectedLevelId,
      status,
      color: lvl.color,
    };
  });

  const maxTransitions = Math.max(1, LEVELS.length - 1);
  const completedSteps = Math.min(maxTransitions, completedCount);
  const trackProgressPct = Math.round((completedSteps / maxTransitions) * 100);

  return {
    nodes,
    unlockedCount,
    completedCount,
    trackProgressPct,
  };
}

export function getDefaultSelectedLevelId(
  unlockedIds: ReadonlyArray<string>,
  bestPctById: Record<string, number>,
): string {
  const frontier = LEVELS.find(
    (lvl) =>
      isLevelUnlocked(lvl.id, unlockedIds) &&
      (bestPctById[lvl.id] ?? 0) < 100,
  );
  if (frontier) return frontier.id;
  const lastUnlocked = [...LEVELS]
    .reverse()
    .find((lvl) => isLevelUnlocked(lvl.id, unlockedIds));
  return lastUnlocked?.id ?? LEVELS[0].id;
}
