import { useParams, useNavigate } from 'react-router-dom'

const Student = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const studentId = Number(id)

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-sky-950">Student Details</h1>
      <h2 className="text-xl font-semibold text-sky-600">
        Student ID: {studentId}
      </h2>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => navigate(`/student/${studentId - 1}`)}
          disabled={studentId <= 101}
          className="cursor-pointer rounded-xl border border-sky-300 bg-white px-4 py-2 font-medium text-sky-800 transition hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Back
        </button>

        <button
          type="button"
          onClick={() => navigate(`/student/${studentId + 1}`)}
          disabled={studentId >= 103}
          className="cursor-pointer rounded-xl bg-sky-500 px-4 py-2 font-medium text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Student
