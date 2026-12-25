import mark from '../assets/logo-mark.webp'
import { SCHOOL } from '../data/siteContent'
import type { SectionNavigation } from '../types'

export default function Footer({ go }: { go: SectionNavigation }) {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__intro">
          <button className="footer__brand" type="button" onClick={() => go('uvod')} aria-label="Zpět na úvod školky">
            <img src={mark} alt="" width={640} height={334} decoding="async" />
            <span className="footer__brand-copy">
              <strong>MŠ Křimice</strong>
              <span>Plzeň - Křimice</span>
            </span>
          </button>
          <h2>Rosteme spolu.</h2>
          <p>Otevřeno {SCHOOL.hours}</p>
        </div>
        <div className="footer__contact">
          <h3>Spojte se s námi</h3>
          <a href={SCHOOL.phoneHref}><span aria-hidden="true">☎</span><span>{SCHOOL.phone}</span></a>
          <a href={`mailto:${SCHOOL.email}`}><span aria-hidden="true">✉</span><span>{SCHOOL.email}</span></a>
          <p><span aria-hidden="true">⌖</span><span>{SCHOOL.street}<br />{SCHOOL.zip} {SCHOOL.city}</span></p>
        </div>
        <div className="footer__links">
          <h3>Rychlé odkazy</h3>
          <button onClick={() => go('tridy')}>Naše třídy <span className="link-arrow" aria-hidden="true">↗</span></button>
          <button onClick={() => go('aktuality')}>Aktuality <span className="link-arrow" aria-hidden="true">↗</span></button>
          <button onClick={() => go('kontakt')}>Kontakt <span className="link-arrow" aria-hidden="true">↗</span></button>
        </div>
        <a className="city" href="https://plzen.eu/" target="_blank" rel="noreferrer" aria-label="Oficiální web města Plzně">
          <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Logo_of_Pilsen.svg/500px-Logo_of_Pilsen.svg.png" alt="Město Plzeň" width={500} height={141} loading="lazy" decoding="async" />
          <span>Oficiální web města</span>
          <span className="city__arrow" aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="footer__bottom">
        <span>Mateřská škola Plzeň - Křimice</span>
        <span>Bezpečné místo pro hru, přátelství a objevování.</span>
      </div>
    </footer>
  )
}
