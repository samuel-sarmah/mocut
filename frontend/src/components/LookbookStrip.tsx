import type { CSSProperties } from 'react'
import type { GalleryImage } from '../types'

type LookbookStripProps = {
  title: string
  images: GalleryImage[]
}

export function LookbookStrip({ title, images }: LookbookStripProps) {
  return (
    <section className="lookbook" aria-label={title}>
      <h3>{title}</h3>
      <div className="lookbook-rail">
        {images.map((image, index) => (
          <article
            key={image.id}
            className="lookbook-card reveal"
            style={{ '--delay': `${index * 70}ms` } as CSSProperties}
          >
             <img src={image.src} alt={image.alt} loading="lazy" />
          </article>
        ))}
      </div>
    </section>
  )
}
