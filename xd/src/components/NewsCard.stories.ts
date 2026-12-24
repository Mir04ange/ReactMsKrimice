import type { Meta, StoryObj } from '@storybook/react-vite'
import NewsCard from './NewsCard'

const meta = {
  title: 'Components/NewsCard',
  component: NewsCard,
  tags: ['autodocs'],
  args: {
    item: {
      date: '24. 12. 2026',
      title: 'Vánoční informace',
      text: 'Důležité informace pro rodiče a děti.',
      image: '/ms-krimice-favicon.svg',
      imageAlt: 'Ikona mateřské školy',
      category: 'Aktuality',
      url: 'https://example.com',
    },
  },
} satisfies Meta<typeof NewsCard>

export default meta
type Story = StoryObj<typeof meta>

export const Homepage: Story = {}

export const NewsPage: Story = {
  args: {
    page: true,
  },
}
