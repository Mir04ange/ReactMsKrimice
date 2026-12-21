import { useState } from 'react'
import { MENU } from '../data/siteContent'
import type { SectionNavigation } from '../types'

export default function MenuSection({ go }: { go: SectionNavigation }) {
  const [dayIndex, setDayIndex] = useState(0)
  const visibleDays = MENU.slice(dayIndex, dayIndex + 2)

  return (
    <section className="col col--menu" id="jidelnicek">
      <h2 className="title">
        <span className="title__desktop">Jídelní lístek</span>
        <span className="title__mobile">Co bude dobrého?</span>
      </h2>
      <div className="menu">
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
        <button type="button" className="btn btn--blue btn--small" disabled={dayIndex === 0} onClick={() => setDayIndex((day) => Math.max(0, day - 1))}>← Předchozí dny</button>
        <button type="button" className="btn btn--blue btn--small" disabled={dayIndex >= MENU.length - 2} onClick={() => setDayIndex((day) => Math.min(MENU.length - 2, day + 1))}>Další dny →</button>
        <button className="link-light" onClick={() => go('stravovani')}>Jsme tu pro vás</button>
      </div>
    </section>
  )
}
