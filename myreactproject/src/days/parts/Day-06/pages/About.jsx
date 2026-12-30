import { useNavigate } from 'react-router-dom'

const About = () => {
  const navigate = useNavigate()

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-sky-950">About Page</h1>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => navigate('/contact')}
          className="cursor-pointer rounded-xl bg-sky-500 px-4 py-2 font-medium text-white transition hover:bg-sky-600"
        >
          Next
        </button>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="cursor-pointer rounded-xl border border-sky-300 bg-white px-4 py-2 font-medium text-sky-800 transition hover:bg-sky-50"
        >
          Back
        </button>
      </div>
    </div>
  )
}

export default About
