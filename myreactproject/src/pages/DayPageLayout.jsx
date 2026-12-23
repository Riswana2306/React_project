import { Link } from 'react-router-dom'

const DayPageLayout = ({ day, children }) => {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
            {day.label}
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            {day.label} – AVAILABLE PROGRAMS
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {day.title}: {day.description}
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          ← Back to Home
        </Link>
      </div>

      {children}
    </div>
  )
}

export default DayPageLayout
