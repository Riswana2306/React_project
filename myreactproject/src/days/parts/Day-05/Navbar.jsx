import { NavLink } from 'react-router-dom'

const Navbar = () => {
  const getClass = ({ isActive }) =>
    isActive ? 'text-yellow-300 font-bold' : 'hover:text-yellow-200 transition'

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 bg-sky-600 p-5 text-white">
      <h1 className="text-2xl font-bold">Student Management</h1>

      <div className="flex flex-wrap gap-6">
        <NavLink to="/" end className={getClass}>
          Home
        </NavLink>
        <NavLink to="/student" className={getClass}>
          Students
        </NavLink>
        <NavLink to="/about" className={getClass}>
          About
        </NavLink>
        <NavLink to="/contact" className={getClass}>
          Contact
        </NavLink>
      </div>
    </div>
  )
}

export default Navbar
