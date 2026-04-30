import type { FaqItem } from '../types'
import { SectionLabel } from '../components/SectionLabel'
import type { CSSProperties } from 'react'

type FaqSectionProps = {
  items: FaqItem[]
}

export function FaqSection({ items }: FaqSectionProps) {
  return (
    <section className="content-section faq-section">
      <SectionLabel>Questions</SectionLabel>
      <div className="section-heading reveal" style={{ '--delay': '70ms' } as CSSProperties}>
        <h2>Common concerns, answered on the page instead of hidden behind a support ticket.</h2>
      </div>
      <div className="faq-list">
        {items.map((faq, index) => (
          <details key={faq.question} className="faq-item reveal" style={{ '--delay': `${index * 70}ms` } as CSSProperties}>
            <summary>{faq.question}</summary>
            <p className="body-copy">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
