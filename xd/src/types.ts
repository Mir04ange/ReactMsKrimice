export type Section =
  | 'uvod'
  | 'o-nas'
  | 'tridy'
  | 'aktivity'
  | 'aktuality'
  | 'stravovani'
  | 'foto'
  | 'kontakt'

export type SectionNavigation = (section: Section) => void
