import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Services from './components/Services'
import TrackingPage from './pages/TrackingPage'
import AirService from './pages/AirService'
import OceanService from './pages/OceanService'
import LandService from './pages/LandService'
import News from './pages/News'

export default function App(){
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/air" element={<AirService />} />
            <Route path="/services/ocean" element={<OceanService />} />
            <Route path="/services/land" element={<LandService />} />
            <Route path="/tracking" element={<TrackingPage />} />
            <Route path="/news" element={<News />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}
