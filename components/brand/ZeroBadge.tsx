// ============================================================
// 61st Sec — Reusable Badges (0.0% ALCOHOL & OUT OF STOCK)
// ============================================================

export function ZeroBadge({
  variant = 'dark',
  className = '',
}: {
  variant?: 'dark' | 'light' | 'gold';
  className?: string;
}) {
  const styles = {
    dark: 'bg-[#0A0A0A] text-[#C9A227] border-[#C9A227]/60',
    light: 'bg-[#111111] text-[#C9A227] border-[#111111]',
    gold: 'bg-[#C9A227] text-[#0A0A0A] border-[#C9A227]',
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] border ${styles} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
      0.0% ALCOHOL
    </span>
  );
}

export function OutOfStockBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] bg-white/10 text-white/90 border border-white/25 ${className}`}
    >
      OUT OF STOCK
    </span>
  );
}
