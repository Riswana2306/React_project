import logo from '../../../assets/Day-01/cra-logo.svg'

// Converted from Day1/project/src/App.js -> CraStarterApp.jsx (styled with Tailwind CSS)
function CraStarterApp() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 text-center shadow-sm">
      <header className="flex min-h-[420px] flex-col items-center justify-center gap-3 bg-[#282c34] p-8 text-lg text-white">
        <img
          src={logo}
          className="pointer-events-none h-44 animate-[spin_20s_linear_infinite] motion-reduce:animate-none"
          alt="logo"
        />
        <p>
          Edit <code className="rounded bg-slate-700 px-1.5 py-0.5 font-mono">src/App.js</code> and save to reload.
        </p>
        <a
          className="text-sky-300 underline transition hover:text-sky-200"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  )
}

export default CraStarterApp
