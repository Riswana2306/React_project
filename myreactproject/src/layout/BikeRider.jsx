import { useEffect, useState } from 'react'
import { useTheme } from './ThemeContext'

const BikeRider = () => {
  const { isDark, snowOn, bikeSoundOn, bikeSprintId, triggerRev } = useTheme()
  const [sprinting, setSprinting] = useState(false)

  // Whenever Bike or Rev is clicked, ride across the screen within 1.8 seconds
  useEffect(() => {
    if (bikeSprintId === 0) return
    setSprinting(true)
    const timer = setTimeout(() => {
      setSprinting(false)
    }, 1850)
    return () => clearTimeout(timer)
  }, [bikeSprintId])

  const rideClass = sprinting
    ? 'animate-bike-ride-sprint'
    : bikeSoundOn
      ? 'animate-bike-ride-fast'
      : 'animate-bike-ride'

  const fastActive = sprinting || bikeSoundOn

  return (
    <>
      {/* Subtle ground track + animated Royal Enfield motorcycle */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 overflow-hidden" aria-hidden="true">
        {/* Soft snow drift bank at bottom edge */}
        {snowOn && (
          <div
            className={`h-3 w-full ${
              isDark
                ? 'bg-gradient-to-t from-white/25 via-cyan-100/10 to-transparent'
                : 'bg-gradient-to-t from-white/95 via-sky-50/60 to-transparent'
            }`}
          />
        )}

        {/* Riding Bike — remount key restarts sprint immediately from left edge */}
        <div
          key={sprinting ? `sprint-${bikeSprintId}` : bikeSoundOn ? 'fast' : 'idle'}
          className={`absolute bottom-1 left-0 flex items-end ${rideClass}`}
        >
          {/* Heavy exhaust smoke puffs when revving/riding fast */}
          {fastActive && (
            <div className="relative mr-[-4px] flex h-8 w-10 items-end">
              <span
                className="animate-exhaust-puff absolute bottom-1 right-0 h-3 w-3 rounded-full bg-amber-300/70 blur-[1px]"
                style={{ animationDelay: '0s' }}
              />
              <span
                className="animate-exhaust-puff absolute bottom-1.5 right-2 h-2.5 w-2.5 rounded-full bg-slate-300/80 blur-[1px]"
                style={{ animationDelay: '0.14s' }}
              />
              <span
                className="animate-exhaust-puff absolute bottom-2 right-4 h-2 w-2 rounded-full bg-orange-400/60 blur-[1px]"
                style={{ animationDelay: '0.28s' }}
              />
            </div>
          )}

          {/* Snow spray kicked up behind rear wheel */}
          {snowOn && (
            <div className="relative mr-1 flex h-6 w-8 items-end">
              <span
                className="animate-snow-spray absolute bottom-0 right-0 h-2 w-2 rounded-full bg-white/90 shadow-sm"
                style={{ animationDelay: '0s' }}
              />
              <span
                className="animate-snow-spray absolute bottom-1 right-2 h-1.5 w-1.5 rounded-full bg-cyan-200/90"
                style={{ animationDelay: '0.2s' }}
              />
              <span
                className="animate-snow-spray absolute bottom-0 right-3 h-2 w-2 rounded-full bg-white/80"
                style={{ animationDelay: '0.4s' }}
              />
            </div>
          )}

          {/* Fiery speed trail when bike sound or sprint is active */}
          <div
            className={`mb-2.5 mr-[-6px] rounded-full transition-all duration-200 ${
              fastActive
                ? 'h-1.5 w-24 bg-gradient-to-r from-transparent via-orange-400 to-amber-200 opacity-95 shadow-[0_0_16px_rgba(249,115,22,0.9)]'
                : 'h-1 w-8 bg-gradient-to-r from-transparent to-sky-400/40 opacity-50'
            }`}
          />

          {/* Royal Enfield style Motorcycle SVG */}
          <div className="relative animate-bike-bounce">
            <svg
              width="72"
              height="44"
              viewBox="0 0 72 44"
              fill="none"
              className={
                fastActive
                  ? 'drop-shadow-[0_0_14px_rgba(249,115,22,0.85)]'
                  : isDark
                    ? 'drop-shadow-[0_0_10px_rgba(56,189,248,0.75)]'
                    : 'drop-shadow-[0_2px_6px_rgba(30,64,175,0.35)]'
              }
            >
              {/* Headlight beam */}
              <polygon
                points="58,18 72,11 72,27 58,23"
                fill={fastActive ? 'rgba(253,224,71,0.52)' : isDark ? 'rgba(253,224,71,0.35)' : 'rgba(56,189,248,0.3)'}
              />
              {/* Heavy Wheels */}
              <circle
                cx="16"
                cy="32"
                r="9.5"
                stroke={fastActive ? '#f59e0b' : isDark ? '#38bdf8' : '#0284c7'}
                strokeWidth="3.5"
                fill={isDark ? '#0f172a' : '#e0f2fe'}
              />
              <circle
                cx="53"
                cy="32"
                r="9.5"
                stroke={fastActive ? '#f59e0b' : isDark ? '#38bdf8' : '#0284c7'}
                strokeWidth="3.5"
                fill={isDark ? '#0f172a' : '#e0f2fe'}
              />
              <circle cx="16" cy="32" r="2.6" fill={isDark ? '#e0f2fe' : '#0369a1'} />
              <circle cx="53" cy="32" r="2.6" fill={isDark ? '#e0f2fe' : '#0369a1'} />
              {/* Long classic chrome exhaust pipe */}
              <path
                d="M22 28 L4 28"
                stroke={fastActive ? '#f8fafc' : isDark ? '#cbd5e1' : '#475569'}
                strokeWidth="3.8"
                strokeLinecap="round"
              />
              {/* Heavy engine block */}
              <rect
                x="27"
                y="22"
                width="13"
                height="9"
                rx="2"
                fill={isDark ? '#475569' : '#334155'}
                stroke={fastActive ? '#fbbf24' : '#94a3b8'}
                strokeWidth="1.2"
              />
              {/* Classic Bullet chassis & handlebar */}
              <path
                d="M16 32 L26 19 L43 19 L53 32 M26 19 L34 12 L46 12 L49 20 M44 13 L50 8"
                stroke={fastActive ? '#f97316' : isDark ? '#67e8f9' : '#2563eb'}
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Teardrop Bullet fuel tank */}
              <path
                d="M28 19 C32 11, 41 11, 45 19 Z"
                fill={fastActive ? '#dc2626' : '#0284c7'}
                stroke="#fde047"
                strokeWidth="1"
              />
              {/* Round classic headlight */}
              <circle cx="56" cy="20" r="3" fill="#fde047" />
              {/* Rider */}
              <circle cx="34" cy="7.5" r="4.5" fill={isDark ? '#f8fafc' : '#1e293b'} />
            </svg>
          </div>
        </div>
      </div>

      {/* Floating Royal Enfield Rev button (bottom-right) */}
      <button
        type="button"
        onClick={() => triggerRev(true)}
        title="Heavy Royal Enfield rev & 2s ride!"
        className={`fixed bottom-4 right-4 z-40 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold backdrop-blur-xl transition hover:scale-105 active:scale-95 ${
          fastActive
            ? 'border-amber-300 bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/50'
            : isDark
              ? 'border-cyan-400/40 bg-slate-900/75 text-cyan-200 shadow-lg shadow-cyan-950/50 hover:bg-slate-800/90'
              : 'border-sky-300 bg-white/85 text-sky-800 shadow-lg shadow-sky-200/70 hover:bg-white'
        }`}
      >
        <span>🏍️</span>
        <span>{sprinting ? 'VROOM!' : 'RE Rev'}</span>
      </button>
    </>
  )
}

export default BikeRider
