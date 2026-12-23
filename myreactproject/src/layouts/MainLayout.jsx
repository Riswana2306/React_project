import { Outlet, useLocation, Link } from 'react-router-dom'
import Snowfall from '../components/Snowfall'
import { useTheme } from '../context/useTheme'
import { learningDays } from '../data/learningData'

function getActiveDay(pathname) {
  return learningDays.find(
    (d) => pathname === d.path || pathname.startsWith(`${d.path}/`)
  )
}

const MainLayout = () => {
  const { isDark, toggleTheme, snowOn, toggleSnow } = useTheme()
  const location = useLocation()
  const activeDay = getActiveDay(location.pathname)

  const pageBg = isDark
    ? 'bg-gradient-to-br from-slate-950 via-indigo-950 to-sky-950 text-slate-100'
    : 'bg-gradient-to-br from-sky-100 via-indigo-50 to-cyan-100 text-slate-900'

  const navBg = isDark
    ? 'border-white/10 bg-slate-950/65 shadow-lg shadow-indigo-950/40'
    : 'border-white/70 bg-white/65 shadow-lg shadow-sky-200/40'

  const subtleBtn = isDark
    ? 'border-white/15 bg-white/10 text-sky-100 hover:bg-white/20'
    : 'border-sky-200/80 bg-white/80 text-slate-700 hover:border-sky-300 hover:bg-white'

  const activeSnowBtn = isDark
    ? 'border-cyan-400/50 bg-gradient-to-r from-cyan-500/30 to-sky-500/30 text-cyan-100 shadow-sm shadow-cyan-500/30 hover:from-cyan-500/40 hover:to-sky-500/40'
    : 'border-sky-300 bg-gradient-to-r from-sky-100 to-cyan-100 text-sky-800 shadow-sm shadow-sky-200/60 hover:from-sky-200 hover:to-cyan-200'

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-500 ${pageBg}`}>
      {/* Ambient floating gradient orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className={`animate-float-slow absolute -left-24 -top-24 h-96 w-96 rounded-full blur-3xl ${
            isDark ? 'bg-cyan-500/20' : 'bg-sky-400/35'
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

      {/* Toggleable Snowfall */}
      <Snowfall />

      {/* Fixed Top Navbar (NO sidebar, NO menu icon) */}
      <header
        className={`fixed inset-x-0 top-0 z-30 border-b backdrop-blur-xl transition-colors duration-300 ${navBg}`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
          {/* Brand */}
          <Link to="/" className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/35">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
              >
                <circle cx="12" cy="12" r="2.2" fill="currentColor" />
                <ellipse cx="12" cy="12" rx="10" ry="4.2" />
                <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
                <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
              </svg>
            </span>

            <div className="min-w-0">
              <p
                className={`truncate text-sm font-extrabold tracking-tight sm:text-base ${
                  isDark
                    ? 'bg-gradient-to-r from-white via-cyan-200 to-sky-300 bg-clip-text text-transparent'
                    : 'bg-gradient-to-r from-sky-700 via-blue-700 to-indigo-700 bg-clip-text text-transparent'
                }`}
              >
                React Learning
              </p>
              {activeDay && (
                <p className={`truncate text-[11px] font-medium ${isDark ? 'text-cyan-200/80' : 'text-sky-700/80'}`}>
                  {activeDay.navLabel}
                </p>
              )}
            </div>
          </Link>

          {/* 3 Navbar Buttons: Home, Snow On/Off, Dark/Light */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            {/* 1. Home Button */}
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-3 py-2 text-xs font-semibold text-white shadow-md shadow-sky-500/30 transition hover:brightness-110 active:scale-95 sm:px-4 sm:text-sm"
            >
              <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 10.5L12 3l9 7.5M5.25 9.75V20.25h13.5V9.75"
                />
              </svg>
              <span>Home</span>
            </Link>

            {/* 2. Snow On / Off Button */}
            <button
              type="button"
              onClick={toggleSnow}
              aria-pressed={snowOn}
              title={snowOn ? 'Turn off snowfall' : 'Turn on snowfall'}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition active:scale-95 sm:px-3.5 sm:text-sm ${
                snowOn ? activeSnowBtn : subtleBtn
              }`}
            >
              <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.9} stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 2v20M4.93 7l14.14 10M19.07 7L4.93 17M12 2l-2 2.5M12 2l2 2.5M12 22l-2-2.5M12 22l2-2.5"
                />
              </svg>
              <span className="hidden sm:inline">{snowOn ? 'Snow On' : 'Snow Off'}</span>
            </button>

            {/* 3. Dark / Light Theme Button */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={isDark}
              title={isDark ? 'Switch to Light theme' : 'Switch to Dark theme'}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition active:scale-95 sm:px-3.5 sm:text-sm ${subtleBtn}`}
            >
              {isDark ? (
                <>
                  <svg className="h-4 w-4 shrink-0 text-amber-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
                    />
                  </svg>
                  <span className="hidden sm:inline">White</span>
                </>
              ) : (
                <>
                  <svg className="h-4 w-4 shrink-0 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
                    />
                  </svg>
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content (padded for fixed navbar) */}
      <main className="relative z-20 mx-auto max-w-7xl px-4 pb-12 pt-24 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
