import { NavLink } from 'react-router-dom'

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? 'rounded-lg bg-sky-500 px-3 py-1.5 text-sm font-semibold text-white'
      : 'rounded-lg px-3 py-1.5 text-sm font-medium text-sky-900 hover:bg-sky-100'

  return (
    <nav className="flex flex-wrap items-center gap-2 border-b border-sky-200 pb-4">
      <NavLink to="/" end className={linkClass}>
        Home
      </NavLink>
      <NavLink to="/about" className={linkClass}>
        About
      </NavLink>
      <NavLink to="/contact" className={linkClass}>
        Contact
      </NavLink>
    </nav>
  )
}

export default Navbar
