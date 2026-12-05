import { Gauge, Crosshair } from 'lucide-react'

type Specification = {
  label: string
  value: string
  status: 'VERIFIED' | 'ESTIMATED' | 'N/A'
}

const automotiveSpecs: Specification[] = [
  { label: 'Combat weight', value: '57,000 kg', status: 'VERIFIED' },
  { label: 'Length (overall)', value: '8.45 m', status: 'VERIFIED' },
  { label: 'Width', value: '3.70 m', status: 'VERIFIED' },
  { label: 'Height', value: '2.93 m', status: 'VERIFIED' },
  { label: 'Engine', value: 'Maybach HL210 / HL230', status: 'VERIFIED' },
  { label: 'Engine output', value: '650–700 hp', status: 'VERIFIED' },
  { label: 'Maximum road speed', value: '38 km/h (nominal)', status: 'ESTIMATED' },
  { label: 'Operational range', value: '100–195 km', status: 'ESTIMATED' },
]

const armamentSpecs: Specification[] = [
  { label: 'Main armament', value: '8.8 cm KwK 36 L/56', status: 'VERIFIED' },
  { label: 'Main gun ammunition', value: '92 rounds (typical)', status: 'ESTIMATED' },
  { label: 'Secondary armament', value: '2 × 7.92 mm MG 34', status: 'VERIFIED' },
  { label: 'Gun elevation', value: '−8° to +15°', status: 'ESTIMATED' },
  { label: 'Turret traverse', value: 'Powered and manual', status: 'VERIFIED' },
  { label: 'Optical sight', value: 'T.Z.F. 9b / 9c', status: 'VERIFIED' },
  { label: 'Crew', value: '5', status: 'VERIFIED' },
  { label: 'Radio equipment', value: 'FuG 5', status: 'VERIFIED' },
]

function SpecificationTable({
  title,
  icon,
  specifications,
}: {
  title: string
  icon: React.ReactNode
  specifications: Specification[]
}) {
  return (
    <div className="specification-group">
      <h3 className="specification-group-title">
        {icon}
        {title}
      </h3>

      <div className="specification-table">
        {specifications.map((spec) => (
          <div className="specification-row" key={spec.label}>
            <span className="specification-label">{spec.label}</span>

            <strong className="specification-value">{spec.value}</strong>

            <span className={`specification-status ${spec.status.toLowerCase()}`}>
              {spec.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function TechnicalSpecifications() {
  return (
    <section className="technical-section">
      <div className="technical-heading">
        <div>
          <p className="eyebrow">03 / TECHNICAL REGISTER</p>
          <h2>Technical Specifications</h2>
        </div>

        <span className="technical-reference">TIGER I / AUSF. E</span>
      </div>

      <div className="technical-grid">
        <SpecificationTable
          title="DIMENSIONS, MASS & AUTOMOTIVE"
          icon={<Gauge size={18} />}
          specifications={automotiveSpecs}
        />

        <SpecificationTable
          title="ARMAMENT, OPTICS & SYSTEMS"
          icon={<Crosshair size={18} />}
          specifications={armamentSpecs}
        />
      </div>

      <div className="technical-legend">
        <span><i className="verified-dot" /> VERIFIED</span>
        <span><i className="estimated-dot" /> ESTIMATED</span>
        <span><i className="na-dot" /> NOT AVAILABLE</span>
      </div>

      <p className="technical-disclaimer">
        PROVISIONAL SPECIFICATION REGISTER — values and status classifications
        require source-by-source verification.
      </p>
    </section>
  )
}