import { Link } from 'react-router-dom'
import { useTheme } from '../layout/ThemeContext'
import { daysList } from '../daysList'

const CARD_GRADIENTS = [
  'from-sky-400 via-blue-500 to-indigo-600',
  'from-cyan-400 via-sky-500 to-blue-600',
  'from-blue-400 via-indigo-500 to-violet-600',
  'from-teal-400 via-cyan-500 to-sky-600',
  'from-indigo-400 via-blue-500 to-cyan-500',
  'from-sky-400 via-violet-500 to-purple-600',
  'from-cyan-400 via-teal-500 to-emerald-500',
  'from-blue-500 via-indigo-500 to-purple-600',
  'from-sky-500 via-blue-600 to-cyan-500',
  'from-violet-400 via-indigo-500 to-blue-600',
  'from-cyan-500 via-blue-500 to-indigo-600',
]

const Home = () => {
  const { isDark, snowOn, triggerRev } = useTheme()

  const cardSurface = isDark
    ? 'border-white/15 bg-white/[0.08] shadow-xl shadow-slate-950/50 hover:border-cyan-300/60 hover:bg-white/[0.13] hover:shadow-cyan-500/20'
    : 'border-white/80 bg-white/75 shadow-lg shadow-sky-200/50 hover:border-sky-300 hover:bg-white/95 hover:shadow-xl hover:shadow-indigo-200/60'

  const pillClass = isDark
    ? 'bg-white/10 text-cyan-200 border border-white/15'
    : 'bg-sky-50/90 text-sky-700 border border-sky-200/80'

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Glossy Title Card */}
      <div
        className={`relative overflow-hidden rounded-3xl border px-6 py-8 text-center backdrop-blur-xl transition-colors duration-300 sm:py-10 ${
          isDark
            ? 'border-white/15 bg-white/[0.07] shadow-2xl shadow-slate-950/50'
            : 'border-white/80 bg-white/70 shadow-xl shadow-sky-200/50'
        }`}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500"
          aria-hidden="true"
        />
        <h1
          className={`text-3xl font-black tracking-tight sm:text-5xl ${
            isDark
              ? 'bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text text-transparent'
              : 'bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-700 bg-clip-text text-transparent'
          }`}
        >
          React Learning
        </h1>
      </div>

      {/* Gradient Shining Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {daysList.map((day, index) => {
          const accent = CARD_GRADIENTS[index % CARD_GRADIENTS.length]

          return (
            <Link
              key={day.path}
              to={`/${day.path}`}
              onClick={() => triggerRev(false)}
              className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 ${cardSurface}`}
            >
              {/* Snow cap sitting across the top of each card */}
              {snowOn && (
                <svg
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-4 w-full"
                  viewBox="0 0 320 20"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0,0 L320,0 L320,6 C305,14 290,5 272,11 C250,18 232,7 210,12 C188,17 170,6 150,12 C128,18 108,5 86,11 C64,17 44,6 22,12 C10,15 4,10 0,7 Z"
                    fill={isDark ? 'rgba(240,249,255,0.85)' : 'rgba(255,255,255,0.95)'}
                  />
                </svg>
              )}

              {/* Top shining gradient bar */}
              <div
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r opacity-90 transition-opacity duration-300 group-hover:opacity-100 ${accent}`}
              />

              {/* Glossy static top highlight */}
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${
                  isDark ? 'from-white/10 to-transparent' : 'from-white/70 to-transparent'
                }`}
                aria-hidden="true"
              />

              {/* Diagonal shine sweep on hover */}
              <div
                className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 -translate-x-[140%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shine"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="mb-5 flex items-center justify-between">
                  <span className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-bold tracking-wider ${pillClass}`}>
                    {day.label}
                  </span>

                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${accent}`}
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.9}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
                      />
                    </svg>
                  </span>
                </div>

                <h2 className={`text-xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {day.label}
                </h2>
                <p className={`mt-1.5 text-sm font-medium ${isDark ? 'text-sky-200/80' : 'text-slate-600'}`}>
                  {day.title}
                </p>
              </div>

              <div
                className={`relative z-10 mt-6 flex items-center justify-end border-t pt-4 text-sm font-bold ${
                  isDark
                    ? 'border-white/10 text-cyan-300 group-hover:text-white'
                    : 'border-sky-100 text-blue-600 group-hover:text-indigo-700'
                }`}
              >
                <span className="inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-1">
                  Open Output →
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default Home
