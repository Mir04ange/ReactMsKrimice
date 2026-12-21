import { z } from 'zod'

export const menuSchema = z.array(z.object({
  day: z.string(),
  items: z.array(z.string()),
}))

export type MenuDay = z.infer<typeof menuSchema>[number]
