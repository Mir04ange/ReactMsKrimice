import PageSection from '../components/PageSection'
import { SCHOOL } from '../data/siteContent'

export default function ContactPage() {
  return (
    <PageSection title="Kontakt" description={`Otevřeno ve všední dny ${SCHOOL.hours}.`}>
      <div className="subpage__grid contact-grid">
        <article className="info-card">
          <span className="info-card__icon">⌂</span>
          <h2>{SCHOOL.name}</h2>
          <p>{SCHOOL.street}<br />{SCHOOL.zip} {SCHOOL.city}<br />příspěvková organizace</p>
          <p>IČ: 73739391<br />DIČ: CZ73739391<br />Datová schránka: {SCHOOL.dataBox}</p>
          <p>
            <a href={SCHOOL.mapUrl} target="_blank" rel="noreferrer">
              Ukázat na mapě <span className="link-arrow" aria-hidden="true">↗</span>
            </a>
          </p>
        </article>
        <article className="info-card info-card--yellow">
          <span className="info-card__icon">☎</span>
          <h2>Ozvěte se nám</h2>
          <p>
            <strong>Škola:</strong>{' '}
            <a href={SCHOOL.phoneHref}>{SCHOOL.phone}</a>
            {' · '}
            <a href={SCHOOL.landlineHref}>{SCHOOL.landline}</a>
            <br />
            <a href={`mailto:${SCHOOL.email}`}>{SCHOOL.email}</a>
          </p>
          <p>
            <strong>Ředitelka {SCHOOL.director}:</strong><br />
            <a href="tel:+420724093614">{SCHOOL.directorPhone}</a><br />
            <a href={`mailto:${SCHOOL.directorEmail}`}>{SCHOOL.directorEmail}</a>
          </p>
          <p>
            <strong>Vedoucí školní jídelny {SCHOOL.kitchenLead}:</strong><br />
            Úřední dny {SCHOOL.kitchenHours}<br />
            <a href={`mailto:${SCHOOL.kitchenEmail}`}>{SCHOOL.kitchenEmail}</a>
          </p>
          <p>
            Děti lze omluvit v aplikaci Twigsee, nebo SMS na číslo {SCHOOL.phone}.{' '}
            <a href={SCHOOL.twigsee} target="_blank" rel="noreferrer">Přihlásit se do Twigsee</a>
          </p>
        </article>
      </div>
      <div className="payment-card">
        <h2>Čísla účtů pro platby</h2>
        <p><strong>Školné:</strong> 115 - 208 258 029 7/0100</p>
        <p><strong>Stravné:</strong> 115 - 208 271 020 7/0100</p>
      </div>
    </PageSection>
  )
}
