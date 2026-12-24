import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import axe from 'axe-core'
import NewsCard from './NewsCard'

const item = {
  date: '24. 12. 2026',
  title: 'Vánoční informace',
  text: 'Důležité informace pro rodiče.',
  image: '/foto.jpg',
  imageAlt: 'Vánoční aktivity dětí',
  category: 'Aktuality',
  url: 'https://example.com',
}

describe('NewsCard', () => {
  it('renders the title and opens the article in a new tab', () => {
    render(<NewsCard item={item} />)

    expect(screen.getByRole('heading', { name: item.title })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Vánoční informace/i })).toHaveAttribute('target', '_blank')
  })

  it('has no automatically detectable accessibility violations', async () => {
    const { container } = render(<NewsCard item={item} />)
    const results = await axe.run(container)

    expect(results.violations).toEqual([])
  })
})
