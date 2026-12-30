import { useState } from 'react'
import heroImg from '../../../assets/hero.png'
import reactLogo from '../../../assets/react.svg'
import viteLogo from '../../../assets/vite.svg'

function FirstApp() {
  const [count, setCount] = useState(0)

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-500 shadow-sm">
      <section className="flex flex-col items-center justify-center gap-5 px-5 pb-4 pt-9 text-center">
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
          <h1 className="text-3xl font-bold text-slate-900">Get started</h1>
          <p className="mt-1 text-sm text-slate-500">
            Edit <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-800">src/App.jsx</code> and save to test{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-800">HMR</code>
          </p>
        </div>

        <button
          type="button"
          className="mb-6 cursor-pointer rounded-md border-2 border-transparent bg-purple-100 px-3.5 py-1.5 text-base font-medium text-purple-700 transition hover:border-purple-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
          onClick={() => setCount((c) => c + 1)}
        >
          Count is {count}
        </button>
      </section>

      <section className="flex flex-col border-t border-slate-200 text-center md:flex-row md:text-left">
        <div className="flex-1 border-b border-slate-200 p-7 md:border-b-0 md:border-r">
          <svg className="mx-auto mb-3 h-[22px] w-[22px] text-purple-600 md:mx-0" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2 className="mb-1 text-xl font-semibold text-slate-900">Documentation</h2>
          <p className="text-sm text-slate-500">Your questions, answered</p>
          <ul className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
            <li>
              <a
                href="https://vite.dev/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-md bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-900 transition hover:shadow-md"
              >
                <img className="h-[18px]" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a
                href="https://react.dev/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-md bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-900 transition hover:shadow-md"
              >
                <img className="h-[18px] w-[18px]" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>

        <div className="flex-1 p-7">
          <svg className="mx-auto mb-3 h-[22px] w-[22px] text-purple-600 md:mx-0" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2 className="mb-1 text-xl font-semibold text-slate-900">Connect with us</h2>
          <p className="text-sm text-slate-500">Join the Vite community</p>
          <ul className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
            <li>
              <a
                href="https://github.com/vitejs/vite"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-md bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-900 transition hover:shadow-md"
              >
                <svg className="h-[18px] w-[18px]" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://chat.vite.dev/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-md bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-900 transition hover:shadow-md"
              >
                <svg className="h-[18px] w-[18px]" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a
                href="https://x.com/vite_js"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-md bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-900 transition hover:shadow-md"
              >
                <svg className="h-[18px] w-[18px]" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a
                href="https://bsky.app/profile/vite.dev"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-md bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-900 transition hover:shadow-md"
              >
                <svg className="h-[18px] w-[18px]" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}

export default FirstApp
