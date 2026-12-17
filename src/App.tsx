import { useCallback, useEffect, useRef, useState } from 'react';
import { GameHud } from './components/GameHud';
import { OfflineIndicator } from './components/OfflineIndicator';
import { StatusModal } from './components/StatusModal';
import { TitleScreen } from './components/TitleScreen';
import { soundEngine } from './game/audio';
import {
  getDefaultSelectedLevelId,
  getNextLevel,
  isLevelUnlocked,
  LEVELS,
} from './game/levels';
import {
  computeLevelProgressPct,
  createSimulationState,
  stepLinguaSimulation,
  syncWordsLayoutForGameMode,
} from './game/linguaPhysics';
import {
  FloatingFeedback,
  LinguaTrailSample,
  renderLinguaCanvas,
} from './game/linguaRenderer';
import { ParticlePool } from './game/particles';
import {
  getBestPct,
  loadGameMode,
  loadSpeedMode,
  loadUnlockedLevelIds,
  loadVoiceEnabled,
  saveBestPct,
  saveBestScore,
  saveGameMode,
  saveSpeedMode,
  saveVoiceEnabled,
  unlockLevelId,
} from './game/storage';
import {
  GameMode,
  GameStatus,
  LinguaLevel,
  LinguaSummary,
  SimulationState,
  SpeedMode,
} from './game/types';
import { preloadVocabularyImages } from './game/visualAssets';

interface HudSnapshot {
  lives: number;
  maxLives: number;
  score: number;
  combo: number;
  progressPct: number;
}

function getLevelById(id: string): LinguaLevel {
  return LEVELS.find((l) => l.id === id) ?? LEVELS[0];
}

function getPlayerXForViewport(width: number): number {
  return width < 560 ? 52 : 110;
}

function loadBestPctMap(): Record<string, number> {
  const map: Record<string, number> = {};
  for (const lvl of LEVELS) {
    map[lvl.id] = getBestPct(lvl.id);
  }
  return map;
}

export default function App() {
  const initialAutostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const [status, setStatus] = useState<GameStatus>(
    initialAutostart ? 'playing' : 'title',
  );
  const [unlockedLevelIds, setUnlockedLevelIds] = useState<string[]>(() =>
    loadUnlockedLevelIds(),
  );
  const [bestPctById, setBestPctById] = useState<Record<string, number>>(() =>
    loadBestPctMap(),
  );
  const [selectedLevelId, setSelectedLevelId] = useState<string>(() =>
    getDefaultSelectedLevelId(loadUnlockedLevelIds(), loadBestPctMap()),
  );
  const [speedMode, setSpeedMode] = useState<SpeedMode>(() => loadSpeedMode());
  const [gameMode, setGameMode] = useState<GameMode>(() => loadGameMode());
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(() => {
    const enabled = loadVoiceEnabled();
    soundEngine.setVoiceEnabled(enabled);
    return enabled;
  });
  const [hud, setHud] = useState<HudSnapshot>({
    lives: 3,
    maxLives: 3,
    score: 0,
    combo: 0,
    progressPct: 0,
  });
  const [summary, setSummary] = useState<LinguaSummary | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const statusRef = useRef<GameStatus>(status);
  const levelRef = useRef<LinguaLevel>(getLevelById(selectedLevelId));
  const unlockedRef = useRef<string[]>(unlockedLevelIds);
  const speedModeRef = useRef<SpeedMode>(speedMode);
  const gameModeRef = useRef<GameMode>(gameMode);

  const viewportRef = useRef<{ width: number; height: number }>({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 720,
  });

  const simRef = useRef<SimulationState>(
    createSimulationState(
      getLevelById(selectedLevelId),
      getPlayerXForViewport(viewportRef.current.width),
    ),
  );
  const particlesRef = useRef<ParticlePool>(new ParticlePool());
  const trailRef = useRef<LinguaTrailSample[]>([]);
  const popupsRef = useRef<FloatingFeedback[]>([]);
  const traumaRef = useRef<number>(0);
  const jumpQueuedRef = useRef<boolean>(false);
  const dirtyRenderRef = useRef<boolean>(true);
  const wordWidthCacheRef = useRef<Map<string, number>>(new Map());
  const measureWidthFnRef = useRef<((text: string) => number) | undefined>(
    undefined,
  );
  const hudCacheRef = useRef<HudSnapshot>(hud);

  statusRef.current = status;
  levelRef.current = getLevelById(selectedLevelId);
  unlockedRef.current = unlockedLevelIds;
  speedModeRef.current = speedMode;
  gameModeRef.current = gameMode;

  useEffect(() => {
    document.body.dataset.state = status;
    dirtyRenderRef.current = true;
  }, [status]);

  useEffect(() => {
    const lvl = getLevelById(selectedLevelId);
    preloadVocabularyImages([...lvl.bons, ...lvl.intrus]);
  }, [selectedLevelId]);

  const syncHudIfChanged = useCallback((sim: SimulationState) => {
    const progressPct = sim.victory ? 100 : computeLevelProgressPct(sim);
    const prev = hudCacheRef.current;
    if (
      prev.lives !== sim.lives ||
      prev.score !== sim.score ||
      prev.combo !== sim.combo ||
      prev.progressPct !== progressPct
    ) {
      const next: HudSnapshot = {
        lives: sim.lives,
        maxLives: sim.maxLives,
        score: sim.score,
        combo: sim.combo,
        progressPct,
      };
      hudCacheRef.current = next;
      setHud(next);
    }
  }, []);

  const resetRun = useCallback((levelId: string) => {
    const lvl = getLevelById(levelId);
    const px = getPlayerXForViewport(viewportRef.current.width);
    const freshSim = createSimulationState(lvl, px);
    simRef.current = freshSim;
    particlesRef.current.clear();
    trailRef.current = [];
    popupsRef.current = [];
    traumaRef.current = 0;
    jumpQueuedRef.current = false;
    dirtyRenderRef.current = true;

    const freshHud: HudSnapshot = {
      lives: freshSim.lives,
      maxLives: freshSim.maxLives,
      score: 0,
      combo: 0,
      progressPct: 0,
    };
    hudCacheRef.current = freshHud;
    setHud(freshHud);
    setSummary(null);
  }, []);

  const handleSelectLevel = useCallback(
    (levelId: string) => {
      if (!isLevelUnlocked(levelId, unlockedRef.current)) return;
      setSelectedLevelId(levelId);
      levelRef.current = getLevelById(levelId);
      if (statusRef.current === 'title') {
        resetRun(levelId);
      }
      dirtyRenderRef.current = true;
    },
    [resetRun],
  );

  const handleStart = useCallback(
    (levelId?: string) => {
      const candidateId = levelId ?? selectedLevelId;
      const targetId = isLevelUnlocked(candidateId, unlockedRef.current)
        ? candidateId
        : LEVELS[0].id;
      setSelectedLevelId(targetId);
      levelRef.current = getLevelById(targetId);
      resetRun(targetId);
      setStatus('playing');
    },
    [resetRun, selectedLevelId],
  );

  const handleNextLevel = useCallback(() => {
    const nextLvl = getNextLevel(levelRef.current.id);
    if (nextLvl && isLevelUnlocked(nextLvl.id, unlockedRef.current)) {
      handleStart(nextLvl.id);
    }
  }, [handleStart]);

  const handleChangeSpeedMode = useCallback((mode: SpeedMode) => {
    setSpeedMode(mode);
    speedModeRef.current = mode;
    saveSpeedMode(mode);
  }, []);

  const handleChangeGameMode = useCallback((mode: GameMode) => {
    setGameMode(mode);
    gameModeRef.current = mode;
    saveGameMode(mode);
    syncWordsLayoutForGameMode(
      simRef.current.words,
      mode,
      measureWidthFnRef.current,
    );
    dirtyRenderRef.current = true;
  }, []);

  const handleToggleGameMode = useCallback(() => {
    const next: GameMode =
      gameModeRef.current === 'visual' ? 'memory' : 'visual';
    handleChangeGameMode(next);
  }, [handleChangeGameMode]);

  const handleToggleVoice = useCallback(() => {
    setVoiceEnabled((prev) => {
      const next = !prev;
      soundEngine.setVoiceEnabled(next);
      saveVoiceEnabled(next);
      return next;
    });
  }, []);

  const handleTogglePause = useCallback(() => {
    if (statusRef.current === 'playing') {
      const sim = simRef.current;
      const lvl = levelRef.current;
      const pct = computeLevelProgressPct(sim);
      setSummary({
        victory: false,
        levelId: lvl.id,
        levelTitle: lvl.title,
        progressPct: pct,
        bestPct: getBestPct(lvl.id),
        score: sim.score,
        maxCombo: sim.maxCombo,
        livesRemaining: sim.lives,
      });
      jumpQueuedRef.current = false;
      setStatus('paused');
    } else if (statusRef.current === 'paused') {
      setSummary(null);
      setStatus('playing');
    }
  }, []);

  const handleBackToMenu = useCallback(() => {
    const freshBest = loadBestPctMap();
    const freshUnlocked = loadUnlockedLevelIds();
    setBestPctById(freshBest);
    setUnlockedLevelIds(freshUnlocked);
    unlockedRef.current = freshUnlocked;
    const targetId = getDefaultSelectedLevelId(freshUnlocked, freshBest);
    setSelectedLevelId(targetId);
    levelRef.current = getLevelById(targetId);
    resetRun(targetId);
    setStatus('title');
  }, [resetRun]);

  // Global keyboard & focus controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'KeyM') {
        e.preventDefault();
        handleToggleVoice();
        return;
      }

      if (e.code === 'KeyV') {
        e.preventDefault();
        handleToggleGameMode();
        return;
      }

      if (e.code === 'KeyP' || e.code === 'Escape') {
        if (statusRef.current === 'playing' || statusRef.current === 'paused') {
          e.preventDefault();
          handleTogglePause();
        }
        return;
      }

      const isJumpKey =
        e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW';
      const isStartKey = e.code === 'Space' || e.code === 'Enter';

      if (statusRef.current === 'title' && isStartKey) {
        const activeTag = document.activeElement?.tagName;
        if (
          activeTag !== 'BUTTON' &&
          isLevelUnlocked(levelRef.current.id, unlockedRef.current)
        ) {
          e.preventDefault();
          handleStart(levelRef.current.id);
        }
        return;
      }

      if (statusRef.current === 'gameover' && isStartKey) {
        e.preventDefault();
        handleStart(levelRef.current.id);
        return;
      }

      if (statusRef.current === 'playing' && isJumpKey) {
        e.preventDefault();
        if (!e.repeat) {
          jumpQueuedRef.current = true;
        }
      }
    };

    const clearInput = () => {
      jumpQueuedRef.current = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('blur', clearInput);
    document.addEventListener('visibilitychange', clearInput);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('blur', clearInput);
      document.removeEventListener('visibilitychange', clearInput);
    };
  }, [
    handleStart,
    handleToggleGameMode,
    handleTogglePause,
    handleToggleVoice,
  ]);

  // Main Canvas2D loop & ResizeObserver
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      const width = parent ? parent.clientWidth : window.innerWidth;
      const height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      viewportRef.current = { width, height };
      simRef.current.player.x = getPlayerXForViewport(width);
      dirtyRenderRef.current = true;
    };

    resizeCanvas();
    const ro = new ResizeObserver(() => resizeCanvas());
    if (canvas.parentElement) {
      ro.observe(canvas.parentElement);
    } else {
      window.addEventListener('resize', resizeCanvas);
    }

    const measureWordWidth = (text: string): number => {
      const cached = wordWidthCacheRef.current.get(text);
      if (cached !== undefined) return cached;
      ctx.save();
      ctx.font = '700 17px "Plus Jakarta Sans", system-ui, sans-serif';
      const measured = ctx.measureText(text).width;
      ctx.restore();
      wordWidthCacheRef.current.set(text, measured);
      return measured;
    };
    measureWidthFnRef.current = measureWordWidth;

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);

      const rawDt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const currentStatus = statusRef.current;
      const sim = simRef.current;
      const lvl = levelRef.current;
      const mode = gameModeRef.current;
      const particles = particlesRef.current;
      const popups = popupsRef.current;
      const trail = trailRef.current;
      const { width, height } = viewportRef.current;

      if (currentStatus === 'title') {
        sim.bgOffset = (sim.bgOffset + 78 * rawDt) % 48;
        dirtyRenderRef.current = true;
      } else if (currentStatus === 'playing') {
        const speed = speedModeRef.current === 'slow' ? 245 : 355;
        const jumpPressed = jumpQueuedRef.current;
        jumpQueuedRef.current = false;

        const events = stepLinguaSimulation(
          sim,
          speedModeRef.current,
          mode,
          width,
          jumpPressed,
          rawDt,
          measureWordWidth,
        );

        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].x -= speed * rawDt;
          if (trail[i].x < -40) {
            trail.splice(i, 1);
          }
        }
        trail.push({
          x: sim.player.x + sim.player.size / 2,
          y: sim.player.bottomOffsetY - sim.player.size / 2,
        });
        if (trail.length > 9) {
          trail.shift();
        }

        const playerCenterX = sim.player.x + sim.player.size / 2;

        if (events.jumped) {
          soundEngine.playJump();
          particles.emitRing(playerCenterX, 0, 8, 52, lvl.color, 0.34, 2.5);
          particles.emitBurst(
            playerCenterX,
            0,
            6,
            lvl.color,
            60,
            140,
            2,
            4,
            0.25,
            0.2,
            -Math.PI,
            0,
          );
        }

        if (events.landed) {
          soundEngine.playLand();
          particles.emitBurst(
            playerCenterX,
            0,
            7,
            '#CBD5E1',
            50,
            130,
            2,
            3.5,
            0.22,
            0.3,
            -Math.PI,
            0,
          );
        }

        if (events.goodWord) {
          soundEngine.playGoodWord();
          soundEngine.speakWord(events.goodWord.text, lvl.langVoice);
          particles.emitBurst(
            events.goodWord.x,
            events.goodWord.offsetY,
            16,
            '#22C55E',
            100,
            260,
            3,
            6,
            0.45,
            0.3,
          );
          particles.emitRing(
            events.goodWord.x,
            events.goodWord.offsetY,
            12,
            74,
            '#22C55E',
            0.38,
            3,
          );
          popups.push({
            text: `+${10 * sim.combo}`,
            x: events.goodWord.x,
            y: events.goodWord.offsetY - 14,
            color: '#4ADE80',
            life: 0.75,
            maxLife: 0.75,
          });
        }

        if (events.badWord) {
          soundEngine.playBadWord();
          traumaRef.current = Math.min(1, traumaRef.current + 0.65);
          particles.emitBurst(
            events.badWord.x,
            events.badWord.offsetY,
            18,
            '#EF4444',
            110,
            290,
            3,
            6.5,
            0.5,
            0.35,
          );
          particles.emitRing(
            events.badWord.x,
            events.badWord.offsetY,
            12,
            78,
            '#EF4444',
            0.38,
            3,
          );
          popups.push({
            text: '-1 Life',
            x: events.badWord.x,
            y: events.badWord.offsetY - 14,
            color: '#F87171',
            life: 0.85,
            maxLife: 0.85,
          });
        }

        particles.update(rawDt);
        for (let i = popups.length - 1; i >= 0; i--) {
          popups[i].life -= rawDt;
          popups[i].y -= 42 * rawDt;
          if (popups[i].life <= 0) {
            popups.splice(i, 1);
          }
        }
        if (traumaRef.current > 0) {
          traumaRef.current = Math.max(0, traumaRef.current - rawDt * 2.2);
        }

        syncHudIfChanged(sim);
        dirtyRenderRef.current = true;

        if (events.victory || events.gameOver) {
          if (events.victory) {
            soundEngine.playVictory();
            const nextLvl = getNextLevel(lvl.id);
            if (nextLvl) {
              const updated = unlockLevelId(nextLvl.id);
              unlockedRef.current = updated;
              setUnlockedLevelIds(updated);
            }
          }
          const progressPct = events.victory
            ? 100
            : computeLevelProgressPct(sim);
          const bestPct = saveBestPct(lvl.id, progressPct);
          setBestPctById((prev) => ({ ...prev, [lvl.id]: bestPct }));
          saveBestScore(lvl.id, sim.score);
          setSummary({
            victory: events.victory,
            levelId: lvl.id,
            levelTitle: lvl.title,
            progressPct,
            bestPct,
            score: sim.score,
            maxCombo: sim.maxCombo,
            livesRemaining: sim.lives,
          });
          setStatus('gameover');
        }
      } else {
        const hasLingering =
          particles.hasActive() || popups.length > 0 || traumaRef.current > 0;
        if (hasLingering) {
          particles.update(rawDt);
          for (let i = popups.length - 1; i >= 0; i--) {
            popups[i].life -= rawDt;
            popups[i].y -= 42 * rawDt;
            if (popups[i].life <= 0) {
              popups.splice(i, 1);
            }
          }
          if (traumaRef.current > 0) {
            traumaRef.current = Math.max(0, traumaRef.current - rawDt * 2.4);
          }
          dirtyRenderRef.current = true;
        }
      }

      if (dirtyRenderRef.current) {
        renderLinguaCanvas(ctx, width, height, {
          sim,
          level: lvl,
          gameMode: mode,
          particles,
          trail,
          popups,
          trauma: traumaRef.current,
          timeSec: now / 1000,
        });
        if (
          currentStatus !== 'title' &&
          currentStatus !== 'playing' &&
          !particles.hasActive() &&
          popups.length === 0 &&
          traumaRef.current <= 0
        ) {
          dirtyRenderRef.current = false;
        }
      }
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [syncHudIfChanged]);

  const activeLevel = getLevelById(selectedLevelId);
  const nextLevel = getNextLevel(activeLevel.id);

  return (
    <main
      className={`relative w-screen h-screen overflow-hidden transition-colors duration-300 ${activeLevel.themeBg}`}
    >
      <canvas
        ref={canvasRef}
        onPointerDown={() => {
          if (statusRef.current === 'playing') {
            jumpQueuedRef.current = true;
          }
        }}
        className="block w-full h-full cursor-pointer"
        aria-label="LinguaPulse Game Canvas"
      />

      {status === 'title' && (
        <TitleScreen
          levels={LEVELS}
          selectedLevelId={selectedLevelId}
          unlockedLevelIds={unlockedLevelIds}
          bestPctById={bestPctById}
          speedMode={speedMode}
          gameMode={gameMode}
          voiceEnabled={voiceEnabled}
          onSelectLevel={handleSelectLevel}
          onChangeSpeedMode={handleChangeSpeedMode}
          onChangeGameMode={handleChangeGameMode}
          onToggleVoice={handleToggleVoice}
          onStart={handleStart}
        />
      )}

      {(status === 'playing' || status === 'paused') && (
        <GameHud
          cibleLabel={activeLevel.cibleLabel}
          accentColor={activeLevel.color}
          lives={hud.lives}
          maxLives={hud.maxLives}
          score={hud.score}
          combo={hud.combo}
          progressPct={hud.progressPct}
          gameMode={gameMode}
          voiceEnabled={voiceEnabled}
          onToggleGameMode={handleToggleGameMode}
          onToggleVoice={handleToggleVoice}
          onTogglePause={handleTogglePause}
          onBackToMenu={handleBackToMenu}
        />
      )}

      <StatusModal
        status={status}
        summary={summary}
        levelTitle={activeLevel.title}
        accentColor={activeLevel.color}
        nextLevelTitle={nextLevel ? nextLevel.title : null}
        onResume={handleTogglePause}
        onRetry={() => handleStart(activeLevel.id)}
        onNextLevel={nextLevel ? handleNextLevel : undefined}
        onBackToMenu={handleBackToMenu}
      />

      <OfflineIndicator />
    </main>
  );
}
