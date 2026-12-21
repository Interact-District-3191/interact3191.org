import { useEffect, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import '../styles/brand-center.css'

const logoCollections = [
  // Collection order follows the paired rows in the Brand Center.
  {
    id: 'interact',
    name: 'Interact',
    description: 'Masterbrand & Simplified',
    logos: [
      { name: 'Masterbrand', src: 'images/brand/interact-masterbrand.png', filename: 'interact-masterbrand' },
      { name: 'Simplified', src: 'images/brand/interact-simplified.png', filename: 'interact-simplified' },
    ],
  },
  {
    id: 'interact-district-3191',
    name: 'Interact District 3191',
    description: 'Masterbrand & Simplified',
    logos: [
      { name: 'Masterbrand', src: 'images/header-left.png', filename: 'interact-district-3191-masterbrand' },
      { name: 'Simplified', src: 'images/brand/interact-district-3191-simplified.png', filename: 'interact-district-3191-simplified' },
    ],
  },
  {
    id: 'rotary',
    name: 'Rotary',
    accent: 'var(--color-gold)',
    description: 'Masterbrand & Simplified',
    logos: [
      { name: 'Masterbrand', src: 'images/brand/rotary-masterbrand.png', filename: 'rotary-masterbrand' },
      { name: 'Simplified', src: 'images/brand/rotary-simplified.png', filename: 'rotary-simplified' },
    ],
  },
  {
    id: 'rotary-district-3191',
    name: 'Rotary District 3191',
    accent: 'var(--color-gold)',
    description: 'Masterbrand & Simplified',
    logos: [
      { name: 'Masterbrand', src: 'images/brand/rotary-district-3191-masterbrand.png', filename: 'rotary-district-3191-masterbrand' },
      { name: 'Simplified', src: 'images/brand/rotary-district-3191-simplified.png', filename: 'rotary-district-3191-simplified' },
    ],
  },
  {
    id: 'create-lasting-impact',
    name: 'Create Lasting Impact',
    accent: 'var(--color-royal)',
    description: 'Horizontal & Vertical',
    logos: [
      { name: 'Horizontal', src: 'images/brand/create-lasting-impact-horizontal.png', filename: 'create-lasting-impact-horizontal' },
      { name: 'Vertical', src: 'images/brand/create-lasting-impact-vertical.png', filename: 'create-lasting-impact-vertical' },
    ],
  },
  {
    id: 'rotary-focus-areas',
    name: 'Rotary’s Seven Areas of Focus',
    accent: 'var(--color-royal)',
    description: 'Seven individual logos and one combined image',
    cover: 'images/brand/7-focus-areas-combined.png',
    originalOnly: true,
    logos: [
      { name: 'Peace and Conflict Resolution', src: 'images/brand/peace-and-conflict-resolution.png', filename: 'peace-and-conflict-resolution' },
      { name: 'Disease Prevention and Treatment', src: 'images/brand/disease-prevention-and-treatment.png', filename: 'disease-prevention-and-treatment' },
      { name: 'Water, Sanitation, and Hygiene', src: 'images/brand/water-sanitation-and-hygiene.png', filename: 'water-sanitation-and-hygiene' },
      { name: 'Maternal and Child Health', src: 'images/brand/maternal-and-child-health.png', filename: 'maternal-and-child-health' },
      { name: 'Basic Education and Literacy', src: 'images/brand/basic-education-and-literacy.png', filename: 'basic-education-and-literacy' },
      { name: 'Community Economic Development', src: 'images/brand/community-economic-development.png', filename: 'community-economic-development' },
      { name: 'Environment', src: 'images/brand/environment.png', filename: 'environment' },
      { name: 'All 7 Focus Areas', src: 'images/brand/7-focus-areas-combined.png', filename: '7-focus-areas-combined' },
    ],
  },
]

function LogoDownload({ logo, collectionName, originalOnly = false }) {
  const [color, setColor] = useState('Original')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const src = `${import.meta.env.BASE_URL}${logo.src}`

  async function download() {
    setBusy(true)
    setError('')
    try {
      let blob
      if (color === 'Original') {
        const response = await fetch(src)
        if (!response.ok) throw new Error('Logo unavailable')
        blob = await response.blob()
      } else {
        const image = new Image()
        image.src = src
        await image.decode()
        const canvas = document.createElement('canvas')
        canvas.width = image.naturalWidth
        canvas.height = image.naturalHeight
        const context = canvas.getContext('2d')
        if (!context) throw new Error('Canvas unavailable')
        context.drawImage(image, 0, 0)
        // Replace RGB only; preserve every pixel's original alpha and smooth edges.
        const pixels = context.getImageData(0, 0, canvas.width, canvas.height)
        const value = color === 'White' ? 255 : 0
        for (let i = 0; i < pixels.data.length; i += 4) {
          pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = value
        }
        context.putImageData(pixels, 0, 0)
        blob = await new Promise((resolve, reject) => canvas.toBlob(
          result => result ? resolve(result) : reject(new Error('PNG conversion failed')), 'image/png',
        ))
      }
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${logo.filename}-${color.toLowerCase()}.png`
      document.body.appendChild(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(url), 60000)
    } catch {
      setError('Could not download this logo. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <article className="brand-logo-row">
      <div className={`brand-logo-preview brand-logo-preview--${color.toLowerCase()}`}>
        <img src={src} alt={`${collectionName} ${logo.name} — ${color}`} />
      </div>
      <div className="brand-logo-controls">
        <h3>{logo.name}</h3>
        <p>Transparent PNG · Original resolution</p>
        {!originalOnly && <div className="brand-color-options" role="group" aria-label={`${collectionName} ${logo.name} logo color`}>
          {['Original', 'White', 'Black'].map(option => (
            <button key={option} type="button" aria-pressed={color === option} onClick={() => setColor(option)} disabled={busy}>
              <span className={`brand-color-dot brand-color-dot--${option.toLowerCase()}`} />{option}
            </button>
          ))}
        </div>}
        <button type="button" className="btn btn-outline" onClick={download} disabled={busy} aria-label={`Download ${color.toLowerCase()} ${collectionName} ${logo.name} PNG`}>
          {busy ? 'Preparing PNG…' : 'Download PNG ↓'}
        </button>
        {error && <p className="brand-download-error" role="alert">{error}</p>}
      </div>
    </article>
  )
}

export default function BrandCenter() {
  const dialogRef = useRef(null)
  const pointerOpenedRef = useRef(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeCollection, setActiveCollection] = useState(logoCollections[0])

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previousOverflow }
  }, [isOpen])

  function openCollection(collection, event) {
    pointerOpenedRef.current = event.detail > 0
    setActiveCollection(collection)
    dialogRef.current.showModal()
    setIsOpen(true)
  }

  return (
    <div className="brand-center-page rotary-pattern-page">
      <PageHeader title="Brand Center" description="Download logos, find brand guidelines, and create a logo for your Interact club." />

      <section className="section">
        <div className="container">
          <h2 className="brand-section-title">Logo Library</h2>
          <p>Choose a logo collection and download a transparent PNG. Select a color where available.</p>
          <div className="brand-collections-grid">
            {logoCollections.map(collection => (
              <button key={collection.id} type="button" className="brand-collection" style={{ '--brand-accent': collection.accent || 'var(--color-sky)' }} onClick={event => openCollection(collection, event)} aria-haspopup="dialog" aria-controls="brand-collection-dialog">
                <div className={`brand-collection-cover${collection.originalOnly ? " brand-collection-cover--focus" : ""}`}>
                  <img src={`${import.meta.env.BASE_URL}${collection.cover || collection.logos[0].src}`} alt={`${collection.name} logo collection`} />
                </div>
                <div className="brand-collection-heading">
                  <div><h3>{collection.name}</h3><p>{collection.description}</p></div>
                  <span className="brand-collection-toggle" aria-hidden="true">↗</span>
                </div>
              </button>
            ))}
          </div>
          <dialog id="brand-collection-dialog" ref={dialogRef} className="brand-dialog" style={{ '--brand-accent': activeCollection.accent || 'var(--color-sky)', '--brand-on-accent': activeCollection.accent === 'var(--color-royal)' ? '#fff' : 'var(--color-navy)' }} aria-labelledby="brand-dialog-title" onClose={() => {
            setIsOpen(false)
            if (pointerOpenedRef.current && document.activeElement?.classList.contains('brand-collection')) {
              document.activeElement.blur()
            }
          }} onClick={event => {
            if (event.target === event.currentTarget) {
              const bounds = event.currentTarget.getBoundingClientRect()
              if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialogRef.current.close()
            }
          }}>
            <div className="brand-dialog-heading">
              <div><h2 id="brand-dialog-title">{activeCollection.name}</h2><p>{activeCollection.description}</p></div>
              <button type="button" className="brand-dialog-close" aria-label="Close logo collection" onClick={() => dialogRef.current.close()} autoFocus>×</button>
            </div>
            <div className="brand-collection-content">
              {activeCollection.logos.map(logo => <LogoDownload key={`${activeCollection.id}-${logo.name}`} logo={logo} collectionName={activeCollection.name} originalOnly={activeCollection.originalOnly} />)}
              <p className="brand-transparency-note">All logo downloads have transparent backgrounds. Preview backgrounds are not included in the downloaded files.</p>
            </div>
          </dialog>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="brand-section-title">Brand Resources</h2>
          <div className="brand-collections-grid brand-resources-grid brand-resources-grid--single">
            <article className="brand-create-card brand-resource-card">
              <div className="brand-resource-content">
                <div className="brand-resource-meta"><span className="pill">Templates</span><span>Rotary International</span></div>
                <h3>Create Your Club Logo</h3>
                <p className="brand-resource-audience">For new and existing Interact clubs</p>
                <p className="brand-resource-overview">Use Rotary International’s official templates to create or update your Interact club logo.</p>
              </div>
              <div className="brand-resource-actions">
                <a className="btn btn-outline" href="https://brandcenter.rotary.org/en-us/search?tab=1&tt_assettype=Logos&tt_keyword=Interact&tt_lang=EN&dt_lang=EN" target="_blank" rel="noopener noreferrer">Create logo ↗</a>
                <a className="btn btn-outline" href="https://brandcenter.rotary.org/en-us/our-brand/brand-elements/logos-and-graphics/logos-for-clubs-districts-and-zones" target="_blank" rel="noopener noreferrer">Logo guidelines ↗</a>
              </div>
            </article>
          </div>
          <p className="brand-explore"><a href="https://brandcenter.rotary.org/en-us" target="_blank" rel="noopener noreferrer">Explore Rotary Brand Center ↗</a></p>
        </div>
      </section>

    </div>
  )
}



