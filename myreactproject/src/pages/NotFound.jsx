import { Link } from 'react-router-dom'
import { useTheme } from '../layout/ThemeContext'

const NotFound = () => {
  const { isDark } = useTheme()

  return (
    <div
      className={`mx-auto flex max-w-lg flex-col items-center justify-center rounded-3xl border p-10 text-center backdrop-blur-xl ${
        isDark
          ? 'border-white/15 bg-white/[0.08] shadow-2xl shadow-slate-950/50'
          : 'border-white/80 bg-white/80 shadow-xl shadow-sky-200/50'
      }`}
    >
      <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 bg-clip-text text-6xl font-black text-transparent">
        404
      </span>
      <h2 className={`mt-3 text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
        Page Not Found
      </h2>
      <p className={`mt-2 text-sm ${isDark ? 'text-sky-200/80' : 'text-slate-600'}`}>
        The route you visited does not exist in React Learning.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-500/30 transition hover:brightness-110"
      >
        Go Back Home
      </Link>
    </div>
  )
}

export default NotFound
