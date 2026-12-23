import { MemoryRouter, Routes, Route } from 'react-router-dom'
import Home from '../../pages/Day-06/Home'
import About from '../../pages/Day-06/About'
import Contact from '../../pages/Day-06/Contact'

const RenderingApp = () => {
  return (
    <MemoryRouter>
      <div className="rounded-2xl border border-sky-200 bg-white/95 p-6 shadow-sm shadow-sky-100">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </MemoryRouter>
  )
}

export default RenderingApp
