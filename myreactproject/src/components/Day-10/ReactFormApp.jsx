import { useState } from 'react'

const ReactFormApp = () => {
  const [mydata, SetMydata] = useState({ Username: '', Userage: '', userEmail: '' })

  const handlechange = (e) => {
    SetMydata({ ...mydata, [e.target.name]: e.target.value })
  }

  const handlesubmit = (e) => {
    e.preventDefault()
  }

  return (
    <div className="grid grid-cols-1 gap-6 rounded-2xl border border-sky-200 bg-white/95 p-6 shadow-sm shadow-sky-100 lg:grid-cols-2">
      <form onSubmit={handlesubmit} className="space-y-3">
        <input
          type="text"
          name="Username"
          onChange={handlechange}
          placeholder="Enter Your Name"
          className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <input
          type="number"
          name="Userage"
          onChange={handlechange}
          placeholder="Enter Your Age"
          className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <input
          type="email"
          name="userEmail"
          onChange={handlechange}
          placeholder="Enter Your Email"
          className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <input
          type="email"
          name="userEmail"
          onChange={handlechange}
          placeholder="Enter Your Dep"
          className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <button
          type="submit"
          className="cursor-pointer rounded-xl bg-sky-500 px-5 py-2 font-medium text-white transition hover:bg-sky-600"
        >
          Submit
        </button>
      </form>

      <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-5">
        <h2 className="text-lg font-bold text-slate-800">
          {mydata.Username || 'Name preview'}
        </h2>
        <h2 className="text-base font-medium text-slate-700">
          {mydata.Userage || 'Age preview'}
        </h2>
        <h3 className="text-sm text-slate-600">
          {mydata.userEmail || 'Email preview'}
        </h3>
        <button
          type="button"
          className="mt-2 cursor-pointer rounded-md border border-slate-300 bg-white px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Edit
        </button>
      </div>
    </div>
  )
}

export default ReactFormApp
