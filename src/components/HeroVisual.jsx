// Decorative neural-network illustration (pure SVG, no external assets).
const layers = [
  [[40, 90], [40, 180], [40, 270], [40, 360]],
  [[160, 50], [160, 140], [160, 230], [160, 320], [160, 410]],
  [[280, 90], [280, 180], [280, 270], [280, 360]],
  [[400, 160], [400, 290]],
]

export default function HeroVisual() {
  const edges = []
  layers.forEach((layer, i) => {
    if (i === layers.length - 1) return
    layer.forEach((a, ai) => layers[i + 1].forEach((b, bi) => edges.push({ a, b, k: `${i}-${ai}-${bi}` })))
  })
  return (
    <svg viewBox="0 0 440 460" className="h-auto w-full max-w-md" role="img" aria-label="Illustration of a neural network">
      <defs>
        <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#3B82F6" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#8B5CF6" stopOpacity="0.25" />
          <stop offset="1" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="220" cy="230" r="220" fill="url(#glow)" />
      {edges.map((e) => (
        <line key={e.k} x1={e.a[0]} y1={e.a[1]} x2={e.b[0]} y2={e.b[1]} stroke="url(#edge)" strokeOpacity="0.28" strokeWidth="1" />
      ))}
      {layers.flat().map(([x, y], i) => (
        <g key={i} className="pulse-node" style={{ animationDelay: `${(i % 7) * 0.4}s` }}>
          <circle cx={x} cy={y} r="11" fill="#0F1530" stroke="url(#edge)" strokeWidth="2" />
          <circle cx={x} cy={y} r="4" fill="#A78BFA" />
        </g>
      ))}
    </svg>
  )
}
