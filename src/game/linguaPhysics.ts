import { TOTAL_WORDS_IN_LEVEL } from './levels';
import {
  GameMode,
  LinguaLevel,
  LinguaPlayer,
  SimulationState,
  SpeedMode,
  StepEvents,
  WordBox,
  WordDeckItem,
} from './types';

const COYOTE_TIME = 0.065;
const JUMP_BUFFER_TIME = 0.1;

function shuffleArray<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function buildBalancedWordDeck(
  level: LinguaLevel,
  totalWords = TOTAL_WORDS_IN_LEVEL,
  rng: () => number = Math.random,
): WordDeckItem[] {
  const goodTargetCount = Math.round(totalWords * 0.55); // 12 of 22
  const badTargetCount = totalWords - goodTargetCount; // 10 of 22

  const goodPool: WordDeckItem[] = [];
  while (goodPool.length < goodTargetCount) {
    const shuffled = shuffleArray(level.bons, rng);
    for (const item of shuffled) {
      if (goodPool.length >= goodTargetCount) break;
      goodPool.push({
        text: item.word,
        img: item.img,
        imgUrl: item.imgUrl,
        isGood: true,
      });
    }
  }

  const badPool: WordDeckItem[] = [];
  while (badPool.length < badTargetCount) {
    const shuffled = shuffleArray(level.intrus, rng);
    for (const item of shuffled) {
      if (badPool.length >= badTargetCount) break;
      badPool.push({
        text: item.word,
        img: item.img,
        imgUrl: item.imgUrl,
        isGood: false,
      });
    }
  }

  const combined = shuffleArray([...goodPool, ...badPool], rng);
  for (let i = 1; i < combined.length; i++) {
    if (combined[i].text === combined[i - 1].text) {
      const swapIdx = (i + 2) % combined.length;
      const tmp = combined[i];
      combined[i] = combined[swapIdx];
      combined[swapIdx] = tmp;
    }
  }

  return combined;
}

export function createInitialPlayer(playerX = 110): LinguaPlayer {
  return {
    x: playerX,
    bottomOffsetY: 0,
    size: 36,
    vy: 0,
    gravity: 1200,
    jumpForce: -600,
    angleRad: 0,
    visualAngleRad: 0,
    onGround: true,
    wasOnGround: true,
    coyoteTimer: 0,
    jumpBufferTimer: 0,
    scaleX: 1,
    scaleY: 1,
  };
}

export function createSimulationState(
  level: LinguaLevel,
  playerX = 110,
  rng: () => number = Math.random,
): SimulationState {
  const deck = buildBalancedWordDeck(level, TOTAL_WORDS_IN_LEVEL, rng);
  return {
    player: createInitialPlayer(playerX),
    words: [],
    deck,
    spawnedCount: 0,
    resolvedCount: 0,
    totalWords: deck.length,
    lives: 3,
    maxLives: 3,
    score: 0,
    combo: 0,
    maxCombo: 0,
    spawnTimer: 0.75,
    bgOffset: 0,
    ended: false,
    victory: false,
  };
}

export function snapAngle90(angleRad: number): number {
  const quarter = Math.PI / 2;
  return Math.round(angleRad / quarter) * quarter;
}

export function estimateWordWidth(text: string): number {
  return Math.max(96, Math.round(text.length * 11.5 + 32));
}

export function getWordBoxGeometry(
  text: string,
  inAir: boolean,
  gameMode: GameMode,
  measureWidth?: (text: string) => number,
): { w: number; h: number; offsetY: number } {
  const measured = measureWidth
    ? measureWidth(text) + 32
    : estimateWordWidth(text);
  if (gameMode === 'visual') {
    const h = 84;
    return {
      w: Math.max(106, Math.round(measured)),
      h,
      offsetY: inAir ? -168 : -(h + 4),
    };
  }
  const h = 42;
  return {
    w: Math.max(96, Math.round(measured)),
    h,
    offsetY: inAir ? -125 : -(h + 4),
  };
}

export function syncWordsLayoutForGameMode(
  words: WordBox[],
  gameMode: GameMode,
  measureWidth?: (text: string) => number,
): void {
  for (const w of words) {
    const inAir = w.offsetY < -95;
    const geom = getWordBoxGeometry(w.text, inAir, gameMode, measureWidth);
    w.w = geom.w;
    w.h = geom.h;
    w.offsetY = geom.offsetY;
  }
}

export function spawnNextWord(
  sim: SimulationState,
  viewportWidth: number,
  gameMode: GameMode = 'visual',
  measureWidth?: (text: string) => number,
  rng: () => number = Math.random,
): WordBox | null {
  if (sim.spawnedCount >= sim.totalWords) return null;
  const item = sim.deck[sim.spawnedCount];
  sim.spawnedCount += 1;

  const inAir = rng() < 0.48;
  const geom = getWordBoxGeometry(item.text, inAir, gameMode, measureWidth);

  const box: WordBox = {
    id: `word-${sim.spawnedCount}-${item.text}`,
    text: item.text,
    img: item.img,
    imgUrl: item.imgUrl,
    isGood: item.isGood,
    x: viewportWidth + 36,
    offsetY: geom.offsetY,
    w: geom.w,
    h: geom.h,
    hit: false,
    passed: false,
  };

  sim.words.push(box);
  return box;
}

export function stepLinguaSimulation(
  sim: SimulationState,
  speedMode: SpeedMode,
  gameMode: GameMode,
  viewportWidth: number,
  jumpJustPressed: boolean,
  rawDt: number,
  measureWidth?: (text: string) => number,
  rng: () => number = Math.random,
): StepEvents {
  const events: StepEvents = {
    jumped: false,
    landed: false,
    goodWord: null,
    badWord: null,
    gameOver: false,
    victory: false,
  };

  if (sim.ended) return events;

  const dt = Math.min(Math.max(rawDt, 0), 0.05);
  if (dt === 0) return events;

  const speed = speedMode === 'slow' ? 245 : 355;
  const spawnInterval = speedMode === 'slow' ? 1.85 : 1.3;
  const p = sim.player;

  p.wasOnGround = p.onGround;
  sim.bgOffset = (sim.bgOffset + speed * 0.4 * dt) % 48;

  if (jumpJustPressed) {
    p.jumpBufferTimer = JUMP_BUFFER_TIME;
  } else if (p.jumpBufferTimer > 0) {
    p.jumpBufferTimer = Math.max(0, p.jumpBufferTimer - dt);
  }

  if (p.onGround) {
    p.coyoteTimer = COYOTE_TIME;
  } else if (p.coyoteTimer > 0) {
    p.coyoteTimer = Math.max(0, p.coyoteTimer - dt);
  }

  if (p.jumpBufferTimer > 0 && (p.onGround || p.coyoteTimer > 0)) {
    p.vy = p.jumpForce;
    p.onGround = false;
    p.coyoteTimer = 0;
    p.jumpBufferTimer = 0;
    p.scaleX = 0.82;
    p.scaleY = 1.2;
    events.jumped = true;
  }

  if (!p.onGround) {
    p.vy += p.gravity * dt;
    p.bottomOffsetY += p.vy * dt;
    p.angleRad += 6.2 * dt;
    p.visualAngleRad = p.angleRad;
  } else {
    p.angleRad = snapAngle90(p.angleRad);
    const diff = p.angleRad - p.visualAngleRad;
    p.visualAngleRad += diff * Math.min(1, dt * 28);
    if (Math.abs(diff) < 0.02) {
      p.visualAngleRad = p.angleRad;
    }
  }

  if (p.bottomOffsetY >= 0) {
    if (!p.wasOnGround) {
      p.angleRad = snapAngle90(p.angleRad);
      p.scaleX = 1.22;
      p.scaleY = 0.78;
      events.landed = true;
    }
    p.bottomOffsetY = 0;
    p.vy = 0;
    p.onGround = true;
  }

  const damp = 1 - Math.exp(-12 * dt);
  p.scaleX += (1 - p.scaleX) * damp;
  p.scaleY += (1 - p.scaleY) * damp;

  sim.spawnTimer -= dt;
  if (sim.spawnTimer <= 0 && sim.spawnedCount < sim.totalWords) {
    spawnNextWord(sim, viewportWidth, gameMode, measureWidth, rng);
    sim.spawnTimer = spawnInterval;
  }

  const playerMargin = 10;
  const playerTop = p.bottomOffsetY - p.size + playerMargin;
  const playerBottom = p.bottomOffsetY - playerMargin;
  const playerLeft = p.x + playerMargin;
  const playerRight = p.x + p.size - playerMargin;

  for (let i = sim.words.length - 1; i >= 0; i--) {
    const w = sim.words[i];
    w.x -= speed * dt;

    const wordTop = w.offsetY;
    const wordBottom = w.offsetY + w.h;

    if (
      !w.hit &&
      playerLeft < w.x + w.w &&
      playerRight > w.x &&
      playerTop < wordBottom &&
      playerBottom > wordTop
    ) {
      w.hit = true;
      sim.resolvedCount += 1;

      if (w.isGood) {
        sim.combo += 1;
        sim.maxCombo = Math.max(sim.maxCombo, sim.combo);
        sim.score += 10 * sim.combo;
        events.goodWord = {
          text: w.text,
          x: w.x + w.w / 2,
          offsetY: w.offsetY + w.h / 2,
        };
      } else {
        sim.lives = Math.max(0, sim.lives - 1);
        sim.combo = 0;
        events.badWord = {
          text: w.text,
          x: w.x + w.w / 2,
          offsetY: w.offsetY + w.h / 2,
        };
        if (sim.lives <= 0) {
          sim.ended = true;
          sim.victory = false;
          events.gameOver = true;
          sim.words.splice(i, 1);
          return events;
        }
      }

      sim.words.splice(i, 1);
      continue;
    }

    if (!w.hit && !w.passed && w.x + w.w < p.x) {
      w.passed = true;
      sim.resolvedCount += 1;
      if (w.isGood) {
        sim.combo = 0;
      }
    }

    if (w.x + w.w < -80) {
      sim.words.splice(i, 1);
    }
  }

  if (sim.resolvedCount >= sim.totalWords && sim.words.length === 0) {
    sim.ended = true;
    sim.victory = true;
    events.victory = true;
  }

  return events;
}

export function computeLevelProgressPct(sim: SimulationState): number {
  if (sim.totalWords <= 0) return 0;
  return Math.min(100, Math.round((sim.resolvedCount / sim.totalWords) * 100));
}
