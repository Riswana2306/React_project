import { useTheme } from './ThemeContext'

const BikeRider = () => {
  const { isDark, snowOn, bikeSoundOn, triggerRev } = useTheme()

  return (
    <>
      {/* Subtle snowy ground track + animated motorcycle */}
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

        {/* Riding Bike */}
        <div
          className={`absolute bottom-1 left-0 flex items-end ${
            bikeSoundOn ? 'animate-bike-ride-fast' : 'animate-bike-ride'
          }`}
        >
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

          {/* Neon speed trail when sound is on */}
          <div
            className={`mb-2 mr-[-6px] h-1 rounded-full transition-all duration-300 ${
              bikeSoundOn
                ? 'w-16 bg-gradient-to-r from-transparent via-cyan-400 to-amber-300 opacity-90 shadow-[0_0_12px_rgba(34,211,238,0.85)]'
                : 'w-8 bg-gradient-to-r from-transparent to-sky-400/40 opacity-50'
            }`}
          />

          {/* Motorcycle SVG */}
          <div className="relative animate-bike-bounce">
            <svg
              width="58"
              height="36"
              viewBox="0 0 64 40"
              fill="none"
              className={
                isDark
                  ? 'drop-shadow-[0_0_10px_rgba(56,189,248,0.75)]'
                  : 'drop-shadow-[0_2px_6px_rgba(30,64,175,0.35)]'
              }
            >
              {/* Headlight beam */}
              <polygon
                points="53,16 64,12 64,25 53,21"
                fill={isDark ? 'rgba(253,224,71,0.35)' : 'rgba(56,189,248,0.3)'}
              />
              {/* Wheels */}
              <circle
                cx="14"
                cy="29"
                r="8"
                stroke={isDark ? '#38bdf8' : '#0284c7'}
                strokeWidth="3"
                fill={isDark ? '#0f172a' : '#e0f2fe'}
              />
              <circle
                cx="48"
                cy="29"
                r="8"
                stroke={isDark ? '#38bdf8' : '#0284c7'}
                strokeWidth="3"
                fill={isDark ? '#0f172a' : '#e0f2fe'}
              />
              <circle cx="14" cy="29" r="2.2" fill={isDark ? '#e0f2fe' : '#0369a1'} />
              <circle cx="48" cy="29" r="2.2" fill={isDark ? '#e0f2fe' : '#0369a1'} />
              {/* Exhaust pipe */}
              <path
                d="M16 26 L5 24"
                stroke={isDark ? '#cbd5e1' : '#475569'}
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Body & chassis */}
              <path
                d="M14 29 L24 18 L39 18 L48 29 M24 18 L31 11 L43 11 L45 18 M40 12 L46 8"
                stroke={bikeSoundOn ? '#f59e0b' : isDark ? '#67e8f9' : '#2563eb'}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Tank accent */}
              <path
                d="M27 17 C31 12, 37 12, 41 17 Z"
                fill={bikeSoundOn ? '#f97316' : '#38bdf8'}
              />
              {/* Headlight dot */}
              <circle cx="52" cy="18" r="2.4" fill="#fde047" />
              {/* Rider helmet */}
              <circle cx="31" cy="7" r="4" fill={isDark ? '#f8fafc' : '#1e293b'} />
            </svg>
          </div>
        </div>
      </div>

      {/* Floating Rev button (bottom-right) */}
      <button
        type="button"
        onClick={() => triggerRev(true)}
        title="Rev bike sound!"
        className={`fixed bottom-4 right-4 z-40 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold backdrop-blur-xl transition hover:scale-105 active:scale-95 ${
          bikeSoundOn
            ? 'border-amber-400/70 bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-orange-500/40'
            : isDark
              ? 'border-cyan-400/40 bg-slate-900/75 text-cyan-200 shadow-lg shadow-cyan-950/50 hover:bg-slate-800/90'
              : 'border-sky-300 bg-white/85 text-sky-800 shadow-lg shadow-sky-200/70 hover:bg-white'
        }`}
      >
        <span>🏍️</span>
        <span>Rev</span>
      </button>
    </>
  )
}

export default BikeRider
