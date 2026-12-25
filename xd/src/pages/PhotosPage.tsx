import { useEffect, useState } from 'react'
import PageSection from '../components/PageSection'
import { PHOTOS } from '../data/siteContent'

const photoUrl = (id: string) =>
  `https://s3.eu-central-1.amazonaws.com/tf-prod-mskrimice/migration/PhotoGallery/49224/Images/${id}.jpg`

export default function PhotosPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const openPhoto = openIndex === null ? null : PHOTOS[openIndex]

  useEffect(() => {
    if (openIndex === null) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenIndex(null)
      if (event.key === 'ArrowRight') setOpenIndex((index) => (index === null ? index : (index + 1) % PHOTOS.length))
      if (event.key === 'ArrowLeft') setOpenIndex((index) => (index === null ? index : (index - 1 + PHOTOS.length) % PHOTOS.length))
    }

    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [openIndex])

  return (
    <PageSection title="Fotogalerie" description="Fotky ze života ve školce. Kliknutím se otevřou větší.">
      <div className="photo-grid">
        {PHOTOS.map(([id, title], index) => (
          <button className="photo-card" type="button" onClick={() => setOpenIndex(index)} key={id}>
            <img src={photoUrl(id)} alt={title} loading="lazy" decoding="async" />
            <span className="photo-card__caption">
              {title}
            </span>
          </button>
        ))}
      </div>

      {openPhoto && openIndex !== null && (
        <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label={openPhoto[1]}>
          <button className="photo-lightbox__backdrop" type="button" aria-label="Zavřít fotografii" onClick={() => setOpenIndex(null)} />
          <figure>
            <img src={photoUrl(openPhoto[0])} alt={openPhoto[1]} />
            <figcaption>{openPhoto[1]}</figcaption>
          </figure>
          <div className="photo-lightbox__controls">
            <button type="button" onClick={() => setOpenIndex((openIndex - 1 + PHOTOS.length) % PHOTOS.length)}>Předchozí</button>
            <button type="button" onClick={() => setOpenIndex(null)}>Zavřít</button>
            <button type="button" onClick={() => setOpenIndex((openIndex + 1) % PHOTOS.length)}>Další</button>
          </div>
        </div>
      )}
    </PageSection>
  )
}
