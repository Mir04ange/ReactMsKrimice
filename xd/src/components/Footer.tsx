import type { SectionNavigation } from '../types'

export default function Footer({ go }: { go: SectionNavigation }) {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__intro">
          <span className="footer__mark" aria-hidden="true">✿</span>
          <h2>Rosteme spolu.</h2>
          <p>Mateřská škola Plzeň - Křimice</p>
        </div>
        <div className="footer__contact">
          <h3>Spojte se s námi</h3>
          <a href="tel:+420724723126"><span aria-hidden="true">☎</span><span>724 723 126</span></a>
          <a href="mailto:skola@mskrimice.plzen-edu.cz"><span aria-hidden="true">✉</span><span>skola@mskrimice.plzen-edu.cz</span></a>
          <p><span aria-hidden="true">⌖</span><span>Vochovská 25<br />Plzeň - Křimice</span></p>
        </div>
        <div className="footer__links">
          <h3>Rychlé odkazy</h3>
          <button onClick={() => go('tridy')}>Naše třídy <span className="link-arrow" aria-hidden="true">↗</span></button>
          <button onClick={() => go('aktuality')}>Aktuality <span className="link-arrow" aria-hidden="true">↗</span></button>
          <button onClick={() => go('kontakt')}>Kontakt <span className="link-arrow" aria-hidden="true">↗</span></button>
        </div>
        <a className="city" href="https://plzen.eu/" target="_blank" rel="noreferrer" aria-label="Oficiální web města Plzně">
          <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Logo_of_Pilsen.svg/1280px-Logo_of_Pilsen.svg.png" alt="Město Plzeň" loading="lazy" />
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
