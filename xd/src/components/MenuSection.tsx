import { ChevronLeft, ChevronRight } from 'lucide-react'
import { gsap } from 'gsap'
import { useLayoutEffect, useRef, useState } from 'react'
import { MENU_NOTE, SCHOOL } from '../data/siteContent'
import { useMenu } from '../hooks/useMenu'
import type { SectionNavigation } from '../types'

export default function MenuSection({ go }: { go: SectionNavigation }) {
  const [dayIndex, setDayIndex] = useState(0)
  const menuRef = useRef<HTMLDivElement>(null)
  const { data: menu = [], isPending, error } = useMenu()
  const visibleDays = menu.slice(dayIndex, dayIndex + 2)

  useLayoutEffect(() => {
    const menuElement = menuRef.current
    if (!menuElement || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = gsap.context(() => {
      gsap.fromTo(
        '.menu__day',
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.1, ease: 'power2.out' },
      )
      gsap.fromTo(
        '.menu__day li',
        { autoAlpha: 0, x: -10 },
        { autoAlpha: 1, x: 0, duration: 0.3, stagger: 0.045, delay: 0.12, ease: 'power2.out' },
      )
    }, menuElement)

    return () => context.revert()
  }, [dayIndex, menu.length])

  return (
    <section className="col col--menu" id="jidelnicek">
      <h2 className="title">
        <span className="title__desktop">Jídelní lístek</span>
        <span className="title__mobile">Co bude dobrého?</span>
      </h2>
      <p className="menu__note">
        {MENU_NOTE}{' '}
        <a href={SCHOOL.twigsee} target="_blank" rel="noreferrer">Otevřít Twigsee</a>
      </p>
      <div className="menu" ref={menuRef}>
        {isPending && <p role="status">Načítáme jídelní lístek…</p>}
        {error && <p role="alert">Jídelní lístek se nepodařilo načíst: {error.message}</p>}
        {visibleDays.map((day, index) => (
          <div key={day.day} className={`card menu__day ${index === 1 ? 'menu__day--second' : ''}`}>
            <h3>{day.day}</h3>
            <ul>
              {day.items.map((item) => {
                const separator = item.indexOf(':')
                return (
                  <li key={item}>
                    <strong>{item.slice(0, separator)}</strong>
                    <span>{item.slice(separator + 1).trim()}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="menu__actions">
        <button type="button" className="btn btn--blue btn--small" disabled={dayIndex === 0} onClick={() => setDayIndex((day) => Math.max(0, day - 1))}><ChevronLeft size={16} aria-hidden="true" /> Předchozí dny</button>
        <button type="button" className="btn btn--blue btn--small" disabled={dayIndex >= menu.length - 2} onClick={() => setDayIndex((day) => Math.min(menu.length - 2, day + 1))}>Další dny <ChevronRight size={16} aria-hidden="true" /></button>
        <button className="link-light" onClick={() => go('stravovani')}>Jsme tu pro vás</button>
      </div>
    </section>
  )
}
