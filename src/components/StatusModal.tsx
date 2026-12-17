import React from 'react';
import { GameStatus, LinguaSummary } from '../game/types';

interface StatusModalProps {
  status: GameStatus;
  summary: LinguaSummary | null;
  levelTitle: string;
  accentColor: string;
  nextLevelTitle?: string | null;
  onResume: () => void;
  onRetry: () => void;
  onNextLevel?: () => void;
  onBackToMenu: () => void;
}

export const StatusModal: React.FC<StatusModalProps> = ({
  status,
  summary,
  levelTitle,
  accentColor,
  nextLevelTitle,
  onResume,
  onRetry,
  onNextLevel,
  onBackToMenu,
}) => {
  if (status !== 'paused' && status !== 'gameover') {
    return null;
  }

  const isPaused = status === 'paused';
  const isVictory = status === 'gameover' && Boolean(summary?.victory);

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-[#050812]/80"
      role="dialog"
      aria-modal="true"
      aria-labelledby="status-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#0F172A] border border-slate-700/90 p-6 sm:p-7 shadow-2xl">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {summary?.levelTitle ?? levelTitle}
        </div>
        <h2
          id="status-modal-title"
          className="mt-1 font-display text-2xl sm:text-3xl font-extrabold"
          style={{
            color: isPaused ? '#FFFFFF' : isVictory ? '#22C55E' : '#EF4444',
          }}
        >
          {isPaused ? 'Paused' : isVictory ? 'LEVEL COMPLETE!' : 'GAME OVER'}
        </h2>
        <p className="mt-1 text-sm text-slate-300">
          {isPaused
            ? 'Resume your run or switch to another theme.'
            : isVictory
              ? nextLevelTitle
                ? `Well done! Unlocked: ${nextLevelTitle}.`
                : 'Well done! Every word in this theme has been cleared.'
              : 'You lost all your lives hitting intruder words.'}
        </p>

        {summary && (
          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-[#090E1D] border border-slate-800 p-3">
              <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Progress
              </div>
              <div
                className="mt-1 font-mono-tabular text-xl font-bold"
                style={{ color: accentColor }}
              >
                {summary.progressPct}%
              </div>
            </div>

            <div className="rounded-xl bg-[#090E1D] border border-slate-800 p-3">
              <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Score
              </div>
              <div className="mt-1 font-mono-tabular text-xl font-bold text-white">
                {summary.score}
              </div>
            </div>

            <div className="rounded-xl bg-[#090E1D] border border-slate-800 p-3">
              <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Best
              </div>
              <div className="mt-1 font-mono-tabular text-xl font-bold text-white">
                {summary.bestPct}%
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          {isPaused ? (
            <button
              type="button"
              data-start="true"
              onClick={(e) => {
                e.currentTarget.blur();
                onResume();
              }}
              className="flex-1 px-5 py-3 rounded-xl font-display text-sm font-bold text-slate-950 transition-transform active:scale-[0.98] whitespace-nowrap"
              style={{ backgroundColor: accentColor }}
            >
              Resume
            </button>
          ) : isVictory && nextLevelTitle && onNextLevel ? (
            <button
              type="button"
              data-next="true"
              onClick={(e) => {
                e.currentTarget.blur();
                onNextLevel();
              }}
              className="flex-1 px-5 py-3 rounded-xl font-display text-sm font-bold text-slate-950 transition-transform active:scale-[0.98] whitespace-nowrap"
              style={{ backgroundColor: accentColor }}
            >
              Next Level
            </button>
          ) : (
            <button
              type="button"
              data-start="true"
              onClick={(e) => {
                e.currentTarget.blur();
                onRetry();
              }}
              className="flex-1 px-5 py-3 rounded-xl font-display text-sm font-bold text-slate-950 transition-transform active:scale-[0.98] whitespace-nowrap"
              style={{ backgroundColor: accentColor }}
            >
              Play Again
            </button>
          )}

          {(isPaused || (isVictory && nextLevelTitle && onNextLevel)) && (
            <button
              type="button"
              onClick={(e) => {
                e.currentTarget.blur();
                onRetry();
              }}
              className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-slate-100 transition-colors whitespace-nowrap"
            >
              {isPaused ? 'Restart' : 'Play Again'}
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur();
              onBackToMenu();
            }}
            className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 hover:bg-slate-800 text-sm font-semibold text-slate-200 transition-colors whitespace-nowrap"
          >
            Change Theme
          </button>
        </div>
      </div>
    </div>
  );
};
