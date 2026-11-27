// ============================================================
// 61st Sec — Reusable Badges (0.0% ALCOHOL & OUT OF STOCK)
// Thick Liquid Death zine stamp styling
// ============================================================

export function ZeroBadge({
  variant = 'dark',
  className = '',
}: {
  variant?: 'dark' | 'light' | 'gold' | 'stamp';
  className?: string;
}) {
  const styles = {
    dark: 'bg-[#050505] text-[#CBA14F] border-2 border-[#CBA14F]',
    light: 'bg-[#0A0A0A] text-[#CBA14F] border-2 border-[#0A0A0A] shadow-[3px_3px_0_#8E1F1F]',
    gold: 'bg-[#CBA14F] text-[#050505] border-2 border-[#CBA14F]',
    stamp: 'bg-[#F5F0E1] text-[#050505] border-2 border-[#050505] shadow-[3px_3px_0_#CBA14F]',
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.18em] ${styles} ${className}`}
    >
      <span className="w-2 h-2 rounded-full bg-current" aria-hidden="true" />
      0.0% ALCOHOL
    </span>
  );
}

export function OutOfStockBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.18em] bg-[#8E1F1F]/25 text-[#FF7A7A] border-2 border-[#8E1F1F] ${className}`}
    >
      OUT OF STOCK
    </span>
  );
}
