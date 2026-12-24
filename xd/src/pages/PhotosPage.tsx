import PageSection from '../components/PageSection'
import { PHOTOS } from '../data/siteContent'

const photoUrl = (id: string) =>
  `https://s3.eu-central-1.amazonaws.com/tf-prod-mskrimice/migration/PhotoGallery/49224/Images/${id}.jpg`

export default function PhotosPage() {
  return (
    <PageSection title="Fotogalerie">
      <div className="photo-grid">
        {PHOTOS.map(([id, title]) => (
          <a className="photo-card" href={photoUrl(id)} target="_blank" rel="noreferrer" key={id}>
            <img src={photoUrl(id)} alt={title} loading="lazy" />
            <span className="photo-card__caption">
              {title}
            </span>
          </a>
        ))}
      </div>
    </PageSection>
  )
}
