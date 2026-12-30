import { Outlet, useLocation, Link } from 'react-router-dom'
import WeatherEffects from './WeatherEffects'
import BikeRider from './BikeRider'
import { useTheme } from './ThemeContext'
import { daysList } from '../daysList'

const SEASONS = [
  {
    id: 'winter',
    icon: '❄',
    label: 'Winter',
    activeDark: 'from-cyan-500/40 to-sky-500/40 border-cyan-300/60 text-cyan-100 shadow-cyan-500/30',
    activeLight: 'from-sky-100 to-cyan-100 border-sky-400 text-sky-900 shadow-sky-200/80',
  },
  {
    id: 'rain',
    icon: '🌧',
    label: 'Rain',
    activeDark: 'from-blue-500/40 to-indigo-500/40 border-blue-300/60 text-blue-100 shadow-blue-500/30',
    activeLight: 'from-blue-100 to-indigo-100 border-blue-400 text-blue-900 shadow-blue-200/80',
  },
  {
    id: 'storm',
    icon: '⛈',
    label: 'Storm',
    activeDark: 'from-violet-600/45 to-slate-600/50 border-violet-300/60 text-violet-100 shadow-violet-500/35',
    activeLight: 'from-slate-700 to-indigo-800 border-indigo-600 text-white shadow-indigo-300/70',
  },
  {
    id: 'sunny',
    icon: '☀',
    label: 'Sunny',
    activeDark: 'from-amber-500/40 to-orange-500/40 border-amber-300/60 text-amber-100 shadow-amber-500/30',
    activeLight: 'from-amber-100 to-yellow-100 border-amber-400 text-amber-900 shadow-amber-200/80',
  },
  {
    id: 'tsunami',
    icon: '🌊',
    label: 'Tsunami',
    activeDark: 'from-teal-500/45 to-cyan-600/45 border-teal-300/60 text-teal-100 shadow-teal-500/35',
    activeLight: 'from-teal-100 to-cyan-200 border-teal-500 text-teal-950 shadow-teal-200/80',
  },
  {
    id: 'choco',
    icon: '🍫',
    label: 'Choco',
    activeDark: 'from-purple-600/50 to-amber-700/50 border-amber-300/60 text-amber-100 shadow-purple-500/40',
    activeLight: 'from-purple-100 to-amber-100 border-purple-400 text-purple-950 shadow-purple-200/80',
  },
  {
    id: 'money',
    icon: '💵',
    label: 'Money',
    activeDark: 'from-emerald-600/50 to-amber-600/45 border-emerald-300/60 text-emerald-100 shadow-emerald-500/40',
    activeLight: 'from-emerald-100 to-amber-100 border-emerald-500 text-emerald-950 shadow-emerald-200/80',
  },
  {
    id: 'books',
    icon: '📚',
    label: 'Books',
    activeDark: 'from-indigo-600/50 to-amber-600/45 border-indigo-300/60 text-indigo-100 shadow-indigo-500/40',
    activeLight: 'from-indigo-100 to-amber-100 border-indigo-400 text-indigo-950 shadow-indigo-200/80',
  },
]

function getPageBg(weather, isDark) {
  if (isDark) {
    switch (weather) {
      case 'storm':
        return 'bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100'
      case 'sunny':
        return 'bg-gradient-to-br from-slate-950 via-amber-950/70 to-orange-950/60 text-slate-100'
      case 'tsunami':
        return 'bg-gradient-to-br from-slate-950 via-teal-950 to-cyan-950 text-slate-100'
      case 'choco':
        return 'bg-gradient-to-br from-purple-950 via-stone-900 to-amber-950 text-slate-100'
      case 'money':
        return 'bg-gradient-to-br from-emerald-950 via-slate-900 to-amber-950 text-slate-100'
      case 'books':
        return 'bg-gradient-to-br from-indigo-950 via-slate-900 to-amber-950/80 text-slate-100'
      case 'rain':
        return 'bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-slate-100'
      default:
        return 'bg-gradient-to-br from-slate-950 via-indigo-950 to-sky-950 text-slate-100'
    }
  }

  switch (weather) {
    case 'storm':
      return 'bg-gradient-to-br from-slate-300 via-indigo-100 to-slate-200 text-slate-900'
    case 'sunny':
      return 'bg-gradient-to-br from-amber-100 via-yellow-50 to-orange-100 text-slate-900'
    case 'tsunami':
      return 'bg-gradient-to-br from-cyan-100 via-teal-50 to-sky-200 text-slate-900'
    case 'choco':
      return 'bg-gradient-to-br from-purple-100 via-amber-50 to-rose-100 text-slate-900'
    case 'money':
      return 'bg-gradient-to-br from-emerald-100 via-lime-50 to-amber-100 text-slate-900'
    case 'books':
      return 'bg-gradient-to-br from-indigo-100 via-amber-50 to-sky-100 text-slate-900'
    case 'rain':
      return 'bg-gradient-to-br from-slate-200 via-sky-100 to-blue-100 text-slate-900'
    default:
      return 'bg-gradient-to-br from-sky-100 via-indigo-50 to-cyan-100 text-slate-900'
  }
}

function getActiveDay(pathname) {
  return daysList.find(
    (d) => pathname === `/${d.path}` || pathname.startsWith(`/${d.path}/`)
  )
}

const MainLayout = () => {
  const {
    isDark,
    toggleTheme,
    weather,
    setWeather,
    weatherSoundOn,
    toggleWeatherSound,
    bikeSoundOn,
    toggleBikeSound,
  } = useTheme()
  const location = useLocation()
  const activeDay = getActiveDay(location.pathname)

  const pageBg = getPageBg(weather, isDark)

  const navBg = isDark
    ? 'border-white/10 bg-slate-950/70 shadow-lg shadow-indigo-950/40'
    : 'border-white/75 bg-white/70 shadow-lg shadow-sky-200/40'

  const subtleBtn = isDark
    ? 'border-white/15 bg-white/10 text-sky-100 hover:bg-white/20'
    : 'border-sky-200/80 bg-white/80 text-slate-700 hover:border-sky-300 hover:bg-white'

  const pillContainer = isDark
    ? 'border-white/10 bg-white/5'
    : 'border-sky-200/70 bg-white/60'

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-700 ${pageBg}`}>
      {/* Ambient floating gradient orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className={`animate-float-slow absolute -left-24 -top-24 h-96 w-96 rounded-full blur-3xl ${
            weather === 'sunny'
              ? isDark ? 'bg-amber-500/20' : 'bg-yellow-300/45'
              : weather === 'tsunami'
                ? isDark ? 'bg-teal-500/25' : 'bg-cyan-400/40'
                : isDark ? 'bg-cyan-500/20' : 'bg-sky-400/35'
          }`}
        />
        <div
          className={`animate-float-delayed absolute -right-24 top-1/4 h-[28rem] w-[28rem] rounded-full blur-3xl ${
            isDark ? 'bg-violet-500/20' : 'bg-indigo-300/35'
          }`}
        />
        <div
          className={`animate-float-slow absolute bottom-0 left-1/3 h-80 w-80 rounded-full blur-3xl ${
            isDark ? 'bg-blue-500/15' : 'bg-cyan-300/30'
          }`}
        />
      </div>

      {/* Weather Visuals: Winter / Rain / Storm / Sunny / Tsunami */}
      <WeatherEffects />

      {/* Animated Bike Rider + Snow Spray + Rev Button */}
      <BikeRider />

      {/* Fixed Creative Glass Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-30 border-b backdrop-blur-xl transition-colors duration-300 ${navBg}`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-5">
          {/* Brand */}
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/35">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                <circle cx="12" cy="12" r="2.2" fill="currentColor" />
                <ellipse cx="12" cy="12" rx="10" ry="4.2" />
                <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
                <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
              </svg>
            </span>

            <div className="hidden min-w-0 sm:block">
              <p
                className={`truncate text-sm font-extrabold tracking-tight ${
                  isDark
                    ? 'bg-gradient-to-r from-white via-cyan-200 to-sky-300 bg-clip-text text-transparent'
                    : 'bg-gradient-to-r from-sky-700 via-blue-700 to-indigo-700 bg-clip-text text-transparent'
                }`}
              >
                React Learning
              </p>
              {activeDay && (
                <p className={`truncate text-[10px] font-medium ${isDark ? 'text-cyan-200/80' : 'text-sky-700/80'}`}>
                  {activeDay.label}
                </p>
              )}
            </div>
          </Link>

          {/* Center Season Switcher Pill Bar */}
          <nav
            aria-label="Weather seasons"
            className={`flex items-center gap-1 overflow-x-auto rounded-2xl border p-1 backdrop-blur-md ${pillContainer}`}
          >
            {SEASONS.map((s) => {
              const active = weather === s.id
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setWeather(active ? 'off' : s.id)}
                  title={`${s.label} mode`}
                  aria-pressed={active}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl border px-2 py-1.5 text-xs font-bold transition active:scale-95 lg:px-2.5 ${
                    active
                      ? `bg-gradient-to-r shadow-sm ${isDark ? s.activeDark : s.activeLight}`
                      : isDark
                        ? 'border-transparent text-slate-300 hover:bg-white/10 hover:text-white'
                        : 'border-transparent text-slate-600 hover:bg-white/80 hover:text-slate-900'
                  }`}
                >
                  <span className="text-sm leading-none">{s.icon}</span>
                  <span className="hidden xl:inline">{s.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Right Controls: Home, Weather Sound, Bike Sound, Theme */}
          <div className="flex shrink-0 items-center gap-1.5">
            <Link
              to="/"
              title="Home"
              className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-2.5 py-2 text-xs font-semibold text-white shadow-md shadow-sky-500/30 transition hover:brightness-110 active:scale-95 sm:px-3"
            >
              <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 10.5L12 3l9 7.5M5.25 9.75V20.25h13.5V9.75"
                />
              </svg>
              <span className="hidden md:inline">Home</span>
            </Link>

            <button
              type="button"
              onClick={toggleWeatherSound}
              aria-pressed={weatherSoundOn}
              title={weatherSoundOn ? 'Mute weather sound' : 'Play weather sound'}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-semibold transition active:scale-95 ${
                weatherSoundOn
                  ? isDark
                    ? 'border-emerald-400/60 bg-gradient-to-r from-emerald-500/30 to-teal-500/30 text-emerald-100 shadow-sm shadow-emerald-500/30'
                    : 'border-emerald-400 bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-900 shadow-sm shadow-emerald-200/70'
                  : subtleBtn
              }`}
            >
              <span className="text-sm leading-none">{weatherSoundOn ? '🔊' : '🔇'}</span>
              <span className="hidden lg:inline">{weatherSoundOn ? 'SFX On' : 'SFX'}</span>
            </button>

            <button
              type="button"
              onClick={toggleBikeSound}
              aria-pressed={bikeSoundOn}
              title={bikeSoundOn ? 'Mute bike sound' : 'Turn on bike sound'}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-semibold transition active:scale-95 ${
                bikeSoundOn
                  ? isDark
                    ? 'border-amber-400/60 bg-gradient-to-r from-amber-500/30 to-orange-500/30 text-amber-100 shadow-sm shadow-amber-500/30'
                    : 'border-amber-400 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-900 shadow-sm shadow-amber-200/70'
                  : subtleBtn
              }`}
            >
              <span className="text-sm leading-none">🏍️</span>
              <span className="hidden lg:inline">{bikeSoundOn ? 'Bike On' : 'Bike'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={isDark}
              title={isDark ? 'Switch to Light theme' : 'Switch to Dark theme'}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-semibold transition active:scale-95 ${subtleBtn}`}
            >
              {isDark ? (
                <svg className="h-4 w-4 shrink-0 text-amber-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
                  />
                </svg>
              ) : (
                <svg className="h-4 w-4 shrink-0 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-20 mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
