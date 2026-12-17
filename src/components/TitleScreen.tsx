import React from 'react';
import {
  buildPlayerJourneyTimeline,
  isLevelUnlocked,
} from '../game/levels';
import { GameMode, LinguaLevel, SpeedMode } from '../game/types';
import { PlayerJourneyTimeline } from './PlayerJourneyTimeline';
import { PWAInstallButton } from './PWAInstallButton';

interface TitleScreenProps {
  levels: LinguaLevel[];
  selectedLevelId: string;
  unlockedLevelIds: string[];
  bestPctById: Record<string, number>;
  speedMode: SpeedMode;
  gameMode: GameMode;
  voiceEnabled: boolean;
  onSelectLevel: (levelId: string) => void;
  onChangeSpeedMode: (mode: SpeedMode) => void;
  onChangeGameMode: (mode: GameMode) => void;
  onToggleVoice: () => void;
  onStart: (levelId?: string) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  levels,
  selectedLevelId,
  unlockedLevelIds,
  bestPctById,
  speedMode,
  gameMode,
  voiceEnabled,
  onSelectLevel,
  onChangeSpeedMode,
  onChangeGameMode,
  onToggleVoice,
  onStart,
}) => {
  const activeLevel = levels.find((l) => l.id === selectedLevelId) ?? levels[0];
  const canStart = isLevelUnlocked(activeLevel.id, unlockedLevelIds);
  const timeline = buildPlayerJourneyTimeline(
    activeLevel.id,
    unlockedLevelIds,
    bestPctById,
  );

  return (
    <div className="fixed inset-0 z-20 flex flex-col justify-between pointer-events-none px-4 py-3 sm:px-10 sm:py-8 overflow-y-auto">
      <div className="space-y-2.5 sm:space-y-6">
        {/* Top Title Lockup + Speed & Voice Toggles */}
        <div className="flex flex-wrap items-start justify-between gap-2.5 sm:gap-4">
          <div className="pointer-events-auto max-w-2xl">
            <div className="flex items-center gap-4">
              <svg
                width="48"
                height="48"
                viewBox="0 0 52 52"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect
                  x="11"
                  y="11"
                  width="30"
                  height="30"
                  rx="3"
                  transform="rotate(-12 26 26)"
                  fill={activeLevel.color}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <rect
                  x="18"
                  y="18"
                  width="16"
                  height="16"
                  rx="1.5"
                  transform="rotate(-12 26 26)"
                  fill="#0B1120"
                />
                <rect
                  x="27"
                  y="21"
                  width="6"
                  height="6"
                  transform="rotate(-12 26 26)"
                  fill="#E0F2FE"
                />
              </svg>
              <div>
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-none hud-text-shadow">
                  LINGUAPULSE
                </h1>
                <p className="mt-1.5 text-sm sm:text-base text-slate-300 font-medium max-w-2xl">
                  Hit only words matching the target category and jump to dodge intruders.
                </p>
              </div>
            </div>
          </div>

          {/* Learning Speed + Display Mode + Voice Controls */}
          <div className="pointer-events-auto flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Display mode"
              className="flex items-center p-1 rounded-xl bg-[#0F172A]/95 border border-slate-800"
            >
              <button
                type="button"
                onClick={() => onChangeGameMode('visual')}
                aria-pressed={gameMode === 'visual'}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  gameMode === 'visual'
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-400/70'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                Visual (Images)
              </button>
              <button
                type="button"
                onClick={() => onChangeGameMode('memory')}
                aria-pressed={gameMode === 'memory'}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  gameMode === 'memory'
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-400/70'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                Memory (Words)
              </button>
            </div>

            <div
              role="group"
              aria-label="Game speed"
              className="flex items-center p-1 rounded-xl bg-[#0F172A]/95 border border-slate-800"
            >
              <button
                type="button"
                onClick={() => onChangeSpeedMode('slow')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  speedMode === 'slow'
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-400/70'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                Learning (Slow)
              </button>
              <button
                type="button"
                onClick={() => onChangeSpeedMode('fast')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  speedMode === 'fast'
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-400/70'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                Arcade (Normal)
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleVoice}
              aria-pressed={voiceEnabled}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap ${
                voiceEnabled
                  ? 'bg-sky-500/20 border-sky-400/70 text-sky-300'
                  : 'bg-[#0F172A]/95 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                {voiceEnabled ? (
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                ) : (
                  <>
                    <line x1="22" y1="9" x2="16" y2="15" />
                    <line x1="16" y1="9" x2="22" y2="15" />
                  </>
                )}
              </svg>
              <span>Voice: {voiceEnabled ? 'ON' : 'OFF'}</span>
            </button>

            <PWAInstallButton />
          </div>
        </div>

        {/* Theme Selector + Primary CTA */}
        <div className="pointer-events-auto w-full max-w-5xl">
          <div
            role="radiogroup"
            aria-label="Choose a theme"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-2.5 mb-2.5 sm:mb-4"
          >
            {levels.map((lvl) => {
              const unlocked = isLevelUnlocked(lvl.id, unlockedLevelIds);
              const selected = unlocked && lvl.id === activeLevel.id;
              const best = bestPctById[lvl.id] ?? 0;
              const cardTitle = lvl.title.replace(/\s*\(English\)$/i, '');

              return (
                <button
                  key={lvl.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-disabled={!unlocked}
                  disabled={!unlocked}
                  data-level-id={lvl.id}
                  data-locked={!unlocked ? 'true' : 'false'}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    if (!unlocked) return;
                    onSelectLevel(lvl.id);
                  }}
                  style={selected ? { borderColor: lvl.color } : undefined}
                  className={`text-left px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${
                    !unlocked
                      ? 'bg-[#0A101E]/75 border-slate-800/80 opacity-65 cursor-not-allowed'
                      : selected
                        ? 'bg-[#111C33]/95 shadow-lg'
                        : 'bg-[#0D1426]/90 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-display text-sm sm:text-base font-bold truncate"
                      style={{ color: unlocked ? lvl.color : '#94A3B8' }}
                    >
                      {cardTitle}
                    </span>
                    {unlocked ? (
                      <span className="font-mono-tabular text-xs sm:text-sm font-semibold text-slate-200 shrink-0">
                        {best}%
                      </span>
                    ) : (
                      <span
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 shrink-0"
                        aria-label="Locked"
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-400 truncate">
                    {unlocked ? (
                      <>
                        <span>{lvl.bons.length} words</span>
                        <span aria-hidden="true">·</span>
                        <span>{lvl.themeName}</span>
                      </>
                    ) : (
                      <>
                        <span>{lvl.themeName}</span>
                        <span aria-hidden="true">·</span>
                        <span>Locked</span>
                      </>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              data-start="true"
              disabled={!canStart}
              onClick={(e) => {
                e.currentTarget.blur();
                if (!canStart) return;
                onStart(activeLevel.id);
              }}
              className="inline-flex items-center justify-center gap-2.5 sm:gap-3 px-4 py-2 sm:px-7 sm:py-3.5 rounded-xl font-display text-sm sm:text-base font-bold text-slate-950 transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-white shadow-lg whitespace-nowrap shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: activeLevel.color }}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <polygon points="6,4 20,12 6,20" />
              </svg>
              <span>Start</span>
            </button>

            <span className="text-xs sm:text-sm text-slate-300 font-medium hud-text-shadow">
              {activeLevel.cibleLabel}
            </span>
          </div>
        </div>

        {/* Visual Progress Timeline occupying middle canvas space */}
        <PlayerJourneyTimeline
          nodes={timeline.nodes}
          unlockedCount={timeline.unlockedCount}
          completedCount={timeline.completedCount}
          trackProgressPct={timeline.trackProgressPct}
          onStartLevel={(levelId) => onStart(levelId)}
        />
      </div>

      {/* Bottom control hint */}
      <div className="text-xs sm:text-sm text-slate-400 font-medium hud-text-shadow pt-3">
        Space / Up Arrow / Tap screen to jump · P Pause · M Voice · V Images/Words
      </div>
    </div>
  );
};
