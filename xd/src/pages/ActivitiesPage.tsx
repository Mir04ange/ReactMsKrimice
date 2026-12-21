import PageSection from '../components/PageSection'

const activities = [
  ['01', 'Tvoříme', 'Hra a tvoření', 'Výtvarka, modelování, pohádky a nápady vznikající z dětské představivosti.'],
  ['02', 'Jsme v pohybu', 'Pohyb venku', 'Chůze přírodou, hry na zahradě a poznávání okolního prostředí.'],
  ['03', 'Objevujeme zvuky', 'Hudba a tanec', 'Rytmus, zpěv, poslech i společné taneční a hudební chvíle.'],
  ['04', 'Společně', 'Společné projekty', 'Tematické akce, tradiční svátky a aktivity napříč třídami.'],
]

export default function ActivitiesPage() {
  return (
    <PageSection title="Naše aktivity">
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
