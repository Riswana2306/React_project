import { Link, useNavigate } from 'react-router-dom'
import { useTheme } from '../context/useTheme'

const DirectOutputPage = ({ title, children }) => {
  const navigate = useNavigate()
  const { isDark } = useTheme()

  const barClass = isDark
    ? 'border-white/15 bg-white/[0.08] shadow-xl shadow-slate-950/40'
    : 'border-white/80 bg-white/75 shadow-lg shadow-sky-200/45'

  const backBtnClass = isDark
    ? 'border-white/20 bg-white/10 text-sky-100 hover:bg-white/20'
    : 'border-sky-200 bg-white/90 text-slate-800 hover:border-sky-400 hover:bg-sky-50'

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div
        className={`relative flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-2xl border px-5 py-4 backdrop-blur-xl ${barClass}`}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500"
          aria-hidden="true"
        />

        <h2
          className={`text-xl font-extrabold tracking-tight sm:text-2xl ${
            isDark
              ? 'bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent'
              : 'bg-gradient-to-r from-sky-700 to-indigo-700 bg-clip-text text-transparent'
          }`}
        >
          {title}
        </h2>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-semibold transition active:scale-95 ${backBtnClass}`}
          >
            ← Back
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-sky-500/30 transition hover:brightness-110 active:scale-95"
          >
            Home
          </Link>
        </div>
      </div>

      <div className="space-y-6 text-slate-900">{children}</div>
    </div>
  )
}

export default DirectOutputPage
