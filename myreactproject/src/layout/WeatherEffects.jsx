import { useTheme } from './ThemeContext'

const DOT_FLAKES = Array.from({ length: 38 }, (_, i) => ({
  id: `dot-${i}`,
  left: `${(i * 2.7 + (i % 5) * 2.1) % 100}%`,
  size: i % 4 === 0 ? 'h-3 w-3' : i % 3 === 0 ? 'h-2.5 w-2.5' : i % 2 === 0 ? 'h-2 w-2' : 'h-1.5 w-1.5',
  delay: `${(i * 0.55) % 11}s`,
  duration: `${7.5 + (i % 7) * 1.7}s`,
  alt: i % 2 === 0,
}))

const CRYSTAL_FLAKES = Array.from({ length: 14 }, (_, i) => ({
  id: `cry-${i}`,
  left: `${(i * 7.3 + 4) % 96}%`,
  size: i % 3 === 0 ? 'text-base' : i % 2 === 0 ? 'text-sm' : 'text-xs',
  delay: `${(i * 0.9) % 10}s`,
  duration: `${10 + (i % 5) * 2}s`,
}))

const RAIN_DROPS = Array.from({ length: 58 }, (_, i) => ({
  id: `rain-${i}`,
  left: `${(i * 1.75 + (i % 4) * 1.2) % 100}%`,
  height: i % 3 === 0 ? 'h-10' : i % 2 === 0 ? 'h-7' : 'h-5',
  delay: `${(i * 0.19) % 2.4}s`,
  duration: `${0.75 + (i % 5) * 0.12}s`,
}))

const STORM_DROPS = Array.from({ length: 76 }, (_, i) => ({
  id: `storm-${i}`,
  left: `${(i * 1.4 + 2) % 106}%`,
  height: i % 3 === 0 ? 'h-12' : 'h-8',
  delay: `${(i * 0.13) % 1.8}s`,
  duration: `${0.48 + (i % 4) * 0.08}s`,
}))

const SUN_SPARKLES = Array.from({ length: 22 }, (_, i) => ({
  id: `sun-${i}`,
  left: `${(i * 4.7 + 3) % 95}%`,
  top: `${(i * 6.3 + 8) % 85}%`,
  size: i % 3 === 0 ? 'h-2.5 w-2.5' : 'h-1.5 w-1.5',
  delay: `${(i * 0.45) % 5}s`,
  duration: `${3.5 + (i % 4) * 1.2}s`,
}))

const TSUNAMI_SPRAY = Array.from({ length: 24 }, (_, i) => ({
  id: `spray-${i}`,
  left: `${(i * 4.3 + 1) % 98}%`,
  delay: `${(i * 0.25) % 3}s`,
  duration: `${1.8 + (i % 4) * 0.45}s`,
}))

const CHOCO_DROPS = Array.from({ length: 34 }, (_, i) => ({
  id: `choco-${i}`,
  left: `${(i * 2.95 + (i % 3) * 1.4) % 96}%`,
  delay: `${(i * 0.35) % 7}s`,
  duration: `${4.6 + (i % 5) * 1.1}s`,
  kind: i % 5 === 0 ? 'dairymilk' : i % 5 === 1 ? 'kitkat' : i % 5 === 2 ? 'bar' : i % 5 === 3 ? 'candy' : 'cookie',
  scale: i % 3 === 0 ? 'scale-110' : i % 2 === 0 ? 'scale-95' : 'scale-75',
}))

const WeatherEffects = () => {
  const { isDark, weather } = useTheme()

  if (!weather || weather === 'off') return null

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {/* WINTER: Snowflakes + Sparkling Crystals */}
      {weather === 'winter' && (
        <>
          {DOT_FLAKES.map((flake, i) => {
            const tone = isDark
              ? i % 2 === 0
                ? 'bg-white/95 shadow-[0_0_12px_rgba(255,255,255,0.9)]'
                : 'bg-cyan-200/85 shadow-[0_0_10px_rgba(103,232,249,0.8)]'
              : i % 2 === 0
                ? 'bg-white shadow-[0_0_10px_rgba(56,189,248,0.7)]'
                : 'bg-sky-200/90 shadow-[0_0_8px_rgba(99,102,241,0.45)]'

            return (
              <span
                key={flake.id}
                className={`absolute -top-6 rounded-full ${
                  flake.alt ? 'animate-snowfall' : 'animate-snow-sway'
                } ${flake.size} ${tone}`}
                style={{
                  left: flake.left,
                  animationDelay: flake.delay,
                  animationDuration: flake.duration,
                }}
              />
            )
          })}
          {CRYSTAL_FLAKES.map((flake) => (
            <span
              key={flake.id}
              className={`absolute -top-8 select-none animate-snow-sway ${flake.size} ${
                isDark
                  ? 'text-white/80 drop-shadow-[0_0_8px_rgba(165,243,252,0.85)]'
                  : 'text-sky-500/55 drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]'
              }`}
              style={{
                left: flake.left,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
              }}
            >
              ❄
            </span>
          ))}
        </>
      )}

      {/* RAIN: Falling raindrops + soft mist */}
      {weather === 'rain' && (
        <>
          <div
            className={`absolute inset-0 ${
              isDark ? 'bg-sky-950/25' : 'bg-sky-400/10'
            }`}
          />
          {RAIN_DROPS.map((drop) => (
            <span
              key={drop.id}
              className={`absolute -top-12 w-[2px] rounded-full animate-rain-fall ${drop.height} ${
                isDark
                  ? 'bg-gradient-to-b from-transparent via-sky-300/70 to-cyan-100/90'
                  : 'bg-gradient-to-b from-transparent via-sky-500/55 to-blue-600/80'
              }`}
              style={{
                left: drop.left,
                animationDelay: drop.delay,
                animationDuration: drop.duration,
              }}
            />
          ))}
        </>
      )}

      {/* STORM: Intense diagonal rain + thunder lightning flashes */}
      {weather === 'storm' && (
        <>
          <div className="absolute inset-0 bg-slate-950/35" />
          {/* Lightning flash overlay */}
          <div className="animate-lightning absolute inset-0 bg-gradient-to-b from-cyan-100/80 via-white/55 to-transparent" />
          {/* Diagonal heavy rain */}
          {STORM_DROPS.map((drop) => (
            <span
              key={drop.id}
              className={`absolute -top-14 w-[2.5px] rounded-full animate-storm-rain ${drop.height} bg-gradient-to-b from-transparent via-cyan-200/70 to-white/90`}
              style={{
                left: drop.left,
                animationDelay: drop.delay,
                animationDuration: drop.duration,
              }}
            />
          ))}
          {/* Lightning bolt silhouette */}
          <svg
            viewBox="0 0 64 120"
            className="animate-lightning absolute right-[14%] top-12 h-48 w-24 text-cyan-100 drop-shadow-[0_0_24px_rgba(165,243,252,0.95)]"
            fill="currentColor"
          >
            <polygon points="36,0 10,60 28,60 18,120 56,48 36,48 48,0" />
          </svg>
        </>
      )}

      {/* SUNNY: Radiant spinning sun + golden floating dust sparkles */}
      {weather === 'sunny' && (
        <>
          <div
            className={`absolute inset-0 ${
              isDark
                ? 'bg-gradient-to-br from-amber-500/15 via-transparent to-orange-500/10'
                : 'bg-gradient-to-br from-amber-200/35 via-transparent to-yellow-100/30'
            }`}
          />
          {/* Sun Orb + rotating rays */}
          <div className="absolute -right-12 -top-10 flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
            <div
              className="animate-sun-spin absolute inset-0 rounded-full opacity-55"
              style={{
                background:
                  'repeating-conic-gradient(from 0deg, rgba(251,191,36,0.45) 0deg 12deg, transparent 12deg 30deg)',
                maskImage: 'radial-gradient(circle, black 28%, transparent 72%)',
                WebkitMaskImage: 'radial-gradient(circle, black 28%, transparent 72%)',
              }}
            />
            <div className="animate-sun-pulse h-28 w-28 rounded-full bg-gradient-to-br from-yellow-200 via-amber-400 to-orange-500 shadow-[0_0_90px_rgba(251,191,36,0.95)] sm:h-36 sm:w-36" />
          </div>

          {/* Warm floating sparkles */}
          {SUN_SPARKLES.map((s) => (
            <span
              key={s.id}
              className={`absolute rounded-full animate-sparkle-float bg-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.9)] ${s.size}`}
              style={{
                left: s.left,
                top: s.top,
                animationDelay: s.delay,
                animationDuration: s.duration,
              }}
            />
          ))}
        </>
      )}

      {/* TSUNAMI: Multi-layered towering surging ocean waves + seafoam spray */}
      {weather === 'tsunami' && (
        <>
          <div
            className={`absolute inset-0 ${
              isDark
                ? 'bg-gradient-to-t from-cyan-950/60 via-teal-900/15 to-transparent'
                : 'bg-gradient-to-t from-cyan-500/25 via-sky-300/10 to-transparent'
            }`}
          />

          {/* Seafoam spray particles */}
          {TSUNAMI_SPRAY.map((sp) => (
            <span
              key={sp.id}
              className="animate-sparkle-float absolute bottom-20 h-2.5 w-2.5 rounded-full bg-white/90 shadow-[0_0_10px_rgba(255,255,255,0.9)]"
              style={{
                left: sp.left,
                animationDelay: sp.delay,
                animationDuration: sp.duration,
              }}
            />
          ))}

          {/* Back towering wave layer */}
          <div className="animate-tsunami-surge absolute inset-x-0 bottom-0 h-44 w-[200%] overflow-hidden">
            <svg
              className="animate-wave-scroll-slow h-full w-full"
              viewBox="0 0 1200 180"
              preserveAspectRatio="none"
            >
              <path
                d="M0,100 C120,10 240,15 340,95 C460,15 580,5 700,90 C820,10 940,15 1060,95 C1140,40 1180,60 1200,100 L1200,180 L0,180 Z"
                fill={isDark ? 'rgba(8,145,178,0.65)' : 'rgba(6,182,212,0.5)'}
              />
            </svg>
          </div>

          {/* Middle deep ocean wave */}
          <div className="absolute inset-x-0 bottom-0 h-36 w-[200%] overflow-hidden">
            <svg
              className="animate-wave-scroll-fast h-full w-full"
              viewBox="0 0 1200 150"
              preserveAspectRatio="none"
            >
              <path
                d="M0,75 C90,5 210,120 300,65 C390,10 510,120 600,65 C690,10 810,120 900,65 C990,10 1110,120 1200,75 L1200,150 L0,150 Z"
                fill={isDark ? 'rgba(2,132,199,0.75)' : 'rgba(14,165,233,0.62)'}
              />
            </svg>
          </div>

          {/* Front crashing wave with white seafoam crest */}
          <div className="absolute inset-x-0 bottom-0 h-24 w-[200%] overflow-hidden">
            <svg
              className="animate-wave-scroll-slow h-full w-full"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
            >
              <path
                d="M0,55 C100,10 200,95 300,50 C400,5 500,95 600,50 C700,5 800,95 900,50 C1000,5 1100,95 1200,55 L1200,120 L0,120 Z"
                fill={isDark ? 'rgba(14,116,144,0.9)' : 'rgba(3,105,161,0.72)'}
              />
              <path
                d="M0,55 C100,10 200,95 300,50 C400,5 500,95 600,50 C700,5 800,95 900,50 C1000,5 1100,95 1200,55"
                fill="none"
                stroke="rgba(255,255,255,0.85)"
                strokeWidth="5"
              />
            </svg>
          </div>
        </>
      )}
      {/* CHOCO: Falling Dairy Milk, KitKat & chocolate rain */}
      {weather === 'choco' && (
        <>
          <div
            className={`absolute inset-0 ${
              isDark
                ? 'bg-gradient-to-br from-purple-950/35 via-amber-950/25 to-rose-950/25'
                : 'bg-gradient-to-br from-purple-200/30 via-amber-100/25 to-rose-100/25'
            }`}
          />
          {CHOCO_DROPS.map((item) => (
            <div
              key={item.id}
              className={`absolute -top-16 select-none animate-snowfall ${item.scale}`}
              style={{
                left: item.left,
                animationDelay: item.delay,
                animationDuration: item.duration,
              }}
            >
              {item.kind === 'dairymilk' && (
                <div className="flex h-8 w-16 items-center justify-center rounded-md border border-amber-300/70 bg-gradient-to-r from-purple-900 via-purple-700 to-purple-900 px-1 shadow-lg shadow-purple-900/50">
                  <span className="truncate text-[8px] font-black tracking-wide text-amber-200">
                    DairyMilk
                  </span>
                </div>
              )}
              {item.kind === 'kitkat' && (
                <div className="flex h-7 w-14 items-center justify-center rounded-md border border-white/80 bg-gradient-to-r from-red-700 via-red-600 to-red-700 px-1 shadow-lg shadow-red-900/50">
                  <span className="rounded-full bg-white px-1.5 py-0.5 text-[7px] font-black tracking-tight text-red-700">
                    KitKat
                  </span>
                </div>
              )}
              {item.kind === 'bar' && (
                <span className="text-2xl drop-shadow-[0_4px_10px_rgba(69,26,3,0.6)]">🍫</span>
              )}
              {item.kind === 'candy' && (
                <span className="text-xl drop-shadow-[0_4px_8px_rgba(190,24,93,0.5)]">🍬</span>
              )}
              {item.kind === 'cookie' && (
                <span className="text-xl drop-shadow-[0_4px_8px_rgba(120,53,15,0.5)]">🍪</span>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  )
}

export default WeatherEffects
