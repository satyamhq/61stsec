// ============================================================
// 61st Sec — Signature 54 -> 59 -> 61 Digital Seconds Counter & Gold Ring Spinner
// Counts 54->59 then glitches to 61 once Slide 1 enters viewport.
// Numerals only — pure typography display counter. Respects prefers-reduced-motion.
// ============================================================
'use client';

import { useEffect, useRef, useState } from 'react';

interface SecondCounterProps {
  className?: string;
  size?: 'hero' | 'md';
  loop?: boolean;
}

export function SecondCounter({
  className = '',
  size = 'hero',
  loop = false,
}: SecondCounterProps) {
  const [tick, setTick] = useState<54 | 55 | 56 | 57 | 58 | 59 | 61>(54);
  const [isGlitching, setIsGlitching] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const id = setTimeout(() => setTick(61), 0);
      return () => clearTimeout(id);
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const runSequence = () => {
      setTick(54);
      setIsGlitching(false);
      timers.push(setTimeout(() => setTick(55), 220));
      timers.push(setTimeout(() => setTick(56), 440));
      timers.push(setTimeout(() => setTick(57), 660));
      timers.push(setTimeout(() => setTick(58), 880));
      timers.push(setTimeout(() => setTick(59), 1100));
      timers.push(
        setTimeout(() => {
          setIsGlitching(true);
          setTick(61);
        }, 1360)
      );
      timers.push(
        setTimeout(() => {
          setIsGlitching(false);
          if (loop) {
            runSequence();
          }
        }, 1900)
      );
    };

    runSequence();

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [hasStarted, loop]);

  return (
    <div
      ref={containerRef}
      className={`inline-flex items-baseline gap-3 ${className}`}
      aria-label={`61st Sec counter showing ${tick} seconds`}
    >
      <span
        className={`font-display tabular-nums text-[#c9a227] leading-[0.9] font-black ${
          size === 'hero'
            ? 'text-[clamp(64px,10vw,130px)]'
            : 'text-[48px] sm:text-[64px]'
        } ${isGlitching ? 'animate-glitch' : ''}`}
      >
        :{tick}
      </span>
      <span className="font-display text-[12px] font-black uppercase tracking-[0.22em] text-[#f4f1ea]">
        {tick === 61 ? '61ST SECOND' : 'SECONDS'}
      </span>
    </div>
  );
}

export function LoadingSpinner({ label = '58… 59… 61' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2" role="status" aria-live="polite">
      <span
        aria-hidden="true"
        className="spinner-ring inline-block w-4 h-4 border-2 border-[#c9a227] border-t-transparent animate-spin shrink-0"
      />
      <span className="text-[12px] font-extrabold tracking-[0.12em] uppercase">{label}</span>
    </span>
  );
}
