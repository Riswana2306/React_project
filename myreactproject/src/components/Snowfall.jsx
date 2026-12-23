import { useTheme } from '../context/useTheme'

const FLAKES = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  left: `${(i * 3.1 + (i % 5) * 2.3) % 100}%`,
  size: i % 4 === 0 ? 'h-3 w-3' : i % 3 === 0 ? 'h-2.5 w-2.5' : i % 2 === 0 ? 'h-2 w-2' : 'h-1.5 w-1.5',
  delay: `${(i * 0.65) % 11}s`,
  duration: `${8 + (i % 7) * 1.9}s`,
}))

const Snowfall = () => {
  const { isDark, snowOn } = useTheme()

  if (!snowOn) return null

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {FLAKES.map((flake, i) => {
        const tone = isDark
          ? i % 2 === 0
            ? 'bg-white/90 shadow-[0_0_10px_rgba(255,255,255,0.85)]'
            : 'bg-cyan-200/80 shadow-[0_0_10px_rgba(103,232,249,0.75)]'
          : i % 2 === 0
            ? 'bg-white shadow-[0_0_10px_rgba(56,189,248,0.65)]'
            : 'bg-sky-300/85 shadow-[0_0_8px_rgba(99,102,241,0.45)]'

        return (
          <span
            key={flake.id}
            className={`absolute -top-6 rounded-full animate-snowfall ${flake.size} ${tone}`}
            style={{
              left: flake.left,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
            }}
          />
        )
      })}
    </div>
  )
}

export default Snowfall
