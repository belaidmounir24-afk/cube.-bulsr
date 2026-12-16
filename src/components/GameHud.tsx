import React from 'react';
import { GameMode } from '../game/types';

interface GameHudProps {
  cibleLabel: string;
  accentColor: string;
  lives: number;
  maxLives: number;
  score: number;
  combo: number;
  progressPct: number;
  gameMode: GameMode;
  voiceEnabled: boolean;
  onToggleGameMode: () => void;
  onToggleVoice: () => void;
  onTogglePause: () => void;
  onBackToMenu: () => void;
}

export const GameHud: React.FC<GameHudProps> = ({
  cibleLabel,
  accentColor,
  lives,
  maxLives,
  score,
  combo,
  progressPct,
  gameMode,
  voiceEnabled,
  onToggleGameMode,
  onToggleVoice,
  onTogglePause,
  onBackToMenu,
}) => {
  return (
    <div className="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2.5 sm:gap-3">
        {/* Top-left: Lives & Score/Combo */}
        <div className="order-1 flex flex-col gap-1">
          <div className="flex items-center gap-1.5" aria-label={`Lives: ${lives} of ${maxLives}`}>
            {Array.from({ length: maxLives }).map((_, idx) => {
              const filled = idx < lives;
              return (
                <svg
                  key={idx}
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill={filled ? '#EF4444' : 'none'}
                  stroke={filled ? '#FCA5A5' : '#475569'}
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              );
            })}
          </div>
          <div className="flex items-baseline gap-2 hud-text-shadow">
            <span className="font-display text-2xl sm:text-3xl font-extrabold text-white font-mono-tabular">
              {score}
            </span>
            <span className="text-xs font-semibold text-slate-300 font-mono-tabular">
              pts · x{combo}
            </span>
          </div>
        </div>

        {/* Top-center: Target Category Banner */}
        <div className="order-3 sm:order-2 w-full sm:w-auto flex flex-col items-center">
          <div
            className="px-4 py-1.5 sm:py-2 rounded-xl bg-[#0F172A]/95 border text-xs sm:text-sm font-display font-extrabold tracking-wide text-white shadow-lg whitespace-nowrap"
            style={{ borderColor: accentColor }}
          >
            {cibleLabel}
          </div>
          <div className="mt-1.5 sm:mt-2 w-48 sm:w-64 h-2 rounded-full bg-[#090E1A]/90 border border-slate-700/70 overflow-hidden p-0.5">
            <div
              className="h-full rounded-full transition-[width] duration-150"
              style={{
                width: `${progressPct}%`,
                backgroundColor: accentColor,
              }}
            />
          </div>
        </div>

        {/* Top-right: Progress %, Mode, Voice, Pause, Menu */}
        <div className="order-2 sm:order-3 pointer-events-auto flex items-center gap-1.5 sm:gap-2">
          <div className="px-2.5 sm:px-3 py-2 rounded-lg bg-[#0E1629]/95 border border-slate-700/80 font-mono-tabular text-xs font-bold text-slate-200">
            {progressPct}%
          </div>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleGameMode();
            }}
            aria-label={
              gameMode === 'visual'
                ? 'Switch to Memory Mode (V)'
                : 'Switch to Visual Mode (V)'
            }
            title={
              gameMode === 'visual'
                ? 'Visual Mode: Images + Words (V)'
                : 'Memory Mode: Words Only (V)'
            }
            className="w-10 h-10 rounded-lg bg-[#0E1629]/95 border border-slate-700/80 text-slate-200 hover:bg-slate-800 flex items-center justify-center transition-colors"
          >
            {gameMode === 'visual' ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="4 7 4 4 20 4 20 7" />
                <line x1="9" y1="20" x2="15" y2="20" />
                <line x1="12" y1="4" x2="12" y2="20" />
              </svg>
            )}
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleVoice();
            }}
            aria-label={voiceEnabled ? 'Mute Voice (M)' : 'Enable Voice (M)'}
            title={voiceEnabled ? 'Mute Voice (M)' : 'Enable Voice (M)'}
            className="w-10 h-10 rounded-lg bg-[#0E1629]/95 border border-slate-700/80 text-slate-200 hover:bg-slate-800 flex items-center justify-center transition-colors"
          >
            <svg
              width="18"
              height="18"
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
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onTogglePause();
            }}
            aria-label="Pause (P)"
            title="Pause (P)"
            className="w-10 h-10 rounded-lg bg-[#0E1629]/95 border border-slate-700/80 text-slate-200 hover:bg-slate-800 flex items-center justify-center transition-colors"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onBackToMenu();
            }}
            className="px-3 py-2.5 rounded-lg bg-[#0E1629]/95 border border-slate-700/80 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            Menu
          </button>
        </div>
      </div>

      <div className="sm:hidden text-xs text-slate-300 font-medium hud-text-shadow">
        Tap screen to jump
      </div>
    </div>
  );
};
