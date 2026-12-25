import PageSection from '../components/PageSection'
import type { SectionNavigation } from '../types'

const classes = [
  ['🐞', 'Broučci', 'Klidné prostředí pro každodenní první objevy, pohyb a společné hry.'],
  ['🐝', 'Včelky', 'Třída plná tvoření, přátelských vztahů a nových společných zkušeností.'],
  ['🦋', 'Motýlci', 'Příprava na školu pomocí samostatnosti, komunikace a zvídavosti.'],
]

export default function ClassesPage({ go }: { go: SectionNavigation }) {
  return (
    <PageSection title="Naše třídy" description="Třídy Broučci, Včelky a Motýlci. Fotky z tříd jsou ve fotogalerii.">
      <div className="subpage__grid subpage__grid--three">
        {classes.map(([icon, name, text], index) => (
          <article className={`class-card class-card--${index + 1}`} key={name}>
            <div className="class-card__title">
              <span className="class-card__logo" aria-hidden="true">{icon}</span>
              <h2>{name}</h2>
            </div>
            <p>{text}</p>
            <button className="text-button" onClick={() => go('foto')}>
              Podívat se do třídy <span className="link-arrow" aria-hidden="true">→</span>
            </button>
          </article>
        ))}
      </div>
    </PageSection>
  )
}
