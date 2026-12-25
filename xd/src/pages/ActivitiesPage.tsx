import PageSection from '../components/PageSection'

const activities = [
  ['01', 'Pohyb', 'Plavání, bruslení a jóga', 'Plavecký výcvik v bazénu SK Radbuza, bruslení na ICE Aréně, in-line bruslení a hravá jóga.'],
  ['02', 'Hudba a jazyk', 'Angličtina a flétna', 'Hravá angličtina, hra na zobcovou flétnu a kurzy v ZUŠ Zámeček.'],
  ['03', 'Péče a výlety', 'Logopedie, divadlo a výlety', 'Logopedická prevence, představení v divadle Alfa, exkurze, výlety a návštěvy solné jeskyně.'],
  ['04', 'Společně s rodiči', 'Slavnosti a zahrada', 'Stezky, slavnosti, společné zahradničení a táboráky během roku.'],
]

export default function ActivitiesPage() {
  return (
    <PageSection title="Naše aktivity" description="Kromě běžného dne ve třídě mají děti během roku i tyto aktivity.">
      <div className="activity-list">
        {activities.map(([number, label, title, text]) => (
          <article className="activity-card" key={title}>
            <span className="activity-card__number">{number}</span>
            <p className="activity-card__label">{label}</p>
            <h2>{title}</h2>
            <p className="activity-card__text">{text}</p>
            <span className="activity-card__decoration" aria-hidden="true">✿</span>
          </article>
        ))}
      </div>
    </PageSection>
  )
}
