import { Clock3, FileText, MapPin } from 'lucide-react'
import { SCHOOL } from '../data/siteContent'
import type { SectionNavigation } from '../types'

export default function QuickLinks({ go }: { go: SectionNavigation }) {
  const openDocuments = () => {
    go('o-nas')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(() => {
      document.getElementById('dokumenty')?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }, 120)
  }

  return (
    <section className="quick" id="kontakty" aria-labelledby="quick-title">
      <div className="quick__intro">
        <h2 id="quick-title">Všechno po ruce</h2>
        <p>Méně hledání, více času spolu.</p>
      </div>

      <div className="quick__grid">
        <button className="quick-card quick-card--info" type="button" onClick={() => go('o-nas')}>
          <span className="quick-card__icon" aria-hidden="true"><Clock3 size={22} /></span>
          <span className="quick-card__copy">Otevřeno {SCHOOL.hours}, program a život ve školce</span>
          <span className="quick-card__arrow" aria-hidden="true">↗</span>
        </button>

        <button className="quick-card quick-card--docs" type="button" onClick={openDocuments}>
          <span className="quick-card__icon" aria-hidden="true"><FileText size={22} /></span>
          <span className="quick-card__copy">Školní řád, řád jídelny a další listiny</span>
          <span className="quick-card__arrow" aria-hidden="true">↗</span>
        </button>

        <button className="quick-card quick-card--contact" type="button" onClick={() => go('kontakt')}>
          <span className="quick-card__icon" aria-hidden="true"><MapPin size={22} /></span>
          <span className="quick-card__copy">Telefon, e-mail a adresa školky</span>
          <span className="quick-card__arrow" aria-hidden="true">↗</span>
        </button>
      </div>
    </section>
  )
}
