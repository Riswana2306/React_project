import { MemoryRouter, Routes, Route, Navigate } from 'react-router-dom'
import Student from './Student'

const StudentParamsApp = () => {
  return (
    <MemoryRouter initialEntries={['/student/101']}>
      <div className="rounded-2xl border border-sky-200 bg-white/95 p-6 shadow-sm shadow-sky-100">
        <Routes>
          <Route path="/" element={<Navigate to="/student/101" replace />} />
          <Route path="/student/:id" element={<Student />} />
        </Routes>
      </div>
    </MemoryRouter>
  )
}

export default StudentParamsApp
