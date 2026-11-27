// ============================================================
// 61st Sec — Signature 58 -> 59 -> 60 -> 61 Glitch Counter
// & 61 Watch Loading Spinner
// ============================================================
'use client';

import { useEffect, useState } from 'react';

interface WatchCounterProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loop?: boolean;
  interactive?: boolean;
}

export function WatchCounter({
  className = '',
  size = 'lg',
  loop = false,
  interactive = true,
}: WatchCounterProps) {
  const [tick, setTick] = useState<58 | 59 | 60 | 61>(58);
  const [isGlitching, setIsGlitching] = useState(false);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    const runSequence = () => {
      setTick(58);
      setIsGlitching(false);
      timers.push(setTimeout(() => setTick(59), 600));
      timers.push(setTimeout(() => setTick(60), 1200));
      timers.push(
        setTimeout(() => {
          setIsGlitching(true);
          setTick(61);
        }, 1800)
      );
      timers.push(
        setTimeout(() => {
          setIsGlitching(false);
          if (loop) {
            runSequence();
          }
        }, 2500)
      );
    };

    runSequence();

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [loop, runKey]);

  const sizeConfig = {
    sm: { box: 'px-3 py-1.5 gap-2.5', dial: 'w-7 h-7', num: 'text-xl sm:text-2xl', sub: 'text-[9px]' },
    md: { box: 'px-4 py-2 gap-3', dial: 'w-9 h-9', num: 'text-3xl sm:text-4xl', sub: 'text-[10px]' },
    lg: { box: 'px-5 py-2.5 gap-3.5', dial: 'w-11 h-11', num: 'text-4xl sm:text-5xl', sub: 'text-[11px]' },
    xl: { box: 'px-6 py-3 gap-4', dial: 'w-12 h-12 sm:w-14 sm:h-14', num: 'text-5xl sm:text-6xl', sub: 'text-xs' },
  }[size];

  const handAngle =
    tick === 58 ? -12 : tick === 59 ? -6 : tick === 60 ? 0 : 9;

  return (
    <div
      onClick={interactive ? () => setRunKey((k) => k + 1) : undefined}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setRunKey((k) => k + 1);
              }
            }
          : undefined
      }
      title={interactive ? 'Click to replay 58 -> 61 glitch' : undefined}
      className={`inline-flex items-center border-2 ${
        tick === 61 ? 'border-[#CBA14F] shadow-[4px_4px_0_rgba(203,161,79,0.45)]' : 'border-white/30'
      } bg-[#050505]/95 backdrop-blur-sm transition-all ${
        interactive ? 'cursor-pointer hover:border-white' : ''
      } ${sizeConfig.box} ${className}`}
      aria-label={`61 Watch counter showing ${tick} seconds`}
    >
      {/* 61 Watch Dial SVG */}
      <svg viewBox="0 0 44 44" className={`${sizeConfig.dial} shrink-0`} aria-hidden="true">
        <circle
          cx="22"
          cy="22"
          r="19"
          fill="#090909"
          stroke={tick === 61 ? '#CBA14F' : '#FFFFFF'}
          strokeWidth="2.5"
        />
        <circle
          cx="22"
          cy="22"
          r="15"
          fill="none"
          stroke="#CBA14F"
          strokeWidth="0.9"
          strokeDasharray="2 3"
          opacity="0.7"
        />
        <text
          x="26.5"
          y="10.5"
          textAnchor="middle"
          fill={tick === 61 ? '#8E1F1F' : '#CBA14F'}
          fontSize="5.8"
          fontWeight="900"
          fontFamily="Impact, sans-serif"
        >
          61
        </text>
        <g transform={`rotate(${handAngle} 22 22)`}>
          <line
            x1="22"
            y1="22"
            x2="22"
            y2="6.5"
            stroke={tick === 61 ? '#8E1F1F' : '#CBA14F'}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
        <circle cx="22" cy="22" r="2.4" fill="#CBA14F" />
      </svg>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-2.5">
          <span
            className={`font-display tabular-nums leading-none tracking-wider ${sizeConfig.num} ${
              tick === 61 ? 'text-[#CBA14F]' : 'text-white'
            } ${isGlitching ? 'animate-glitch' : ''}`}
          >
            :{tick}
          </span>
          <span
            className={`font-display uppercase tracking-[0.2em] ${sizeConfig.sub} ${
              tick === 61 ? 'text-[#8E1F1F] bg-[#CBA14F] px-1.5 py-0.5 font-bold' : 'text-white/65'
            }`}
          >
            {tick === 61 ? 'PAST 60' : 'TICKING'}
          </span>
        </div>
      </div>
    </div>
  );
}

export function WatchSpinner({ label = '58… 59… 60… 61' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2" role="status" aria-live="polite">
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 animate-spin text-[#CBA14F]"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.25" />
        <path d="M12 2a10 10 0 0 1 10 10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className="text-xs font-mono tracking-wider uppercase">{label}</span>
    </span>
  );
}
