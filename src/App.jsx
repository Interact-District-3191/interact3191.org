import { useEffect, useLayoutEffect, useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import AskUs from './components/AskUs.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Team from './pages/Team.jsx'
import Publications from './pages/Publications.jsx'
import BrandCenter from './pages/BrandCenter.jsx'
import Resources from './pages/Resources.jsx'

export default function App() {
  const location = useLocation()
  const [contactOpen, setContactOpen] = useState(false)
  const [askUsVisible, setAskUsVisible] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [location.pathname])

  useLayoutEffect(() => {
    const hero = location.pathname === '/' ? document.querySelector('.hero-full') : null
    const footer = document.querySelector('footer.footer')
    let frame = 0
    const update = () => {
      frame = 0
      const pastWallpaper = !hero || hero.getBoundingClientRect().bottom <= 0
      const footerBox = footer?.getBoundingClientRect()
      const footerVisible = footerBox && footerBox.top < window.innerHeight && footerBox.bottom > 0
      setAskUsVisible(pastWallpaper && !footerVisible)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const observer = new ResizeObserver(schedule)
    if (hero) observer.observe(hero)
    if (footer) observer.observe(footer)
    observer.observe(document.querySelector('main'))
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [location.pathname])

  useEffect(() => {
    if (location.hash === '#ask-us') setContactOpen(true)
  }, [location.pathname, location.hash, location.key])

  return (
    <>
      <div
        className={`site-shell ${location.pathname !== '/' ? 'site-interior' : ''}`}
      >
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/events" element={<Navigate to="/publications" replace />} />
          <Route path="/brand-center" element={<BrandCenter />} />
          <Route path="/resources" element={<Resources />} />
        </Routes>
      </main>
      <Footer />
      </div>
      {askUsVisible && <button className="ask-us-trigger" onClick={() => setContactOpen(true)} aria-label="Ask us" aria-haspopup="dialog" aria-expanded={contactOpen}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M21 11a8 8 0 0 1-8 8H7l-4 3V11a9 9 0 1 1 18 0Z" /><path d="M8 9h8M8 13h5" /></svg><span>Ask us</span></button>}
      <AskUs open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  )
}




