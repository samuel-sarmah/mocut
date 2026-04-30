import type { CSSProperties } from 'react'
import type { GalleryImage } from '../types'

type MediaMosaicProps = {
  images: GalleryImage[]
}

export function MediaMosaic({ images }: MediaMosaicProps) {
  return (
    <aside className="media-mosaic" aria-label="Featured barber styles and shop atmosphere">
      {images.map((image, index) => (
        <figure
          key={image.id}
          className={`media-tile media-tile-${index + 1} reveal`}
          style={{ '--delay': `${index * 90}ms` } as CSSProperties}
        >
          <img src={image.src} alt={image.alt} loading={index < 2 ? 'eager' : 'lazy'} />
        </figure>
      ))}
    </aside>
  )
}
