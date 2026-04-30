import type { ProcessStep } from '../types'
import { SectionLabel } from '../components/SectionLabel'
import type { CSSProperties } from 'react'

type ProcessSectionProps = {
  steps: ProcessStep[]
}

export function ProcessSection({ steps }: ProcessSectionProps) {
  return (
    <section className="content-section">
      <SectionLabel>How it works</SectionLabel>
      <div className="editorial-grid three-up process-grid">
        {steps.map((step, index) => (
          <article key={step.number} className="panel process-card reveal" style={{ '--delay': `${index * 80}ms` } as CSSProperties}>
            <div className="process-image-wrap">
              <img src={step.image} alt={step.imageAlt} loading="lazy" />
            </div>
            <p className="display-number">{step.number}</p>
            <h3>{step.title}</h3>
            <p className="body-copy">{step.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
