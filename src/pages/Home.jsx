import { Link } from 'react-router-dom'
import Orbit from '../components/Orbit.jsx'
import Reveal from '../components/Reveal.jsx'
import ProfileLibrary from '../components/ProfileLibrary.jsx'

const pillars = [
  { title: 'Leadership', desc: 'Hands-on roles running clubs, projects, and district events — real responsibility, starting young.' },
  { title: 'Service', desc: 'Community and international service projects that put purpose behind the meetings.' },
  { title: 'Fellowship', desc: 'A district-wide network of clubs and friends who show up for each other.' },
  { title: 'Global Understanding', desc: 'Connections with Interact and Rotary clubs around the world.' },
]

const orbitNodes = [
  { label: 'Clubs', angle: -90, ring: 1 },
  { label: 'Service', angle: -18, ring: 1 },
  { label: 'Events', angle: 54, ring: 1 },
  { label: 'Team', angle: 126, ring: 1 },
  { label: 'Growth', angle: 198, ring: 1 },
]

export default function Home() {
  return (
    <>
      {/* Rename your group photo to exactly "hero-team.jpg" in /public/images/ —
          or tell me the real filename and I'll update this line instead */}
      <section
        className="hero hero-photo hero-full"
        style={{ backgroundImage: `url('${import.meta.env.BASE_URL}images/home-option-2.jpg')` }}
      >
        <div className="container hero-photo-inner">
          <h1 className="hero-title">
            <span className="hero-title-line hero-title-sub">Welcome to</span>
            <span className="hero-title-line hero-title-main">Interact District 3191</span>
          </h1>
        </div>
        <svg className="scroll-hint" width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </section>

      <Reveal>
        <section className="section purpose-block">
          <div className="container" style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto' }}>
            <span className="eyebrow eyebrow-light">Our Purpose</span>
            <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.88)' }}>
              Interact Clubs bring together young people aged 12–18 to develop leadership skills while discovering
              the power of Service Above Self. The District Board is committed to making every Interactor a better
              leader through hands-on leadership events — because we're here to create a positive impact in the
              community.
            </p>
            <div className="hero-actions" style={{ justifyContent: 'center' }}>
              <Link className="btn btn-primary" to="/about">What is Interact?</Link>
              <Link className="btn btn-outline-light" to="/publications">Explore Publications</Link>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Your #CreateLastingImpact graphic — drop the file into /public/images/
          and update the filename below */}
      <Reveal>
        <section className="hashtag-banner">
          <div className="container">
            <img src="./images/create-lasting-impact.png" alt="#CreateLastingImpact" className="hashtag-banner-img" />
          </div>
        </section>
      </Reveal>

      <section className="section-tight home-impact">
        <div className="container">
          <div className="stat-grid">
            <div className="stat"><div className="stat-num">30+</div><div className="stat-label">Clubs</div></div>
            <div className="stat"><div className="stat-num">1000+</div><div className="stat-label">Members</div></div>
            <div className="stat"><div className="stat-num">50+</div><div className="stat-label">Projects / yr</div></div>
            <div className="stat"><div className="stat-num">12–18</div><div className="stat-label">Age Group</div></div>
          </div>
        </div>
      </section>

      <section className="section home-connected">
        <div className="container grid-2">
          <div>
            <span className="eyebrow">One District, Many Clubs</span>
            <h2>Every club, connected.</h2>
            <p>
              District 3191 links every chartered club to shared events, resources, and a network of fellow
              Interactors across the region — so no club is running its projects alone.
            </p>
          </div>
          <Orbit centerLabel="D3191" nodes={orbitNodes} />
        </div>
      </section>

      <section className="section home-pillars">
        <div className="container">
          <span className="eyebrow">Why Interact</span>
          <h2 style={{ maxWidth: 560 }}>Four things every club is built on.</h2>
          <div className="grid-4" style={{ marginTop: 'var(--space-4)' }}>
            {pillars.map((p) => (
              <div className="card" key={p.title}>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-join">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'white' }}>Want to start or join a club?</h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 480, margin: '0 auto var(--space-3)' }}>
            Reach out to the district committee — we'll connect you with your nearest club or help you charter a new one.
          </p>
          <Link className="btn btn-primary" to="/resources">Get Started</Link>
        </div>
      </section>
      <section className="home-profiles" aria-labelledby="district-profiles-title">
        <div className="container">
          <h2 id="district-profiles-title" className="profile-section-title">District Leadership Profiles</h2>
          <ProfileLibrary />
        </div>
      </section>
    </>
  )
}


