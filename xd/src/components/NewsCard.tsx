import type { ReactNode } from 'react'

export type NewsItem = {
  date: string
  title: string
  text: string
  image: string
  imageAlt: string
  category: string
  url: string
}

export default function NewsCard({
  item,
  page = false,
  children,
}: {
  item: NewsItem
  page?: boolean
  children?: ReactNode
}) {
  return (
    <a
      className={page ? 'news-page__item' : 'news__item'}
      href={item.url}
      target="_blank"
      rel="noreferrer"
    >
      <img className={page ? undefined : 'news__image'} src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" />
      <div className={page ? 'news-page__content' : 'news__content'}>
        <span className="news__category">{item.category}</span>
        <time>{item.date}</time>
        {page ? <h2>{item.title}</h2> : <h3>{item.title}</h3>}
        <p>{item.text}</p>
        {children ?? (
          <span className={page ? 'news-page__read-more' : 'news__read-more'}>
            Více informací <span className="link-arrow" aria-hidden="true">↗</span>
          </span>
        )}
      </div>
    </a>
  )
}
