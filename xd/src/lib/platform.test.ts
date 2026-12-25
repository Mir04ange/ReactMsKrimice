import { describe, expect, it } from 'vitest'
import { detectPlatform } from './platform'

describe('detectPlatform', () => {
  it('detects iPhone and iPadOS', () => {
    expect(detectPlatform({
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)',
      platform: 'iPhone',
      maxTouchPoints: 5,
    })).toBe('ios')

    expect(detectPlatform({
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      platform: 'MacIntel',
      maxTouchPoints: 5,
    })).toBe('ios')
  })

  it('detects Android from UA and Client Hints', () => {
    expect(detectPlatform({
      userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8)',
      platform: 'Linux armv8l',
      maxTouchPoints: 5,
    })).toBe('android')

    expect(detectPlatform({
      userAgent: 'Mozilla/5.0',
      userAgentData: { platform: 'Android' },
      platform: 'Linux',
      maxTouchPoints: 5,
    })).toBe('android')
  })

  it('keeps desktop browsers as other', () => {
    expect(detectPlatform({
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      platform: 'MacIntel',
      maxTouchPoints: 0,
    })).toBe('other')
  })
})
