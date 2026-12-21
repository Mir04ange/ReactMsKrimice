import PageSection from '../components/PageSection'
import MenuSec from '../components/MenuSection'
import type { SectionNavigation } from '../types'

export default function FoodPage({ go }: { go: SectionNavigation }) {
  return (
    <PageSection title="Stravování">
      <div className="subpage__grid">
        <article className="info-card">
          <span className="info-card__icon">●</span>
          <h2>Co vaříme</h2>
          <ul>
            <li>Čerstvé ovoce a zelenina</li>
            <li>Mléčné výrobky a cereální pečivo</li>
            <li>Dostatek pitného režimu</li>
            <li>Respektujeme dietní omezení</li>
          </ul>
        </article>
        <article className="info-card info-card--blue">
          <span className="info-card__icon">▣</span>
          <h2>Užitečné informace</h2>
          <p>Při potravinových alergiích a speciálních dietách řešíme individuální podmínky po dohodě s vedením školky a školní jídelny.</p>
          <a href="https://mskrimice.plzen.eu/stravovani/" target="_blank" rel="noreferrer" className="text-button">
            Otevřít informace o stravování <span className="link-arrow" aria-hidden="true">→</span>
          </a>
        </article>
      </div>
      <div className="MezeraNahoru"></div>
      <MenuSec go={go} />
    </PageSection>
  )
}
