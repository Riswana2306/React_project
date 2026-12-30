import { useCallback, useEffect, useState } from 'react'
import { useTheme } from './ThemeContext'
import { playTsunamiCrash } from './weatherSound'

const MEGA_WAVE_INTERVAL_SEC = 120 // 2 minutes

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

const TSUNAMI_SPRAY = Array.from({ length: 30 }, (_, i) => ({
  id: `spray-${i}`,
  left: `${(i * 3.4 + 1) % 98}%`,
  delay: `${(i * 0.22) % 3}s`,
  duration: `${1.6 + (i % 4) * 0.45}s`,
}))

const CHOCO_DROPS = Array.from({ length: 34 }, (_, i) => ({
  id: `choco-${i}`,
  left: `${(i * 2.95 + (i % 3) * 1.4) % 96}%`,
  delay: `${(i * 0.35) % 7}s`,
  duration: `${4.6 + (i % 5) * 1.1}s`,
  kind: i % 5 === 0 ? 'dairymilk' : i % 5 === 1 ? 'kitkat' : i % 5 === 2 ? 'bar' : i % 5 === 3 ? 'candy' : 'cookie',
  scale: i % 3 === 0 ? 'scale-110' : i % 2 === 0 ? 'scale-95' : 'scale-75',
}))

const MONEY_DROPS = Array.from({ length: 48 }, (_, i) => ({
  id: `money-${i}`,
  left: `${(i * 2.1 + (i % 5) * 1.7) % 97}%`,
  delay: `${(i * 0.24) % 6.5}s`,
  duration: `${3.8 + (i % 5) * 0.95}s`,
  kind:
    i % 6 === 0
      ? 'inr500'
      : i % 6 === 1
        ? 'inr2000'
        : i % 6 === 2
          ? 'usd100'
          : i % 6 === 3
            ? 'coin'
            : i % 6 === 4
              ? 'bag'
              : 'flying',
  scale: i % 3 === 0 ? 'scale-110' : i % 2 === 0 ? 'scale-95' : 'scale-80',
}))

const BOOK_TITLES = [
  { label: 'React', cls: 'from-cyan-600 to-blue-800 border-cyan-300/80 text-white' },
  { label: 'JS', cls: 'from-amber-400 to-yellow-600 border-yellow-200 text-slate-950' },
  { label: 'HTML', cls: 'from-orange-500 to-red-700 border-orange-200 text-white' },
  { label: 'CSS', cls: 'from-sky-500 to-indigo-700 border-sky-200 text-white' },
  { label: 'Node', cls: 'from-emerald-600 to-green-800 border-emerald-200 text-white' },
  { label: 'Mongo', cls: 'from-teal-600 to-emerald-900 border-teal-200 text-white' },
]

const BOOK_EMOJIS = ['📚', '📖', '📕', '📗', '📘', '📙', '📓', '🎓']

const BOOK_DROPS = Array.from({ length: 44 }, (_, i) => ({
  id: `book-${i}`,
  left: `${(i * 2.3 + (i % 4) * 1.9) % 96}%`,
  delay: `${(i * 0.27) % 7}s`,
  duration: `${4.4 + (i % 5) * 1.05}s`,
  isCard: i % 3 === 0,
  card: BOOK_TITLES[i % BOOK_TITLES.length],
  emoji: BOOK_EMOJIS[i % BOOK_EMOJIS.length],
  scale: i % 3 === 0 ? 'scale-105' : i % 2 === 0 ? 'scale-95' : 'scale-85',
}))

function formatTimer(totalSec) {
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

const WeatherEffects = () => {
  const { isDark, weather, weatherSoundOn } = useTheme()
  const [megaWaveActive, setMegaWaveActive] = useState(false)
  const [megaWaveKey, setMegaWaveKey] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(MEGA_WAVE_INTERVAL_SEC)

  const launchMegaWave = useCallback(() => {
    setMegaWaveKey((k) => k + 1)
    setMegaWaveActive(true)
    setSecondsLeft(MEGA_WAVE_INTERVAL_SEC)
    if (weatherSoundOn) {
      playTsunamiCrash()
    }
  }, [weatherSoundOn])

  // Clear active mega wave after its 4.8s full-height crash animation
  useEffect(() => {
    if (!megaWaveActive) return
    const endTimer = setTimeout(() => {
      setMegaWaveActive(false)
    }, 4900)
    return () => clearTimeout(endTimer)
  }, [megaWaveActive, megaWaveKey])

  // In tsunami mode, trigger a full-height crashing wave every 2 minutes (120s)
  useEffect(() => {
    if (weather !== 'tsunami') {
      setMegaWaveActive(false)
      setSecondsLeft(MEGA_WAVE_INTERVAL_SEC)
      return
    }

    const countdown = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setMegaWaveKey((k) => k + 1)
          setMegaWaveActive(true)
          if (weatherSoundOn) {
            playTsunamiCrash()
          }
          return MEGA_WAVE_INTERVAL_SEC
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(countdown)
  }, [weather, weatherSoundOn])

  if (!weather || weather === 'off') return null

  return (
    <>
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
            <div className="animate-lightning absolute inset-0 bg-gradient-to-b from-cyan-100/80 via-white/55 to-transparent" />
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

        {/* TSUNAMI: Continuous surging waves + full-screen giant wave crash every 2 minutes */}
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

        {/* MONEY: Heavy falling ₹500, ₹2000, $100 notes & golden coins */}
        {weather === 'money' && (
          <>
            <div
              className={`absolute inset-0 ${
                isDark
                  ? 'bg-gradient-to-br from-emerald-950/35 via-amber-950/20 to-green-950/30'
                  : 'bg-gradient-to-br from-emerald-200/25 via-amber-100/25 to-green-100/25'
              }`}
            />
            {MONEY_DROPS.map((item) => (
              <div
                key={item.id}
                className={`absolute -top-20 select-none animate-money-fall ${item.scale}`}
                style={{
                  left: item.left,
                  animationDelay: item.delay,
                  animationDuration: item.duration,
                }}
              >
                {item.kind === 'inr500' && (
                  <div className="flex h-8 w-16 items-center justify-between rounded border border-emerald-200/90 bg-gradient-to-r from-emerald-700 via-teal-600 to-emerald-800 px-1.5 shadow-lg shadow-emerald-950/45">
                    <span className="text-[7px] font-bold text-amber-200">RBI</span>
                    <span className="text-[10px] font-black text-white">₹500</span>
                  </div>
                )}
                {item.kind === 'inr2000' && (
                  <div className="flex h-8 w-16 items-center justify-between rounded border border-pink-200/90 bg-gradient-to-r from-fuchsia-700 via-pink-600 to-purple-700 px-1.5 shadow-lg shadow-fuchsia-950/45">
                    <span className="text-[7px] font-bold text-yellow-200">★</span>
                    <span className="text-[9px] font-black text-white">₹2000</span>
                  </div>
                )}
                {item.kind === 'usd100' && (
                  <div className="flex h-8 w-16 items-center justify-between rounded border border-lime-200/90 bg-gradient-to-r from-green-800 via-lime-700 to-green-900 px-1.5 shadow-lg shadow-green-950/45">
                    <span className="text-[8px] font-bold text-lime-200">$</span>
                    <span className="text-[10px] font-black text-white">$100</span>
                  </div>
                )}
                {item.kind === 'coin' && (
                  <span className="text-2xl drop-shadow-[0_4px_10px_rgba(245,158,11,0.7)]">🪙</span>
                )}
                {item.kind === 'bag' && (
                  <span className="text-2xl drop-shadow-[0_4px_10px_rgba(22,101,52,0.55)]">💰</span>
                )}
                {item.kind === 'flying' && (
                  <span className="text-2xl drop-shadow-[0_4px_10px_rgba(16,185,129,0.6)]">💸</span>
                )}
              </div>
            ))}
          </>
        )}

        {/* BOOKS: Lots of falling coding books, notebooks & graduation caps */}
        {weather === 'books' && (
          <>
            <div
              className={`absolute inset-0 ${
                isDark
                  ? 'bg-gradient-to-br from-indigo-950/35 via-amber-950/15 to-blue-950/30'
                  : 'bg-gradient-to-br from-indigo-200/25 via-amber-100/25 to-sky-100/25'
              }`}
            />
            {BOOK_DROPS.map((item) => (
              <div
                key={item.id}
                className={`absolute -top-20 select-none animate-book-fall ${item.scale}`}
                style={{
                  left: item.left,
                  animationDelay: item.delay,
                  animationDuration: item.duration,
                }}
              >
                {item.isCard ? (
                  <div
                    className={`flex h-11 w-9 flex-col items-center justify-center rounded-r-md rounded-l-sm border border-l-4 bg-gradient-to-br px-0.5 shadow-lg shadow-slate-950/35 ${item.card.cls}`}
                  >
                    <span className="text-[7px] font-black tracking-tight">{item.card.label}</span>
                    <span className="mt-1 h-[2px] w-4 rounded-full bg-current opacity-60" />
                  </div>
                ) : (
                  <span className="text-2xl drop-shadow-[0_4px_10px_rgba(30,41,59,0.45)]">
                    {item.emoji}
                  </span>
                )}
              </div>
            ))}
          </>
        )}
      </div>

      {/* FULL-SCREEN GIANT TSUNAMI WAVE CRASH (triggers every 2 minutes or on click) */}
      {weather === 'tsunami' && megaWaveActive && (
        <div
          key={`mega-${megaWaveKey}`}
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          aria-hidden="true"
        >
          {/* Top splash mist */}
          <div className="animate-tsunami-splash absolute inset-x-0 top-0 h-44 origin-top bg-gradient-to-b from-white/95 via-cyan-100/75 to-transparent" />

          {/* Giant ocean wall rising all the way to the top of the screen */}
          <div className="animate-tsunami-mega absolute inset-0 flex h-[115vh] w-full flex-col">
            <svg
              className="animate-wave-scroll-fast h-28 w-[200%] shrink-0"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
            >
              <path
                d="M0,70 C100,0 200,110 300,55 C400,0 500,110 600,55 C700,0 800,110 900,55 C1000,0 1100,110 1200,70 L1200,120 L0,120 Z"
                fill="rgba(255,255,255,0.92)"
              />
              <path
                d="M0,88 C110,18 220,118 330,72 C440,22 550,118 660,72 C770,22 880,118 990,72 C1080,35 1140,65 1200,88 L1200,120 L0,120 Z"
                fill="rgba(6,182,212,0.95)"
              />
            </svg>
            <div className="w-full flex-1 bg-gradient-to-b from-cyan-500/95 via-sky-700/92 to-indigo-950/95" />
          </div>
        </div>
      )}

      {/* Compact Tsunami countdown & instant test trigger (bottom-left, only in tsunami mode) */}
      {weather === 'tsunami' && (
        <button
          type="button"
          onClick={launchMegaWave}
          title="Triggers full-screen tsunami wave crash (auto every 2 mins)"
          className={`fixed bottom-4 left-4 z-40 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold backdrop-blur-xl transition hover:scale-105 active:scale-95 ${
            isDark
              ? 'border-cyan-300/60 bg-teal-950/85 text-cyan-100 shadow-lg shadow-cyan-950/60 hover:bg-teal-900'
              : 'border-teal-400 bg-white/90 text-teal-900 shadow-lg shadow-cyan-300/60 hover:bg-white'
          }`}
        >
          <span>🌊</span>
          <span>Giant Wave ({formatTimer(secondsLeft)})</span>
        </button>
      )}
    </>
  )
}

export default WeatherEffects
