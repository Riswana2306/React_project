import HomeLinks from '../links/HomeLinks'
import { useTheme } from '../context/useTheme'
import { learningDays } from '../data/learningData'

const Home = () => {
  const { isDark } = useTheme()

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Clean Glossy Title Card (NO subtitle) */}
      <div
        className={`relative overflow-hidden rounded-3xl border px-6 py-8 text-center backdrop-blur-xl transition-colors duration-300 sm:py-10 ${
          isDark
            ? 'border-white/15 bg-white/[0.07] shadow-2xl shadow-slate-950/50'
            : 'border-white/80 bg-white/70 shadow-xl shadow-sky-200/50'
        }`}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500"
          aria-hidden="true"
        />
        <h1
          className={`text-3xl font-black tracking-tight sm:text-5xl ${
            isDark
              ? 'bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text text-transparent'
              : 'bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-700 bg-clip-text text-transparent'
          }`}
        >
          React Learning
        </h1>
      </div>

      {/* Responsive Gradient Shining Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {learningDays.map((day, index) => (
          <HomeLinks key={day.id} day={day} index={index} />
        ))}
      </div>
    </div>
  )
}

export default Home
