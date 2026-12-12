import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Loader from './components/Loader.jsx'
import PageTransition from './components/PageTransition.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Photos from './pages/Photos.jsx'
import Videos from './pages/Videos.jsx'
import Collaborations from './pages/Collaborations.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const location = useLocation()
  const [loading, setLoading] = useState(true)
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  const page = (el) => <PageTransition>{el}</PageTransition>
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader onDone={() => setLoading(false)} />}</AnimatePresence>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={page(<Home />)} />
            <Route path="/about" element={page(<About />)} />
            <Route path="/photos" element={page(<Photos />)} />
            <Route path="/videos" element={page(<Videos />)} />
            <Route path="/collaborations" element={page(<Collaborations />)} />
            <Route path="/contact" element={page(<Contact />)} />
            <Route path="*" element={page(<NotFound />)} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </MotionConfig>
  )
}
