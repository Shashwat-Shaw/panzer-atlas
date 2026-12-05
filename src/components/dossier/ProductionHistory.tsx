import { Factory, CalendarDays, BarChart3 } from 'lucide-react'

const productionMetrics = [
  { label: 'PRODUCTION PERIOD', value: '1942–1944', icon: CalendarDays },
  { label: 'MANUFACTURING', value: 'Henschel', icon: Factory },
  { label: 'TOTAL OUTPUT', value: 'Under verification', icon: BarChart3 },
]

const productionBatches = [
  {
    period: '1942',
    designation: 'Initial production',
    manufacturer: 'Henschel',
    notes: 'Early production vehicles. Detailed batch information pending verification.',
  },
  {
    period: '1943',
    designation: 'Main production',
    manufacturer: 'Henschel',
    notes: 'Production continued with successive technical and manufacturing changes.',
  },
  {
    period: '1944',
    designation: 'Late production',
    manufacturer: 'Henschel',
    notes: 'Final production period. Individual changes require source verification.',
  },
]

export default function ProductionHistory() {
  return (
    <section className="production-section">
      <div className="section-heading">
        <p className="eyebrow">05 / INDUSTRIAL RECORD</p>
        <h2>Production & Historical Variants</h2>
        <p>
          An overview of the vehicle's manufacturing history and documented
          production development.
        </p>
      </div>

      <div className="production-metrics">
        {productionMetrics.map((metric) => {
          const Icon = metric.icon

          return (
            <div className="production-metric" key={metric.label}>
              <Icon size={20} />
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
            </div>
          )
        })}
      </div>

      <div className="production-table-wrapper">
        <div className="production-table-heading">
          <h3>Production chronology</h3>
          <span>PROVISIONAL RECORD</span>
        </div>

        <table className="production-table">
          <thead>
            <tr>
              <th>PERIOD</th>
              <th>PRODUCTION PHASE</th>
              <th>MANUFACTURER</th>
              <th>RECORD NOTES</th>
            </tr>
          </thead>

          <tbody>
            {productionBatches.map((batch) => (
              <tr key={batch.period}>
                <td>{batch.period}</td>
                <td>{batch.designation}</td>
                <td>{batch.manufacturer}</td>
                <td>{batch.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="production-disclaimer">
        Production figures, factory records and individual batch details
        remain provisional until verified against historical sources.
      </p>
    </section>
  )
}