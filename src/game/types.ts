export type GameStatus = 'title' | 'playing' | 'paused' | 'gameover';

export type SpeedMode = 'slow' | 'fast';

export type GameMode = 'visual' | 'memory';

export type ThemeBg =
  | 'kitchen-bg'
  | 'park-bg'
  | 'forest-bg'
  | 'city-bg'
  | 'sky-bg'
  | 'abstract-bg'
  | 'home-bg'
  | 'wardrobe-bg';

export type TimelineNodeStatus = 'locked' | 'current' | 'completed';

export interface PlayerJourneyNode {
  id: string;
  stepNumber: number;
  title: string;
  shortName: string;
  themeBg: ThemeBg;
  themeName: string;
  wordsCount: number;
  bestPct: number;
  unlocked: boolean;
  isSelected: boolean;
  status: TimelineNodeStatus;
  color: string;
}

export interface VocabularyItem {
  word: string;
  img: string;
  imgUrl?: string;
}

export interface LinguaLevel {
  id: string;
  title: string;
  cibleLabel: string;
  themeBg: ThemeBg;
  themeName: string;
  lockedByDefault: boolean;
  langVoice: 'en-US';
  color: string;
  bons: VocabularyItem[];
  intrus: VocabularyItem[];
}

export interface WordBox {
  id: string;
  text: string;
  img: string;
  imgUrl?: string;
  isGood: boolean;
  x: number;
  /** Offset relative to groundY (negative = upward). */
  offsetY: number;
  w: number;
  h: number;
  hit: boolean;
  passed: boolean;
}

export interface LinguaPlayer {
  x: number;
  /** Offset of cube bottom relative to groundY (0 = resting on ground, negative = airborne). */
  bottomOffsetY: number;
  size: number;
  vy: number;
  gravity: number;
  jumpForce: number;
  angleRad: number;
  visualAngleRad: number;
  onGround: boolean;
  wasOnGround: boolean;
  coyoteTimer: number;
  jumpBufferTimer: number;
  scaleX: number;
  scaleY: number;
}

export interface WordDeckItem {
  text: string;
  img: string;
  imgUrl?: string;
  isGood: boolean;
}

export interface SimulationState {
  player: LinguaPlayer;
  words: WordBox[];
  deck: WordDeckItem[];
  spawnedCount: number;
  resolvedCount: number;
  totalWords: number;
  lives: number;
  maxLives: number;
  score: number;
  combo: number;
  maxCombo: number;
  spawnTimer: number;
  bgOffset: number;
  ended: boolean;
  victory: boolean;
}

export interface StepEvents {
  jumped: boolean;
  landed: boolean;
  goodWord: { text: string; x: number; offsetY: number } | null;
  badWord: { text: string; x: number; offsetY: number } | null;
  gameOver: boolean;
  victory: boolean;
}

export interface LinguaSummary {
  victory: boolean;
  levelId: string;
  levelTitle: string;
  progressPct: number;
  bestPct: number;
  score: number;
  maxCombo: number;
  livesRemaining: number;
}
