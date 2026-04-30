import type { ReactNode } from 'react'

type SectionLabelProps = {
  children: ReactNode
}

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <div className="section-label" aria-label={`${children} section`}>
      <span className="section-label-line" />
      <span className="section-label-text">{children}</span>
      <span className="section-label-line" />
    </div>
  )
}
