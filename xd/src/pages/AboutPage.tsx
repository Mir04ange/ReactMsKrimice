import PageSection from '../components/PageSection'

export default function AboutPage() {
  return (
    <PageSection
      title="O nás"
      description="Jsme otevřená školka, která dětem nabízí bezpečné prostředí, čas na přirozené učení a mnoho možností k objevování."
    >
      <div className="subpage__grid">
        <article className="info-card">
          <span className="info-card__icon">◆</span>
          <h2>Naším cílem je pohodová školka</h2>
          <p>Podporujeme samostatnost, spolupráci a radost z poznávání. Každé dítě můžeme vést vlastní cestou k společným zkušenostem.</p>
        </article>
        <article className="info-card info-card--yellow">
          <span className="info-card__icon">◎</span>
          <h2>Hra, pohyb a zkušenosti</h2>
          <p>Děti se učí prostřednictvím hry, tvoření, pohybu i každodenních společných činností. Díky tomu mohou objevit své silné stránky.</p>
        </article>
      </div>
    </PageSection>
  )
}
