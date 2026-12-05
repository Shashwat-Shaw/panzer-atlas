import { CalendarDays } from 'lucide-react'

const milestones = [
  {
    year: '1937',
    title: 'Initial Heavy Tank Requirements',
    description:
      'German Army authorities began exploring requirements for a heavily armoured breakthrough tank.',
  },
  {
    year: '1941',
    title: 'Development Accelerated',
    description:
      'The experience of the invasion of the Soviet Union intensified interest in a new heavy tank design.',
  },
  {
    year: '1942',
    title: 'Tiger Enters Service',
    description:
      'The Tiger I entered combat service, introducing a combination of heavy armour and a powerful 88 mm gun.',
  },
  {
    year: '1944',
    title: 'Production Developments',
    description:
      'Production continued alongside incremental improvements to the vehicle and its components.',
  },
  {
    year: '1945',
    title: 'Production Ends',
    description:
      'Production ceased as Germany approached the end of the Second World War.',
  },
]

export default function HistoricalOverview() {
  return (
    <section className="historical-section">
      <div className="historical-heading">
        <div>
          <p className="eyebrow">02 / HISTORICAL RECORD</p>
          <h2>Historical Overview</h2>
        </div>
        <span className="historical-period">1937 — 1945</span>
      </div>

      <div className="historical-content">
        <div className="historical-narrative">
          <p>
            The Tiger I emerged from German heavy tank development
            programmes initiated before the Second World War. Its design
            reflected the demand for a heavily protected vehicle capable
            of engaging armoured opponents at considerable distances.
          </p>

          <p>
            Development accelerated following Germany's experiences on
            the Eastern Front in 1941. The resulting vehicle combined
            substantial armour protection with the 8.8 cm KwK 36 L/56
            gun, becoming one of the most recognisable German tanks
            of the war.
          </p>

          <p>
            Despite its formidable battlefield characteristics, the
            Tiger I was mechanically complex, expensive to manufacture,
            and demanding to maintain. These limitations influenced
            its production numbers and operational availability.
          </p>

          <div className="historical-observations">
            <div>
              <span>DESIGN OBJECTIVE</span>
              <p>Heavy armour protection and long-range anti-armour capability.</p>
            </div>

            <div>
              <span>DESIGN LIMITATION</span>
              <p>High production cost, mechanical complexity and maintenance demands.</p>
            </div>
          </div>
        </div>

        <aside className="historical-timeline">
          <h3>
            <CalendarDays size={17} />
            CHRONOLOGICAL MILESTONES
          </h3>

          <div className="timeline-list">
            {milestones.map((milestone) => (
              <div className="timeline-item" key={milestone.year}>
                <span className="timeline-year">{milestone.year}</span>
                <div>
                  <h4>{milestone.title}</h4>
                  <p>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <p className="historical-disclaimer">
        PROVISIONAL HISTORICAL CONTENT — detailed dates and events
        require source verification.
      </p>
    </section>
  )
}