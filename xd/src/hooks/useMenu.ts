import { useQuery } from '@tanstack/react-query'
import { MENU } from '../data/siteContent'
import { menuSchema } from '../schemas/menu'

export function useMenu() {
  return useQuery({
    queryKey: ['menu'],
    queryFn: () => menuSchema.parse(MENU),
    staleTime: Infinity,
  })
}
