import NewsCard from '../components/NewsCard'
import PageSection from '../components/PageSection'
import VirtualGrid from '../components/VirtualGrid'
import { NEWS } from '../data/siteContent'

export default function NewsPage() {
  return (
    <PageSection title="Aktuality">
      <VirtualGrid
        items={NEWS}
        className="news-page"
        rowHeight={420}
        renderItem={(item) => <NewsCard item={item} page key={item.title} />}
      />
    </PageSection>
  )
}
