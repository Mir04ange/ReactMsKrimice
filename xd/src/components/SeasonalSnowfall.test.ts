import { describe, expect, it } from 'vitest'
import { isSnowfallSeason } from './SeasonalSnowfall'

describe('isSnowfallSeason', () => {
  it('is active from December 23 through December 31', () => {
    expect(isSnowfallSeason(new Date(2026, 11, 23))).toBe(true)
    expect(isSnowfallSeason(new Date(2026, 11, 31))).toBe(true)
  })

  it('is inactive outside December 23-31', () => {
    expect(isSnowfallSeason(new Date(2026, 11, 22))).toBe(false)
    expect(isSnowfallSeason(new Date(2027, 0, 1))).toBe(false)
  })
})
