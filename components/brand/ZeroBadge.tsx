// ============================================================
// 61st Sec — Reusable Badges (§3 & §6 Exact Tokens)
// 0.0% ALCOHOL = gold bg / black text
// OUT OF STOCK = red bg / white text
// Font: 11px, 900, line-height 1, 0.09em tracking, uppercase, pad 5px 9px
// ============================================================

export function ZeroBadge({
  className = '',
}: {
  variant?: 'dark' | 'light' | 'gold' | 'stamp';
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center px-[9px] py-[5px] bg-[#c9a227] text-[#000000] text-[11px] font-black leading-none tracking-[0.09em] uppercase border-2 border-[#000000] ${className}`}
    >
      0.0% ALCOHOL
    </span>
  );
}

export function OutOfStockBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center px-[9px] py-[5px] bg-[#8e1f1f] text-[#ffffff] text-[11px] font-black leading-none tracking-[0.09em] uppercase border-2 border-[#000000] ${className}`}
    >
      OUT OF STOCK
    </span>
  );
}
