import React, { useEffect, useState } from 'react';
import { PlayerJourneyNode } from '../game/types';

interface PlayerJourneyTimelineProps {
  nodes: PlayerJourneyNode[];
  unlockedCount: number;
  completedCount: number;
  trackProgressPct: number;
  onStartLevel: (levelId: string) => void;
}

export const PlayerJourneyTimeline: React.FC<PlayerJourneyTimelineProps> = ({
  nodes,
  unlockedCount,
  completedCount,
  trackProgressPct,
  onStartLevel,
}) => {
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!lockedNotice) return;
    const timer = window.setTimeout(() => setLockedNotice(null), 2600);
    return () => window.clearTimeout(timer);
  }, [lockedNotice]);

  return (
    <section
      id="player-journey"
      aria-label="Player Journey"
      className="pointer-events-auto w-full max-w-5xl player-timeline px-3.5 py-2.5 sm:px-6 sm:py-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 sm:mb-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-display text-sm sm:text-base font-bold text-slate-100 tracking-tight">
            Player Journey
          </h2>
          {lockedNotice && (
            <span
              role="status"
              className="text-xs font-medium text-amber-300"
            >
              {lockedNotice}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400 font-mono-tabular">
          <span>
            {unlockedCount}/{nodes.length} Unlocked
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {completedCount}/{nodes.length} Completed
          </span>
        </div>
      </div>

      <div className="relative">
        {/* Connecting horizontal progress line aligned with the 36px circle centers across 8 columns */}
        <div
          className="player-timeline-track hidden sm:block"
          aria-hidden="true"
        >
          <div
            className="player-timeline-track-fill"
            style={{ width: `${trackProgressPct}%` }}
          />
        </div>

        <ol className="relative z-10 grid grid-cols-4 sm:grid-cols-8 gap-1.5 sm:gap-2">
          {nodes.map((node) => {
            const statusText =
              node.status === 'completed'
                ? 'Completed'
                : node.status === 'current'
                  ? 'Current'
                  : 'Locked';

            const dotClass =
              node.status === 'completed'
                ? 'timeline-dot--completed'
                : node.status === 'current'
                  ? 'timeline-dot--current'
                  : 'timeline-dot--locked';

            return (
              <li key={node.id} className="min-w-0">
                <button
                  type="button"
                  aria-disabled={!node.unlocked}
                  aria-current={node.isSelected ? 'step' : undefined}
                  data-timeline-id={node.id}
                  data-timeline-status={node.status}
                  data-locked={!node.unlocked ? 'true' : 'false'}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    if (!node.unlocked) {
                      setLockedNotice(
                        `Level ${node.stepNumber} (${node.shortName}) is locked — clear the previous level to unlock.`,
                      );
                      return;
                    }
                    setLockedNotice(null);
                    onStartLevel(node.id);
                  }}
                  className={`stage-point ${
                    node.unlocked ? 'unlocked' : 'locked'
                  } w-full flex flex-col items-center text-center rounded-xl py-1.5 px-1 transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${
                    node.unlocked
                      ? 'cursor-pointer hover:bg-slate-800/40'
                      : 'cursor-not-allowed opacity-70'
                  }`}
                >
                  <span
                    className={`timeline-dot ${dotClass} ${
                      node.isSelected
                        ? 'ring-2 ring-white/80 ring-offset-2 ring-offset-[#0D1426]'
                        : ''
                    }`}
                  >
                    {node.status === 'completed' ? (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : node.status === 'locked' ? (
                      <svg
                        width="14"
                        height="14"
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
                    ) : (
                      <span className="font-mono-tabular text-xs font-extrabold">
                        {node.stepNumber}
                      </span>
                    )}
                  </span>

                  <span
                    className={`mt-1.5 font-display text-xs font-bold truncate max-w-full ${
                      node.unlocked ? 'text-slate-100' : 'text-slate-400'
                    }`}
                  >
                    {node.shortName}
                  </span>

                  <span
                    className={`mt-0.5 text-[11px] truncate max-w-full ${
                      node.status === 'completed'
                        ? 'text-emerald-400 font-semibold'
                        : node.status === 'current'
                          ? 'text-sky-300 font-semibold'
                          : 'text-slate-500'
                    }`}
                  >
                    {statusText}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
