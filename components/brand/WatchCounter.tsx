// ============================================================
// 61st Sec — Signature 58 -> 59 -> 60 -> 61 Glitch Counter
// & 61 Watch Loading Spinner
// ============================================================
'use client';

import { useEffect, useState } from 'react';

interface WatchCounterProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  loop?: boolean;
}

export function WatchCounter({ className = '', size = 'lg', loop = false }: WatchCounterProps) {
  const [tick, setTick] = useState<58 | 59 | 60 | 61>(58);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    const runSequence = () => {
      setTick(58);
      setIsGlitching(false);
      timers.push(setTimeout(() => setTick(59), 650));
      timers.push(setTimeout(() => setTick(60), 1300));
      timers.push(
        setTimeout(() => {
          setIsGlitching(true);
          setTick(61);
        }, 1950)
      );
      timers.push(
        setTimeout(() => {
          setIsGlitching(false);
          if (loop) {
            runSequence();
          }
        }, 2550)
      );
    };

    runSequence();

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [loop]);

  const sizeClasses = {
    sm: 'text-2xl px-3 py-1',
    md: 'text-4xl px-4 py-2',
    lg: 'text-5xl sm:text-6xl px-5 py-2.5',
  }[size];

  return (
    <div
      className={`inline-flex items-center gap-3 border border-[#C9A227]/60 bg-black/80 backdrop-blur-sm ${sizeClasses} ${className}`}
      aria-label={`61 Watch counter showing ${tick} seconds`}
    >
      {/* Mini 61 Watch Dial SVG */}
      <svg
        viewBox="0 0 40 40"
        className="w-8 h-8 sm:w-10 sm:h-10 shrink-0"
        aria-hidden="true"
      >
        <circle cx="20" cy="20" r="17" fill="#0A0A0A" stroke="#C9A227" strokeWidth="2.5" />
        <circle cx="20" cy="20" r="13.5" fill="none" stroke="#C9A227" strokeWidth="0.75" strokeDasharray="2 3" opacity="0.7" />
        <line
          x1="20"
          y1="20"
          x2={tick === 61 ? '23' : tick === 60 ? '20' : tick === 59 ? '17' : '14'}
          y2="7"
          stroke="#C9A227"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="20" cy="20" r="2" fill="#C9A227" />
      </svg>

      <div className="flex items-baseline gap-2">
        <span
          className={`font-display tabular-nums leading-none tracking-wider ${
            tick === 61 ? 'text-[#C9A227]' : 'text-white'
          } ${isGlitching ? 'animate-glitch' : ''}`}
        >
          :{tick}
        </span>
        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
          {tick === 61 ? 'THE 61ST SEC' : 'COUNTING'}
        </span>
      </div>
    </div>
  );
}

export function WatchSpinner({ label = '58… 59… 60… 61' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2" role="status" aria-live="polite">
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 animate-spin text-[#C9A227]"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.25" />
        <path d="M12 2a10 10 0 0 1 10 10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className="text-xs font-mono tracking-wider uppercase">{label}</span>
    </span>
  );
}
