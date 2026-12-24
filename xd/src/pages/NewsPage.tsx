import { gsap } from 'gsap'
import { useLayoutEffect, useRef } from 'react'
import NewsCard from '../components/NewsCard'
import PageSection from '../components/PageSection'
import { NEWS } from '../data/siteContent'

export default function NewsPage() {
  const gridRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        gsap.fromTo('.news-page__item',
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'opacity,transform,visibility',
          },
        )
        gsap.fromTo('.news-page__item > img',
          { scale: 1.06 },
          { scale: 1, duration: 0.9, stagger: 0.1, ease: 'power2.out', clearProps: 'transform' },
        )
      }, gridRef)
      return () => context.revert()
    })
    return () => media.revert()
  }, [])

  return (
    <PageSection title="Aktuality">
      <div className="news-page" ref={gridRef}>
        {NEWS.map((item) => <NewsCard item={item} page key={item.title} />)}
      </div>
    </PageSection>
  )
}
