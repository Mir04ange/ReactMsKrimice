export type DevicePlatform = 'ios' | 'android' | 'other'

type NavigatorLike = {
  userAgent?: string
  platform?: string
  maxTouchPoints?: number
  userAgentData?: { platform?: string }
}

export function detectPlatform(nav: NavigatorLike = navigator): DevicePlatform {
  const ua = nav.userAgent ?? ''
  const uaPlatform = nav.userAgentData?.platform ?? ''
  const platform = nav.platform ?? ''
  const touchPoints = nav.maxTouchPoints ?? 0
  const iPadOs = (platform === 'MacIntel' || uaPlatform === 'macOS') && touchPoints > 1

  if (/iPhone|iPad|iPod/i.test(ua) || /iOS/i.test(uaPlatform) || iPadOs) return 'ios'
  if (/Android/i.test(ua) || /Android/i.test(uaPlatform)) return 'android'
  return 'other'
}

export function applyPlatform(root: HTMLElement = document.documentElement) {
  const platform = detectPlatform()
  root.dataset.platform = platform
  return platform
}
