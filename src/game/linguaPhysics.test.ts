import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, TOTAL_WORDS_IN_LEVEL } from './levels';
import {
  buildBalancedWordDeck,
  computeLevelProgressPct,
  createSimulationState,
  snapAngle90,
  spawnNextWord,
  stepLinguaSimulation,
  syncWordsLayoutForGameMode,
} from './linguaPhysics';

test('balanced word deck contains exact totalWords with both target and intruder words and img keys', () => {
  for (const level of LEVELS) {
    const deck = buildBalancedWordDeck(level, TOTAL_WORDS_IN_LEVEL);
    assert.equal(deck.length, TOTAL_WORDS_IN_LEVEL);
    const goods = deck.filter((d) => d.isGood).length;
    const bads = deck.filter((d) => !d.isGood).length;
    assert.equal(goods, 12);
    assert.equal(bads, 10);
    assert.ok(deck.every((d) => typeof d.img === 'string' && d.img.length > 0));
  }
});

test('cube jump applies upward velocity, airborne rotation, and 90-degree landing snap', () => {
  const sim = createSimulationState(LEVELS[0], 110);
  assert.equal(sim.player.gravity, 1200);
  assert.equal(sim.player.jumpForce, -600);
  const startEv = stepLinguaSimulation(sim, 'slow', 'visual', 820, true, 1 / 60);
  assert.equal(startEv.jumped, true);
  assert.equal(sim.player.onGround, false);
  assert.ok(sim.player.vy < 0);

  let landed = false;
  for (let i = 0; i < 90; i++) {
    const ev = stepLinguaSimulation(sim, 'slow', 'visual', 820, false, 1 / 60);
    if (ev.landed) {
      landed = true;
      break;
    }
  }
  assert.equal(landed, true);
  assert.equal(sim.player.onGround, true);
  assert.equal(sim.player.bottomOffsetY, 0);
  const quarter = Math.PI / 2;
  const remainder = Math.abs(
    sim.player.angleRad - snapAngle90(sim.player.angleRad),
  );
  assert.ok(remainder < 1e-6, `expected 90-deg snap multiple of ${quarter}`);
});

test('touching a target word increments combo, adds 10*combo points, and resolves word', () => {
  const sim = createSimulationState(LEVELS[0], 110);
  sim.spawnTimer = 99;
  sim.words.push({
    id: 'good-1',
    text: 'APPLE',
    img: 'apple',
    isGood: true,
    x: 112,
    offsetY: -88,
    w: 106,
    h: 84,
    hit: false,
    passed: false,
  });

  const ev = stepLinguaSimulation(sim, 'slow', 'visual', 820, false, 1 / 60);
  assert.equal(ev.goodWord?.text, 'APPLE');
  assert.equal(sim.combo, 1);
  assert.equal(sim.score, 10);
  assert.equal(sim.resolvedCount, 1);
  assert.equal(sim.lives, 3);
});

test('touching an intruder word deducts life, resets combo, and triggers gameOver at 0 lives', () => {
  const sim = createSimulationState(LEVELS[0], 110);
  sim.spawnTimer = 99;
  sim.combo = 4;
  sim.lives = 1;
  sim.words.push({
    id: 'bad-1',
    text: 'CAR',
    img: 'car',
    isGood: false,
    x: 112,
    offsetY: -46,
    w: 96,
    h: 42,
    hit: false,
    passed: false,
  });

  const ev = stepLinguaSimulation(sim, 'fast', 'memory', 820, false, 1 / 60);
  assert.equal(ev.badWord?.text, 'CAR');
  assert.equal(sim.lives, 0);
  assert.equal(sim.combo, 0);
  assert.equal(sim.ended, true);
  assert.equal(sim.victory, false);
  assert.equal(ev.gameOver, true);
});

test('missing a target word resets combo and resolves all words to reach 100% victory', () => {
  const sim = createSimulationState(LEVELS[2], 110);
  sim.spawnTimer = 99;
  sim.spawnedCount = sim.totalWords;
  sim.resolvedCount = sim.totalWords - 1;
  sim.combo = 3;
  sim.words.push({
    id: 'missed-good',
    text: 'CAT',
    img: 'cat',
    isGood: true,
    x: -10,
    offsetY: -46,
    w: 96,
    h: 42,
    hit: false,
    passed: false,
  });

  let ev = stepLinguaSimulation(sim, 'slow', 'memory', 820, false, 0.05);
  for (let i = 0; i < 20 && !sim.ended; i++) {
    ev = stepLinguaSimulation(sim, 'slow', 'memory', 820, false, 0.05);
  }
  assert.equal(sim.combo, 0);
  assert.equal(sim.resolvedCount, sim.totalWords);
  assert.equal(computeLevelProgressPct(sim), 100);
  assert.equal(sim.ended, true);
  assert.equal(sim.victory, true);
  assert.equal(ev.victory, true);
});

test('visual mode aerial cards clear grounded cube and syncWordsLayoutForGameMode switches sizes', () => {
  const sim = createSimulationState(LEVELS[0], 110);
  sim.spawnTimer = 99;
  // rng = 0.1 -> inAir = true
  const airBox = spawnNextWord(sim, 820, 'visual', undefined, () => 0.1);
  assert.ok(airBox);
  assert.equal(airBox.h, 84);
  assert.equal(airBox.offsetY, -168);

  // Move card directly over grounded cube: ground cube top is -36, air card bottom is -84 -> no hit
  airBox.x = 112;
  const ev = stepLinguaSimulation(sim, 'slow', 'visual', 820, false, 1 / 60);
  assert.equal(ev.goodWord, null);
  assert.equal(ev.badWord, null);

  // Switch active words to memory mode
  syncWordsLayoutForGameMode(sim.words, 'memory');
  assert.equal(airBox.h, 42);
  assert.equal(airBox.offsetY, -125);
});

test('forgiving 10px player margin ignores shallow 9px outer-edge graze on intruder card', () => {
  const sim = createSimulationState(LEVELS[0], 110);
  sim.spawnTimer = 99;
  // Player box: [110, 146] -> 10px margin gives core [120, 136].
  // After 1/60s at slow speed (245 px/s -> -4.08px), word at x=141 moves to 136.92 > 136,
  // so a 9px visual overlap with the outer cube edge does NOT hit!
  sim.words.push({
    id: 'graze-bad',
    text: 'CAR',
    img: 'car',
    isGood: false,
    x: 141,
    offsetY: -46,
    w: 96,
    h: 42,
    hit: false,
    passed: false,
  });

  const ev = stepLinguaSimulation(sim, 'slow', 'memory', 820, false, 1 / 60);
  assert.equal(ev.badWord, null);
  assert.equal(sim.lives, 3);
});
