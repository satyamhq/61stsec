// ============================================================
// 61st Sec — Signature 54 -> 59 -> 61 Glitch Counter & Watch Spinner (§6 & §8)
// Counts 54->59 then glitches to 61 and stops once hero enters viewport.
// Respects prefers-reduced-motion. Uses watch-icon.svg for spinner.
// ============================================================
'use client';

import { useEffect, useRef, useState } from 'react';
import { IMAGES } from '@/data/images';

interface WatchCounterProps {
  className?: string;
  size?: 'hero' | 'md';
  loop?: boolean;
}

export function WatchCounter({
  className = '',
  size = 'hero',
  loop = false,
}: WatchCounterProps) {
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
      className={`inline-flex items-center gap-4 ${className}`}
      aria-label={`61 Watch counter showing ${tick} seconds`}
    >
      <img
        src={IMAGES.WATCH_SVG.src}
        alt=""
        aria-hidden="true"
        className="watch-circle w-12 h-12 sm:w-16 sm:h-16 shrink-0"
      />
      <div className="flex items-baseline gap-3">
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
    </div>
  );
}

export function WatchSpinner({ label = '58… 59… 61' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2" role="status" aria-live="polite">
      <img
        src={IMAGES.WATCH_SVG.src}
        alt=""
        aria-hidden="true"
        className="watch-circle w-4 h-4 animate-spin shrink-0"
      />
      <span className="text-[12px] font-extrabold tracking-[0.12em] uppercase">{label}</span>
    </span>
  );
}
