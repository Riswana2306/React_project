import { useEffect, useState } from 'react'

const STORAGE_KEY = 'day14_users'

export default function Day14() {
  const [form, setForm] = useState({ name: '', email: '', age: '' })
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore storage errors
    }
  }, [items])

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name && !form.email && !form.age) return
    setItems((prev) => [...prev, { id: Date.now(), ...form }])
    setForm({ name: '', email: '', age: '' })
  }

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleClearAll = () => {
    setItems([])
  }

  return (
    <div className="space-y-6 rounded-2xl border border-sky-200 bg-white/95 p-6 shadow-sm shadow-sky-100">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-slate-800">LocalStorage Demo</h3>
        {items.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100"
          >
            Clear All
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 md:grid-cols-4">
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={form.name}
          onChange={handleChange}
          className="rounded-lg border border-slate-300 px-4 py-2 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={form.email}
          onChange={handleChange}
          className="rounded-lg border border-slate-300 px-4 py-2 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <input
          type="number"
          name="age"
          placeholder="Enter age"
          value={form.age}
          onChange={handleChange}
          className="rounded-lg border border-slate-300 px-4 py-2 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <button
          type="submit"
          className="cursor-pointer rounded-xl bg-sky-500 px-5 py-2 font-medium text-white transition hover:bg-sky-600"
        >
          Save
        </button>
      </form>

      {items.length === 0 ? (
        <p className="text-sm text-slate-500">
          No saved items yet. Add data above — it stays saved in <code>localStorage</code> even after page refresh!
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700"
            >
              <div>
                <p className="font-semibold text-slate-900">{item.name}</p>
                <p>{item.email}</p>
                <p>Age: {item.age}</p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="cursor-pointer rounded-md px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
