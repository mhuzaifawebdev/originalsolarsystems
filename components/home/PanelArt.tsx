// Decorative solar panel + colored wave used on brand cards and detail hero.
export default function PanelArt({
  from, to, id, className, style,
}: { from: string; to: string; id: string; className?: string; style?: React.CSSProperties }) {
  const cols = Array.from({ length: 7 }, (_, i) => i)
  const rows = Array.from({ length: 8 }, (_, i) => i)
  return (
    <svg viewBox="0 0 260 300" className={className} style={style} aria-hidden="true" preserveAspectRatio="xMaxYMax slice">
      <defs>
        <linearGradient id={`w-${id}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={to} />
          <stop offset="1" stopColor={from} stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id={`p-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1b2a52" />
          <stop offset="1" stopColor="#0a1230" />
        </linearGradient>
      </defs>
      <path d="M260 20 C200 60 150 140 90 300 L260 300 Z" fill={`url(#w-${id})`} />
      <g transform="translate(90 40) skewY(12) rotate(-6)">
        <rect width="150" height="190" rx="3" fill={`url(#p-${id})`} stroke="#c9d1e0" strokeWidth="3" />
        {cols.slice(1).map(c => (
          <line key={`c${c}`} x1={(150 / 7) * c} y1="0" x2={(150 / 7) * c} y2="190" stroke="#5a79c4" strokeOpacity="0.55" strokeWidth="0.8" />
        ))}
        {rows.slice(1).map(r => (
          <line key={`r${r}`} x1="0" y1={(190 / 8) * r} x2="150" y2={(190 / 8) * r} stroke="#5a79c4" strokeOpacity="0.55" strokeWidth="0.8" />
        ))}
      </g>
    </svg>
  )
}
