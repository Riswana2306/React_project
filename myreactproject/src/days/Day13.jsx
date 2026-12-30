import { useState } from "react"

const Reactformhandling = () => {
  const [text, setText] = useState({ username: "", useremail: "", userage: "" })
  const [arr, setArr] = useState([])

  const handletext = (e) => {
    const copy = { ...text, [e.target.name]: e.target.value }
    setText(copy)
  }

  const handlesubmit = (e) => {
    e.preventDefault()
    if (!text.username && !text.useremail && !text.userage) return

    const one = {
      id: Date.now(),
      username: text.username,
      useremail: text.useremail,
      userage: text.userage,
    }
    setArr([...arr, one])
    setText({ username: "", useremail: "", userage: "" })
  }

  return (
    <div className="space-y-6 rounded-2xl border border-sky-200 bg-white/95 p-6 shadow-sm shadow-sky-100">
      <form onSubmit={handlesubmit} className="grid grid-cols-1 gap-3 md:grid-cols-4">
        <input
          type="text"
          placeholder="Enter a Name"
          name="username"
          onChange={handletext}
          value={text.username}
          className="rounded-lg border border-slate-300 px-4 py-2 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <input
          type="email"
          placeholder="Enter a email"
          name="useremail"
          onChange={handletext}
          value={text.useremail}
          className="rounded-lg border border-slate-300 px-4 py-2 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <input
          type="number"
          placeholder="Enter a age"
          name="userage"
          onChange={handletext}
          value={text.userage}
          className="rounded-lg border border-slate-300 px-4 py-2 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <button
          type="submit"
          className="cursor-pointer rounded-xl bg-sky-500 px-5 py-2 font-medium text-white transition hover:bg-sky-600"
        >
          Submit
        </button>
      </form>

      {arr.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {arr.map((item) => (
            <div
              key={item.id}
              className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700"
            >
              <p className="font-semibold text-slate-900">{item.username}</p>
              <p>{item.useremail}</p>
              <p>Age: {item.userage}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Reactformhandling
