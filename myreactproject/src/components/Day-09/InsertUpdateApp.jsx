import { useState } from 'react'

const InsertUpdateApp = () => {
  const [data, setData] = useState('')
  const [input, setInput] = useState([])
  const [edit, setEdit] = useState(null)

  const handle = (e) => {
    setData(e.target.value)
  }

  const click = () => {
    const apple = [...input, data]
    setInput(apple)
    setData('')
  }

  const updating = () => {
    setInput((p) => [...p].map((e, i) => (i === edit ? data : e)))
    setData('')
    setEdit(null)
  }

  const editing = (user, item) => {
    setData(user)
    setEdit(item)
  }

  const deleteing = (t) => {
    const one = input.filter((e, i) => i !== t)
    setInput(one)
  }

  return (
    <div className="rounded-2xl border border-sky-200 bg-white/95 p-6 shadow-sm shadow-sky-100">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          name="username"
          placeholder="Enter FruitName"
          onChange={handle}
          value={data}
          className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />

        {edit == null ? (
          <button
            type="button"
            onClick={click}
            className="cursor-pointer rounded-xl bg-sky-500 px-5 py-2 font-medium text-white transition hover:bg-sky-600"
          >
            Submit
          </button>
        ) : (
          <button
            type="button"
            onClick={updating}
            className="cursor-pointer rounded-lg bg-emerald-600 px-5 py-2 font-medium text-white transition hover:bg-emerald-700"
          >
            Update
          </button>
        )}
      </div>

      <div className="mt-5 space-y-2">
        {input.length === 0 ? (
          <p className="text-sm text-slate-500">No items added yet.</p>
        ) : (
          input.map((e, i) => (
            <div
              key={i}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3"
            >
              <p className="font-medium text-slate-800">{e}</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => editing(e, i)}
                  className="cursor-pointer rounded-md bg-amber-500 px-3 py-1 text-sm font-medium text-white transition hover:bg-amber-600"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => deleteing(i)}
                  className="cursor-pointer rounded-md bg-red-600 px-3 py-1 text-sm font-medium text-white transition hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default InsertUpdateApp
