import PageSection from '../components/PageSection'
import { SCHOOL } from '../data/siteContent'

export default function AboutPage() {
  return (
    <PageSection
      title="O nás"
      description="Provoz školky je každý všední den od 6:00 do 16:30."
    >
      <div className="subpage__grid">
        <article className="info-card">
          <span className="info-card__icon">◆</span>
          <h2>Naším cílem je pohodová školka</h2>
          <p>Jsme mateřská škola rodinného typu. Zaměřujeme se na zdravý životní styl, pohyb, jazyk a každodenní objevování. Školní vzdělávací program se jmenuje „{SCHOOL.program}“.</p>
        </article>
        <article className="info-card info-card--yellow">
          <span className="info-card__icon">◎</span>
          <h2>Hra, pohyb a zkušenosti</h2>
          <p>V roce 2024 školka získala certifikát Školka v pohybu. Od školního roku 2025/26 pracují dvě třídy podle programu Začít spolu. Zahrada slouží i jako přírodní učebna.</p>
        </article>
      </div>

      <section className="doc-list" id="dokumenty" aria-labelledby="dokumenty-title">
        <h2 id="dokumenty-title">Dokumenty ke stažení</h2>
        <ul>
          {SCHOOL.documents.map((doc) => (
            <li key={doc.href}>
              <a href={doc.href} target="_blank" rel="noreferrer">
                {doc.label} <span className="link-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </PageSection>
  )
}
