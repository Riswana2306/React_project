import { Link } from 'react-router-dom'

const ProgramWrapper = ({ day, program, children }) => {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            {day.label} • {program.code}
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
            {program.name}
          </h2>
          <p className="mt-1 font-mono text-xs text-slate-500">
            Source: {program.source}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to={day.path}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            ← Back to {day.navLabel}
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Home
          </Link>
        </div>
      </div>

      <div>{children}</div>
    </div>
  )
}

export default ProgramWrapper
