import type { SectionNavigation } from '../types'

export default function ParentShortcuts({
  go,
  desktop = false,
}: {
  go: SectionNavigation
  desktop?: boolean
}) {
  return (
    <section className={`parent-shortcuts ${desktop ? 'parent-shortcuts--desktop' : 'parent-shortcuts--mobile'}`}>
      <div className="parent-shortcuts__grid">
        <button className="parent-shortcut parent-shortcut--classes" onClick={() => go('tridy')}>
          <span className="parent-shortcut__mark" aria-hidden="true">B</span>
          <span><strong>Naše třídy</strong><small>Broučci · Včelky · Motýlci</small></span>
          <span className="parent-shortcut__arrow" aria-hidden="true">↗</span>
        </button>
        <a className="parent-shortcut parent-shortcut--absence" href="https://www.twigsee.com/" target="_blank" rel="noreferrer">
          <span className="parent-shortcut__mark" aria-hidden="true">✓</span>
          <span><strong>Omlouvání dětí</strong><small>Aplikace Twigsee</small></span>
          <span className="parent-shortcut__arrow" aria-hidden="true">↗</span>
        </a>
        <button className="parent-shortcut parent-shortcut--food" onClick={() => go('stravovani')}>
          <span className="parent-shortcut__mark" aria-hidden="true">♥</span>
          <span><strong>Stravování</strong><small>Jídelníček a informace</small></span>
          <span className="parent-shortcut__arrow" aria-hidden="true">↗</span>
        </button>
      </div>
    </section>
  )
}
