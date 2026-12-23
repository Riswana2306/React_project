import { useState } from 'react'

// Migrated from Day11/grid/src/App.jsx
// Fixed runtime issues in the original draft:
// - e.preventdefault() -> e.preventDefault() on form submit
// - [...setone] -> [...arr, one] on submit
// - separated onChange handler and field names (Username, Useremail, Userage)
const GridApp = () => {
  const [one, setOne] = useState({ Username: '', Useremail: '', Userage: '' })
  const [arr, setArr] = useState([])

  const handleChange = (e) => {
    setOne((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const click = (e) => {
    e.preventDefault()
    if (!one.Username && !one.Useremail && !one.Userage) return
    const two = [...arr, one]
    setArr(two)
    setOne({ Username: '', Useremail: '', Userage: '' })
  }

  return (
    <div className="space-y-6 rounded-2xl border border-sky-200 bg-white/95 p-6 shadow-sm shadow-sky-100">
      <form onSubmit={click} className="grid grid-cols-1 gap-3 md:grid-cols-4">
        <input
          type="text"
          name="Username"
          placeholder="Enter your name"
          onChange={handleChange}
          value={one.Username}
          className="rounded-lg border border-slate-300 px-4 py-2 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <input
          type="email"
          name="Useremail"
          placeholder="Enter your email"
          onChange={handleChange}
          value={one.Useremail}
          className="rounded-lg border border-slate-300 px-4 py-2 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <input
          type="number"
          name="Userage"
          placeholder="Enter your age"
          onChange={handleChange}
          value={one.Userage}
          className="rounded-lg border border-slate-300 px-4 py-2 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <button
          type="submit"
          className="cursor-pointer rounded-xl bg-sky-500 px-5 py-2 font-medium text-white transition hover:bg-sky-600"
        >
          Add Row
        </button>
      </form>

      {arr.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {arr.map((item, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700"
            >
              <p className="font-semibold text-slate-900">{item.Username}</p>
              <p>{item.Useremail}</p>
              <p>Age: {item.Userage}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default GridApp
