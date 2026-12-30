import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Navbar'
import Student from './Student'
import Welcome from './Welcome'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Footer from './pages/Footer'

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
