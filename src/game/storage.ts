import { GameMode, SpeedMode } from './types';

const BEST_PREFIX = 'linguapulse_best_';
const SCORE_PREFIX = 'linguapulse_score_';
const VOICE_KEY = 'linguapulse_voice_v1';
const SPEED_KEY = 'linguapulse_speed_v1';
const MODE_KEY = 'linguapulse_mode_v1';

export function getBestPct(levelId: string): number {
  try {
    return Number(localStorage.getItem(BEST_PREFIX + levelId) || 0);
  } catch {
    return 0;
  }
}

export function saveBestPct(levelId: string, pct: number): number {
  const prev = getBestPct(levelId);
  const next = Math.max(prev, Math.min(100, Math.round(pct)));
  try {
    localStorage.setItem(BEST_PREFIX + levelId, String(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function getBestScore(levelId: string): number {
  try {
    return Number(localStorage.getItem(SCORE_PREFIX + levelId) || 0);
  } catch {
    return 0;
  }
}

export function saveBestScore(levelId: string, score: number): number {
  const prev = getBestScore(levelId);
  const next = Math.max(prev, Math.round(score));
  try {
    localStorage.setItem(SCORE_PREFIX + levelId, String(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function loadVoiceEnabled(): boolean {
  try {
    const raw = localStorage.getItem(VOICE_KEY);
    return raw === null ? true : raw === '1';
  } catch {
    return true;
  }
}

export function saveVoiceEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(VOICE_KEY, enabled ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
}

export function loadSpeedMode(): SpeedMode {
  try {
    return localStorage.getItem(SPEED_KEY) === 'fast' ? 'fast' : 'slow';
  } catch {
    return 'slow';
  }
}

export function saveSpeedMode(mode: SpeedMode): void {
  try {
    localStorage.setItem(SPEED_KEY, mode);
  } catch {
    // Ignore storage errors
  }
}

export function loadGameMode(): GameMode {
  try {
    return localStorage.getItem(MODE_KEY) === 'memory' ? 'memory' : 'visual';
  } catch {
    return 'visual';
  }
}

export function saveGameMode(mode: GameMode): void {
  try {
    localStorage.setItem(MODE_KEY, mode);
  } catch {
    // Ignore storage errors
  }
}

const UNLOCKED_KEY = 'linguapulse_unlocked_v1';
const ORDERED_LEVEL_IDS = [
  'fruits_en',
  'verbes_en',
  'animals_en',
  'transport_en',
  'weather_en',
  'colors_en',
  'family_en',
  'clothes_en',
];

export function loadUnlockedLevelIds(): string[] {
  const defaults = [ORDERED_LEVEL_IDS[0]];
  try {
    const raw = localStorage.getItem(UNLOCKED_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const set = new Set<string>(defaults);
    if (Array.isArray(parsed)) {
      for (const id of parsed) {
        if (typeof id === 'string') set.add(id);
      }
    }
    for (let i = 0; i + 1 < ORDERED_LEVEL_IDS.length; i++) {
      if (getBestPct(ORDERED_LEVEL_IDS[i]) >= 100) {
        set.add(ORDERED_LEVEL_IDS[i + 1]);
      }
    }
    return Array.from(set);
  } catch {
    return defaults;
  }
}

export function unlockLevelId(levelId: string): string[] {
  const current = new Set(loadUnlockedLevelIds());
  current.add(levelId);
  const next = Array.from(current);
  try {
    localStorage.setItem(UNLOCKED_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}
