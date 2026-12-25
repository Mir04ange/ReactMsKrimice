import PageSection from '../components/PageSection'
import MenuSec from '../components/MenuSection'
import { SCHOOL } from '../data/siteContent'
import type { SectionNavigation } from '../types'

export default function FoodPage({ go }: { go: SectionNavigation }) {
  return (
    <PageSection title="Stravování" description="Školka má vlastní kuchyni. Aktuální jídelníček je v Twigsee.">
      <div className="subpage__grid">
        <article className="info-card">
          <span className="info-card__icon">●</span>
          <h2>Co vaříme</h2>
          <ul>
            <li>Čerstvé ovoce a zelenina, část ze školní zahrady</li>
            <li>Mléčné výrobky, luštěniny a cereální pečivo</li>
            <li>Pitný režim po celý den</li>
            <li>Celodenní strava pro děti 3–6 let: 50 Kč</li>
            <li>Půldenní strava pro děti 3–6 let: 38 Kč</li>
          </ul>
        </article>
        <article className="info-card info-card--blue">
          <span className="info-card__icon">▣</span>
          <h2>Užitečné informace</h2>
          <p>Při potravinových alergiích a speciálních dietách řešíme individuální podmínky po dohodě s vedením školky a školní jídelny. Vedoucí jídelny {SCHOOL.kitchenLead} má úřední dny {SCHOOL.kitchenHours}.</p>
          <p>
            <a href={SCHOOL.twigsee} target="_blank" rel="noreferrer" className="text-button">
              Otevřít aktuální jídelníček v Twigsee <span className="link-arrow" aria-hidden="true">→</span>
            </a>
          </p>
          <a href="https://mskrimice.plzen.eu/stravovani/rad-skolni-jidelny/" target="_blank" rel="noreferrer" className="text-button">
            Řád školní jídelny <span className="link-arrow" aria-hidden="true">→</span>
          </a>
        </article>
      </div>
      <div className="MezeraNahoru"></div>
      <MenuSec go={go} />
    </PageSection>
  )
}
