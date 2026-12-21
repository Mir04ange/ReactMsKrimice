import NewsCard from '../components/NewsCard'
import MenuSection from '../components/MenuSection'
import ParentShortcuts from '../components/ParentShortcuts'
import { NEWS } from '../data/siteContent'
import type { SectionNavigation } from '../types'

export default function HomePage({ go }: { go: SectionNavigation }) {
  return (
    <>
      <section className="home-mobile-intro" aria-label="Vítejte v naší školce">
        <div className="home-mobile-intro__copy">
          <span className="home-mobile-intro__mark" aria-hidden="true">✿</span>
          <div><h1>Každý den plný objevů</h1></div>
        </div>
        <button className="home-photo" onClick={() => go('foto')} aria-label="Prohlédnout fotografie ze školky">
          <img
            src="https://s3.eu-central-1.amazonaws.com/tf-prod-mskrimice/migration/PhotoGallery/49224/Images/1513192.jpg"
            alt="Zahrada a budova Mateřské školy Plzeň - Křimice"
          />
          <span>Naše školka a zahrada <span className="link-arrow" aria-hidden="true">↗</span></span>
        </button>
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

      <section className="quick" id="kontakty">
        <h2>Všechno po ruce</h2>
        <p>Méně hledání, více času spolu.</p>
        <ul>
          <li><button onClick={() => go('o-nas')}>Praktické informace <span className="link-arrow" aria-hidden="true">↗</span></button></li>
          <li><button onClick={() => go('aktuality')}>Dokumenty ke stažení <span className="link-arrow" aria-hidden="true">↗</span></button></li>
          <li><button onClick={() => go('kontakt')}>Kontakt na školku <span className="link-arrow" aria-hidden="true">↗</span></button></li>
        </ul>
      </section>
    </>
  )
}
