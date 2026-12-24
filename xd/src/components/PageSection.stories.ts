import type { Meta, StoryObj } from '@storybook/react-vite'
import PageSection from './PageSection'

const meta = {
  title: 'Components/PageSection',
  component: PageSection,
  tags: ['autodocs'],
  args: {
    title: 'O nás',
    description: 'Mateřská škola Plzeň–Křimice',
    children: '<p>Ukázkový obsah stránky.</p>',
  },
} satisfies Meta<typeof PageSection>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
