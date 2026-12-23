import { Link } from 'react-router-dom'

const DayProgramCards = ({ programs }) => {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {programs.map((program) => (
        <Link
          key={program.id}
          to={program.path}
          className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg"
        >
          <div>
            <span className="inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
              {program.code}
            </span>
            <h3 className="mt-3 text-lg font-bold text-slate-800 group-hover:text-blue-700">
              {program.name}
            </h3>
            <p className="mt-2 text-sm text-slate-500">{program.description}</p>
            <p className="mt-3 truncate rounded bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-600">
              {program.source}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-end text-sm font-semibold text-blue-600 transition group-hover:translate-x-1">
            View Program →
          </div>
        </Link>
      ))}
    </div>
  )
}

export default DayProgramCards
