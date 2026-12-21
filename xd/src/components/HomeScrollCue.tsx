import { gsap } from 'gsap'
import { useLayoutEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import './HomeScrollCue.scss'

export default function HomeScrollCue() {
  const cueRef = useRef<HTMLButtonElement>(null)
  const arrowRef = useRef<SVGSVGElement>(null)

  useLayoutEffect(() => {
    const cue = cueRef.current
    const arrow = arrowRef.current
    if (!cue || !arrow) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const initiallyHidden = window.scrollY > 24
    let isHidden = initiallyHidden
    gsap.set(cue, { autoAlpha: initiallyHidden ? 0 : 1, y: initiallyHidden ? 8 : 0 })
    const float = prefersReducedMotion.matches
      ? null
      : gsap.to(arrow, { y: 5, duration: 1.15, ease: 'sine.inOut', repeat: -1, yoyo: true })

    const updateVisibility = () => {
      const shouldHide = window.scrollY > 24
      if (shouldHide === isHidden) return
      isHidden = shouldHide

      if (float) {
        if (shouldHide) float.pause()
        else float.play()
      }
      gsap.to(cue, {
        autoAlpha: shouldHide ? 0 : 1,
        y: shouldHide ? 8 : 0,
        duration: prefersReducedMotion.matches ? 0 : 0.25,
        ease: 'power2.out',
        overwrite: true,
      })
      cue.tabIndex = shouldHide ? -1 : 0
      cue.setAttribute('aria-hidden', String(shouldHide))
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateVisibility)
      float?.kill()
      gsap.killTweensOf(cue)
    }
  }, [])

  const scrollToNews = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    document.getElementById('aktuality')?.scrollIntoView({ behavior, block: 'start' })
  }

  return (
    <button
      ref={cueRef}
      className="home-scroll-cue"
      type="button"
      onClick={scrollToNews}
      aria-label="Přejít k aktualitám"
    >
      <ChevronDown ref={arrowRef} size={22} strokeWidth={1.7} aria-hidden="true" />
    </button>
  )
}
