import { useState } from 'react'
import heroImg from '../../assets/hero.png'
import reactLogo from '../../assets/react.svg'
import viteLogo from '../../assets/vite.svg'

function HooksStarterApp() {
  const [count, setCount] = useState(0)

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-500 shadow-sm">
      <section className="flex flex-col items-center justify-center gap-5 px-5 py-10 text-center">
        <div className="relative">
          <img
            src={heroImg}
            className="relative z-0 mx-auto w-[170px]"
            width="170"
            height="179"
            alt=""
          />
          <img
            src={reactLogo}
            className="pointer-events-none absolute inset-x-0 top-[34px] z-10 mx-auto h-7 [transform:perspective(2000px)_rotateZ(300deg)_rotateX(44deg)_rotateY(39deg)_scale(1.4)]"
            alt="React logo"
          />
          <img
            src={viteLogo}
            className="pointer-events-none absolute inset-x-0 top-[107px] z-0 mx-auto h-[26px] w-auto [transform:perspective(2000px)_rotateZ(300deg)_rotateX(40deg)_rotateY(39deg)_scale(0.8)]"
            alt="Vite logo"
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-slate-900">Hooks Practice Starter</h1>
          <p className="mt-1 text-sm text-slate-500">
            Original <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-800">Day7/hooks/src/App.jsx</code> uses{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-800">useState</code> counter.
          </p>
        </div>

        <button
          type="button"
          className="cursor-pointer rounded-md border-2 border-transparent bg-purple-100 px-3.5 py-1.5 text-base font-medium text-purple-700 transition hover:border-purple-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
          onClick={() => setCount((c) => c + 1)}
        >
          Count is {count}
        </button>
      </section>
    </div>
  )
}

export default HooksStarterApp
