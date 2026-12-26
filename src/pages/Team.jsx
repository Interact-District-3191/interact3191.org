import { useLayoutEffect, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import '../styles/team.css'
import '../styles/portraits.css'

const leaders = [
  { name: 'PP. Rtn. Karthik V Kittu', role: 'District Youth Service Director', club: 'Rotary Club of Bangalore Southwest', photo: 'images/team/karthik-kittu.png', photoClass: 'member-photo-karthik' },
  { name: 'Rtn. Vinay Patil', role: 'District Interact Committee Chair', club: 'Rotary Club of Bangalore Southwest', photo: 'images/team/vinay-patil.png', photoClass: 'member-photo-vinay' },
  { name: 'Itr. Swetlana Goswami', role: 'District Interact Representative', club: 'Interact Club of Sophia High School', photo: 'images/team/swetlana-goswami-1.png', photoClass: 'member-photo-swetlana' },
]

const council = [
  { name: 'PP. Itr. Harshavardhan Reddy', role: 'Immediate Past District Interact Representative', club: 'Interact Club of Shantiniketan Trust School', photo: 'images/team/harshavardhan.png', photoClass: 'member-photo-harshavardhan' },
  { name: 'Itr. Bhavik Chugh', role: 'Deputy District Interact Representative', club: 'Interact Club of DPS Bangalore South', photo: 'images/team/bhavik.png', photoClass: 'member-photo-bhavik' },
  { name: 'Itr. Sadhana Shree N', role: 'District Interact Secretary', club: 'Interact Club of Shantiniketan Trust School', photo: 'images/team/sadhana.png', photoClass: 'member-photo-sadhana' },
  { name: 'IPP. Itr. Rakshith S', role: 'District Interact Joint Secretary', club: 'Interact Club of Lawrence High School ICSE', photo: 'images/team/rakshith.jpg', photoClass: 'member-photo-rakshith' },
  { name: 'Itr. Mohammed Fahad', role: 'District Interact Treasurer', club: "Interact Club of St. Joseph's Indian High School", photo: 'images/team/fahad.png', photoClass: 'member-photo-fahad' },
  { name: 'Itr. Lydia M', role: 'Sergeant-at-Arms', club: 'Interact Club of Lawrence High School ICSE', photo: 'images/team/lydia.png', photoClass: 'member-photo-lydia' },
  { name: 'Itr. Alwin Antony Raj I', role: 'Sergeant-at-Arms', club: "Interact Club of St. Joseph's Indian High School", photo: 'images/team/alwin.png', photoClass: 'member-photo-alwin' },
  { name: 'Itr. Pravalika S Kumar', role: 'Club Service Director', club: 'Interact Club of DPS Bangalore South', photo: 'images/team/pravalika.jpg', photoClass: 'member-photo-pravalika' },
  { name: 'Itr. Sona Mary James', role: 'Club Service Director', club: 'Interact Club of Shantiniketan Trust School', photo: 'images/team/sona.png', photoClass: 'member-photo-sona' },
  { name: 'Itr. Ayush A', role: 'Community Service Director', club: 'Interact Club of Insight Academy', photo: 'images/team/ayush.jpg', photoClass: 'member-photo-ayush' },
  { name: 'Itr. Sreevanth Saravanan', role: 'Community Service Director', club: 'Interact Club of Lawrence High School ICSE', photo: 'images/team/sreevanth.jpg', photoClass: 'member-photo-sreevanth' },
  { name: 'Itr. Avantikaa A', role: 'International Service Director', club: 'Interact Club of Shantiniketan Trust School', photo: 'images/team/avantikaa-1.jpg', photoClass: 'member-photo-avantikaa' },
  { name: 'Itr. Urmila Joshi', role: 'International Service Director', club: 'Interact Club of Shantiniketan Trust School', photo: 'images/team/urmila-joshi.jpg', photoClass: 'member-photo-urmila' },
  { name: 'Itr. Akanksha Singh', role: 'Professional Development Director', club: 'Interact Club of DPS Electronic City', photo: 'images/team/akanksha-soft-background.png', photoClass: 'member-photo-akanksha' },
  { name: 'Itr. Tanmay Desai', role: 'Professional Development Director', club: 'Interact Club of Lawrence High School ICSE', photo: 'images/team/tanmay.jpeg', photoClass: 'member-photo-tanmay' },
  { name: 'Itr. Arjun A', role: 'Design & Public Image', club: 'Interact Club of Bangalore Youth', photo: 'images/team/arjun.jpg', photoClass: 'member-photo-arjun' },
  { name: 'Itr. Mridhul Krishna P', role: 'Design & Public Image', club: "Interact Club of St. Joseph's Indian High School", photo: 'images/team/mridhul.png', photoClass: 'member-photo-mridhul' },
  { name: 'Itr. Radhika N', role: 'Design & Public Image', club: 'Interact Club of Bangalore Youth', photo: 'images/team/radhika.jpg', photoClass: 'member-photo-radhika' },
  { name: 'Itr. Hadi Mohammed N S', role: 'Sports Chair', club: 'Interact Club of Lawrence High School ICSE', photo: 'images/team/hadi-mohammed.jpg', photoClass: 'member-photo-hadi' },
  { name: 'Itr. Kanishaa Manjunath', role: 'Cultural Chair', club: 'Interact Club of DPS Bangalore South', photo: 'images/team/kanishaa.png', photoClass: 'member-photo-kanishaa' },
]

const committee = [
  { name: 'Rtn. Rtr. Arunima Biswas', role: 'Committee Secretary', club: 'Rotary Club of Bangalore Koramangala', photo: 'images/team/arunima.png', photoClass: 'member-photo-arunima' },
  { name: 'Rtn. Sathish B S', club: 'Rotary Club of Bangalore South', photo: 'images/team/sathish.jpeg', photoClass: 'member-photo-sathish' },
  { name: 'PDIR. Rtr. Jyosshika Lahari', club: 'Rotaract Club of Bangalore Orchards', photo: 'images/team/jyosshika.png', photoClass: 'member-photo-jyosshika' },
  { name: 'PDIR. Rtr. Jashruth K A', club: 'Rotaract Club of PES University Electronic City', photo: 'images/team/jashruth.jpg', photoClass: 'member-photo-jashruth' },
  { name: 'PP. Rtr. Krithika Ashokan', club: 'Rotaract Club of Bengaluru United', photo: 'images/team/krithika.png', photoClass: 'member-photo-krithika' },
  { name: 'Rtr. Archana D V', club: 'Rotaract Club of Bengaluru United', photo: 'images/team/archana.png', photoClass: 'member-photo-archana' },
  { name: 'Rtr. Kavya Shree S', club: 'Rotaract Club of Bangalore Highgrounds', photo: 'images/team/kavya.jpg', photoClass: 'member-photo-kavya' },
]

function ClubLabel({ prefix, location }) {
  const label = useRef(null)
  const [fits, setFits] = useState(true)

  useLayoutEffect(() => {
    const element = label.current
    const measure = () => setFits(element.getBoundingClientRect().width <= element.parentElement.clientWidth)
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    observer.observe(element.parentElement)
    measure()
    return () => observer.disconnect()
  }, [location])

  return (
    <>
      {prefix} Club of{fits ? <br /> : ' '}{location}
      <span ref={label} aria-hidden="true" className="club-measure">{location}</span>
    </>
  )
}

function MemberCard({ name = 'Name to be announced', role, photo, club, photoClass, splitClub }) {
  const [prefix, location] = club?.split(' Club of ') ?? []
  return (
    <article className="member-card">
      <div className="member-portrait" aria-label={photo ? undefined : 'Portrait to be added'}>
        {photo ? <img className={photoClass} src={`${import.meta.env.BASE_URL}${photo}`} alt={name} /> : <>
          <svg viewBox="0 0 120 140" fill="none" aria-hidden="true">
            <circle cx="60" cy="43" r="23" />
            <path d="M17 130v-12a43 43 0 0 1 86 0v12" />
          </svg>
          <span>Photo to be added</span>
        </>}
      </div>
      <div className="member-details">
        <h3>{photoClass === 'member-photo-hadi' ? (
          <>Itr. Hadi Mohammed <span className="mobile-initials">N S</span></>
        ) : name}</h3>
        {role && <p className="member-role">{role}</p>}
        <p className="member-affiliation">
          {splitClub || [
            'Interact Club of DPS Bangalore South',
            'Interact Club of DPS Electronic City',
            'Interact Club of Bangalore Youth',
            'Interact Club of Insight Academy',
          ].includes(club) ? (
            <ClubLabel prefix={prefix} location={location} />
          ) : prefix === 'Interact' && [
            'St. Joseph’s Indian High School',
            "St. Joseph's Indian High School",
            'Lawrence High School ICSE',
          ].includes(location) ? (
            <>Interact Club of<span className="mobile-school"> {location}</span></>
          ) : club || 'Home club to be added'}
        </p>
      </div>
    </article>
  )
}

export default function Team() {
  return (
    <div className="team-page">
      <PageHeader title="Our Team" description="The people guiding and connecting Interact District 3191." />
      <div className="container team-sections">
        <section className="team-section" aria-labelledby="district-interact-leadership">
          <div className="team-section-heading">
            <h2 id="district-interact-leadership">District Interact Leadership</h2>
          </div>
          <div className="member-grid leadership-grid">{leaders.map(leader => <MemberCard key={leader.role} {...leader} />)}</div>
        </section>
        <section className="team-section" aria-labelledby="district-council">
          <div className="team-section-heading"><h2 id="district-council">Council</h2><p>Working together to guide our clubs and strengthen their connections.</p></div>
          <div className="member-grid">{council.map(member => <MemberCard key={member.name} {...member} />)}</div>
        </section>
        <section className="team-section" aria-labelledby="district-committee">
          <div className="team-section-heading"><h2 id="district-committee">Committee</h2><p>The team bringing district initiatives and activities to life.</p></div>
          <div className="member-grid committee-grid">{committee.map(member => (
            <MemberCard key={member.name} role="Committee Member" {...member} splitClub={member.photoClass !== 'member-photo-jashruth'} />
          ))}</div>
        </section>
      </div>
    </div>
  )
}
