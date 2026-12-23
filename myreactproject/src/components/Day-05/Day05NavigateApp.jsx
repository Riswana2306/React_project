import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Navbar'
import Home from '../../pages/Day-05/Home'
import About from '../../pages/Day-05/About'
import Contact from '../../pages/Day-05/Contact'
import Student from '../../pages/Day-05/Student'

const Day05NavigateApp = () => {
  return (
    <MemoryRouter>
      <div className="overflow-hidden rounded-2xl border border-sky-200 bg-white/95 shadow-sm shadow-sky-100">
        <Navbar />
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/student" element={<Student />} />
          </Routes>
        </div>
      </div>
    </MemoryRouter>
  )
}

export default Day05NavigateApp
