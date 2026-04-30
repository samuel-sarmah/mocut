import type { TrustPillar } from '../types'
import { SectionLabel } from '../components/SectionLabel'
import type { CSSProperties } from 'react'

type PrinciplesSectionProps = {
  pillars: TrustPillar[]
}

export function PrinciplesSection({ pillars }: PrinciplesSectionProps) {
  return (
    <section id="principles" className="content-section">
      <SectionLabel>Principles</SectionLabel>
      <div className="section-heading reveal" style={{ '--delay': '80ms' } as CSSProperties}>
        <h2>A booking experience that reduces skepticism by explaining the rules up front.</h2>
        <p className="body-copy section-intro">
          The page now does more than ask for a login. It explains the system, shows why the design is intentional,
          and gives clients and staff a reason to trust the boundaries before they submit any information.
        </p>
      </div>

      <div className="editorial-grid three-up principles-grid">
        {pillars.map((pillar, index) => (
          <article key={pillar.title} className="panel principle-card reveal" style={{ '--delay': `${index * 80}ms` } as CSSProperties}>
            <div className="principle-image-wrap">
              <img className="principle-image" src={pillar.image} alt={pillar.imageAlt} loading="lazy" />
            </div>
            <p className="micro-label">{pillar.label}</p>
            <h3>{pillar.title}</h3>
            <p className="body-copy">{pillar.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
