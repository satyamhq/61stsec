// ============================================================
// 61st Sec — Liquid Death Style Torn Paper Edge & Watch Crest Decor
// ============================================================

export function TornEdge({
  fill = '#F5F0E1',
  flip = false,
  className = '',
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none select-none pointer-events-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        className="w-full h-5 sm:h-7 md:h-9 block"
      >
        <path
          fill={fill}
          d="M0,36 L0,20 L28,12 L52,24 L84,8 L116,22 L148,14 L176,26 L210,10 L248,22 L286,6 L320,25 L354,12 L388,21 L422,7 L458,24 L492,15 L528,27 L564,9 L602,22 L636,11 L672,26 L708,8 L742,20 L776,12 L812,24 L848,7 L886,21 L924,13 L958,26 L996,10 L1030,22 L1068,8 L1106,25 L1144,12 L1178,24 L1214,9 L1250,22 L1288,11 L1326,25 L1362,10 L1398,21 L1440,14 L1440,36 Z"
        />
      </svg>
    </div>
  );
}

export function WatchWatermark({
  className = '',
  strokeColor = '#CBA14F',
  opacity = 0.08,
}: {
  className?: string;
  strokeColor?: string;
  opacity?: number;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="90" fill="none" stroke={strokeColor} strokeWidth="3" />
      <circle cx="100" cy="100" r="76" fill="none" stroke={strokeColor} strokeWidth="1" strokeDasharray="3 5" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 100 + Math.sin(angle) * 78;
        const y1 = 100 - Math.cos(angle) * 78;
        const x2 = 100 + Math.sin(angle) * 88;
        const y2 = 100 - Math.cos(angle) * 88;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={strokeColor}
            strokeWidth="2.5"
          />
        );
      })}
      <line
        x1="100"
        y1="100"
        x2="112"
        y2="32"
        stroke={strokeColor}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="100" cy="100" r="5" fill={strokeColor} />
      <text
        x="118"
        y="48"
        textAnchor="middle"
        fill={strokeColor}
        fontSize="18"
        fontWeight="900"
        fontFamily="Impact, sans-serif"
      >
        61
      </text>
    </svg>
  );
}
