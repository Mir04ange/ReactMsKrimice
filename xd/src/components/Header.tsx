import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import krimice from '../assets/logo.webp'
import { NAV_ITEMS } from '../data/siteContent'
import { useNavigationStore } from '../stores/navigationStore'
import type { Section, SectionNavigation } from '../types'

export default function Header({ go }: { go: SectionNavigation }) {
  const menuOpen = useNavigationStore((state) => state.menuOpen)
  const setMenuOpen = useNavigationStore((state) => state.setMenuOpen)
  const toggleMenu = useNavigationStore((state) => state.toggleMenu)
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 800px)').matches)
  const navRef = useRef<HTMLElement>(null)
  const location = useLocation()
  const active = (NAV_ITEMS.find((item) => item.id === location.pathname.replace(/^\//, ''))?.id ?? 'uvod') as Section

  useEffect(() => {
    const nav = navRef.current
    if (!nav || isMobile) return

    const updatePillWidth = () => {
      const pills = nav.querySelectorAll<HTMLButtonElement>('.pill')
      const widestPill = Math.max(...Array.from(pills, (pill) => {
        const range = document.createRange()
        range.selectNodeContents(pill)
        const style = window.getComputedStyle(pill)
        return range.getBoundingClientRect().width
          + Number.parseFloat(style.paddingLeft)
          + Number.parseFloat(style.paddingRight)
          + Number.parseFloat(style.borderLeftWidth)
          + Number.parseFloat(style.borderRightWidth)
      }))
      if (Number.isFinite(widestPill)) nav.style.setProperty('--nav-pill-width', `${widestPill}px`)
    }

    updatePillWidth()
    window.addEventListener('resize', updatePillWidth)
    document.fonts.ready.then(updatePillWidth)
    return () => window.removeEventListener('resize', updatePillWidth)
  }, [isMobile])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const closeOnNavigation = () => setMenuOpen(false)
    const mobileQuery = window.matchMedia('(max-width: 800px)')
    const updateViewport = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches)
      if (!event.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    window.addEventListener('hashchange', closeOnNavigation)
    mobileQuery.addEventListener('change', updateViewport)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('hashchange', closeOnNavigation)
      mobileQuery.removeEventListener('change', updateViewport)
    }
  }, [setMenuOpen])

  return (
    <header className="header" id="uvod">
      <a className="brand" href="#/uvod" onClick={(event) => { event.preventDefault(); go('uvod') }}>
        <img className="brand__logo" src={krimice} alt="" width={640} height={482} decoding="async" />
        <span className="brand__text"><strong>MŠ Křimice</strong></span>
      </a>

      <button
        className="burger"
        aria-label={menuOpen ? 'Zavřít menu' : 'Otevřít menu'}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={toggleMenu}
      >
        <span /><span /><span />
      </button>

      <nav
        ref={navRef}
        id="main-navigation"
        className={`nav ${isMobile ? (menuOpen ? 'nav--open' : 'nav--closed') : ''}`}
        aria-label="Hlavní navigace"
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`pill ${active === item.id ? 'pill--active' : ''}`}
            aria-current={active === item.id ? 'page' : undefined}
            onClick={() => { setMenuOpen(false); go(item.id) }}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  )
}