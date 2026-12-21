import NewsCard from '../components/NewsCard'
import PageSection from '../components/PageSection'
import { NEWS } from '../data/siteContent'

export default function NewsPage() {
  return (
    <PageSection title="Aktuality">
      <div className="news-page">
        {NEWS.map((item) => <NewsCard item={item} page key={item.title} />)}
      </div>
    </PageSection>
  )
}
