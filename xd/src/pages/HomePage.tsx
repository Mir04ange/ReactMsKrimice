import NewsCard from '../components/NewsCard'
import HomeScene from '../components/HomeScene'
import HomeScrollCue from '../components/HomeScrollCue'
import MenuSection from '../components/MenuSection'
import ParentShortcuts from '../components/ParentShortcuts'
import QuickLinks from '../components/QuickLinks'
import { NEWS } from '../data/siteContent'
import type { SectionNavigation } from '../types'

export default function HomePage({ go }: { go: SectionNavigation }) {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="home-hero__copy">

          <h1 id="home-hero-title">Každý den plný objevů</h1>

          <p>Bezpečné místo pro hru, kamarádství a malé i velké objevy.</p>
          <button className="home-hero__button" onClick={() => go('o-nas')}>Poznejte naši školku</button>
        </div>
        <HomeScene go={go} />
        <HomeScrollCue />
      </section>

      <section className="home-mobile-intro" aria-label="Vítejte v naší školce">
        <ParentShortcuts go={go} />
      </section>

      <ParentShortcuts go={go} desktop />
      <div className="columns">
        <section className="col col--news" id="aktuality">
          <h2 className="title">Aktuality</h2>
          <div className="news">
            {NEWS.slice(0, 3).map((item) => <NewsCard item={item} key={item.title} />)}
          </div>
        </section>
        <MenuSection go={go} />
      </div>

      <section className="about">
        <h2>Každý jsme jiný. Rosteme společně.</h2>
        <p>Prostor pro zvídavost, hru i klidné tempo. Podporujeme se a vzájemně se respektujeme.</p>
        <div className="chips">
          <span className="chip chip--white">Pracujeme si</span>
          <span className="chip chip--yellow">Objevujeme</span>
          <span className="chip chip--pink">Rosteme</span>
        </div>
      </section>

      <QuickLinks go={go} />
    </>
  )
}
