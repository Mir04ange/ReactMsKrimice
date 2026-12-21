import PageSection from '../components/PageSection'

export default function ContactPage() {
  return (
    <PageSection title="Kontakt">
      <div className="subpage__grid contact-grid">
        <article className="info-card">
          <span className="info-card__icon">⌂</span>
          <h2>Mateřská škola Plzeň - Křimice</h2>
          <p>Vochovská 25<br />příspěvková organizace</p>
          <p>IČ: 73739391<br />DIČ: CZ73739391</p>
        </article>
        <article className="info-card info-card--yellow">
          <span className="info-card__icon">☎</span>
          <h2>Ozvěte se nám</h2>
          <p><strong>Škola:</strong> 724 723 126<br /><a href="mailto:skola@mskrimice.plzen-edu.cz">skola@mskrimice.plzen-edu.cz</a></p>
          <p><strong>Ředitelka Marta Mauleová:</strong><br />724 093 614<br /><a href="mailto:mauleovama@mskrimice.plzen-edu.cz">mauleovama@mskrimice.plzen-edu.cz</a></p>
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
