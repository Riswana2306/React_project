import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Navbar'
import Student from './Student'
import Welcome from './Welcome'
import Home from '../../pages/Day-02/Home'
import About from '../../pages/Day-02/About'
import Contact from '../../pages/Day-02/Contact'
import Footer from '../../pages/Day-02/Footer'

const Day02PortalApp = () => {
  return (
    <MemoryRouter>
      <div className="rounded-2xl border border-sky-200 bg-white/95 p-6 shadow-sm shadow-sky-100">
        <Navbar />

        <div className="min-h-[72px]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

        <Welcome />
        <Student />
        <Footer />
      </div>
    </MemoryRouter>
  )
}

export default Day02PortalApp
