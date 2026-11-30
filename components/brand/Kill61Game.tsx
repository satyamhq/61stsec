// ============================================================
// 61st Sec — Working In-Page Game: "KILL 61 SECONDS" (§8.8 & §15.G)
// Plain digital seconds counter as TEXT only (zero clock/watch graphics).
// Leaderboard-free, no fake scores from other users.
// ============================================================
'use client';

import { useState, useEffect } from 'react';

export function Kill61Game() {
  const [running, setRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [bestDiffMs, setBestDiffMs] = useState<number | null>(null);
  const [attempts, setAttempts] = useState(0);

  const TARGET_MS = 61000;

  useEffect(() => {
    if (!running) return;
    let frameId = 0;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      setElapsedMs(timestamp - startTime);
      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [running]);

  const handleStart = () => {
    setElapsedMs(0);
    setRunning(true);
  };

  const handleStop = () => {
    if (!running) return;
    setRunning(false);
    setAttempts((a) => a + 1);
    const diff = Math.abs(elapsedMs - TARGET_MS);
    setBestDiffMs((prev) => (prev === null || diff < prev ? diff : prev));
  };

  const secondsText = (elapsedMs / 1000).toFixed(2);
  const lastDiffText = (Math.abs(elapsedMs - TARGET_MS) / 1000).toFixed(2);

  return (
    <div className="border-[3px] border-[#000000] bg-[#000000] text-[#ffffff] p-8 sm:p-12 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2a2a2a] pb-4">
        <div>
          <p className="ld-kicker">INTERACTIVE TIMEWASTER #01</p>
          <h2 className="ld-h2 text-[#ffffff]">KILL 61 SECONDS</h2>
        </div>
        <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#f4f1ea]">
          TARGET: 61.00S
        </span>
      </div>

      <p className="text-[16px] text-[#f4f1ea]/90 max-w-[600px]">
        Start the counter and stop as close to exactly <strong>61.00 seconds</strong> as your focus allows. Or use our quick-test mode below to tap straight into the 60s zone.
      </p>

      {/* Plain digital seconds counter as TEXT only (§8.8) */}
      <div className="bg-[#0a0a0a] border-[3px] border-[#c9a227] py-10 px-6 text-center space-y-2">
        <p className="font-mono text-[56px] sm:text-[78px] font-black leading-none text-[#c9a227] tabular-nums">
          {secondsText}s
        </p>
        <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#f4f1ea]/80">
          {running
            ? 'COUNTING — HIT STOP AT 61.00S'
            : attempts > 0
              ? `STOPPED AT ${secondsText}S (${lastDiffText}S FROM 61.00S)`
              : 'PRESS START TO BEGIN'}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        {!running ? (
          <button type="button" onClick={handleStart} className="ld-btn ld-btn-gold">
            START 61S RUN
          </button>
        ) : (
          <button type="button" onClick={handleStop} className="ld-btn ld-btn-outline-white">
            STOP AT 61.00S
          </button>
        )}

        {bestDiffMs !== null && (
          <span className="text-[14px] font-bold uppercase tracking-[0.06em] text-[#e8c85a]">
            Your session best delta: {(bestDiffMs / 1000).toFixed(2)}s ({attempts}{' '}
            {attempts === 1 ? 'attempt' : 'attempts'})
          </span>
        )}
      </div>
    </div>
  );
}
