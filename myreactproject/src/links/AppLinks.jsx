import { NavLink } from 'react-router-dom'
import { learningDays } from '../data/learningData'

const linkBase =
  'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-200'

const getNavClass = ({ isActive }) =>
  isActive
    ? `${linkBase} bg-sky-500 text-white shadow-md shadow-sky-200`
    : `${linkBase} text-sky-900 hover:bg-sky-200/70 hover:text-sky-950`

const AppLinks = ({ onNavigate }) => {
  return (
    <nav className="flex flex-col gap-1.5" aria-label="Main navigation">
      <NavLink to="/" end onClick={onNavigate} className={getNavClass}>
        <svg
          className="h-4 w-4 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 10.5L12 3l9 7.5M5.25 9.75V20.25h13.5V9.75"
          />
        </svg>
        Home
      </NavLink>

      <div className="my-2 border-t border-sky-200/80" />

      {learningDays.map((day) => (
        <NavLink
          key={day.id}
          to={day.path}
          onClick={onNavigate}
          className={getNavClass}
        >
          <svg
            className="h-4 w-4 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h10.5"
            />
          </svg>
          {day.navLabel}
        </NavLink>
      ))}
    </nav>
  )
}

export default AppLinks
