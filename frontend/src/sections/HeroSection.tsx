import { MediaMosaic } from '../components/MediaMosaic'
import { SectionLabel } from '../components/SectionLabel'
import type { GalleryImage } from '../types'
import type { CSSProperties } from 'react'

type HeroSectionProps = {
  proofPoints: string[]
  images: GalleryImage[]
}

export function HeroSection({ proofPoints, images }: HeroSectionProps) {
  return (
    <section className="hero-section">
      <header className="topbar reveal" style={{ '--delay': '40ms' } as CSSProperties}>
        <div>
          <p className="wordmark">SafeCut</p>
          <p className="wordmark-subtitle">Editorial calm for booking, access, and shop control.</p>
        </div>
        <nav className="topnav" aria-label="Page sections">
          <a href="#principles">Why it works</a>
          <a href="#booking">Book</a>
          <a href="#access">Team access</a>
          <a href="#lookbook">Lookbook</a>
        </nav>
      </header>

      <div className="hero-grid">
        <div className="hero-copy reveal" style={{ '--delay': '120ms' } as CSSProperties}>
          <SectionLabel>Shop-owned platform</SectionLabel>
          <h1>The barbershop keeps the relationship, the data, and the operating leverage.</h1>
          <p className="lede lede-wide">
            SafeCut is designed for shops that want a more trustworthy front door and a tighter back office.
            Clients book elegantly on mobile. The owner keeps full oversight. Barbers see only the slice of
            information required to deliver today&apos;s work.
          </p>

          <div className="hero-actions">
            <a className="button primary" href="#booking">Book a visit</a>
            <a className="button ghost" href="#principles">See the operating model</a>
          </div>

          <div className="hero-proof-grid">
            {proofPoints.map((item) => (
              <div key={item} className="proof-chip">
                <span className="proof-dot" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <MediaMosaic images={images} />
      </div>
    </section>
  )
}
