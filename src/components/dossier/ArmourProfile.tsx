import { Shield } from 'lucide-react'

const armourData = [
  { location: 'Upper front hull', thickness: '100 mm', angle: '10°', type: 'Rolled plate' },
  { location: 'Lower front hull', thickness: '100 mm', angle: '24°', type: 'Rolled plate' },
  { location: 'Hull side', thickness: '80 mm', angle: '90°', type: 'Rolled plate' },
  { location: 'Hull rear', thickness: '80 mm', angle: '90°', type: 'Rolled plate' },
  { location: 'Turret front', thickness: '100 mm', angle: '10°', type: 'Cast / rolled components' },
  { location: 'Turret side', thickness: '80 mm', angle: '90°', type: 'Rolled plate' },
  { location: 'Roof and floor', thickness: '25 mm', angle: 'Horizontal', type: 'Rolled plate' },
]

export default function ArmourProfile() {
  return (
    <section className="armour-section">
      <div className="armour-heading">
        <div>
          <p className="eyebrow">04 / PROTECTION REGISTER</p>
          <h2>Armour Profile & Metallurgy</h2>
        </div>
        <span className="armour-reference">TIGER I / ARMOUR SCHEMATIC</span>
      </div>

      <div className="armour-diagram">
        <div className="armour-diagram-label">
          <Shield size={17} />
          <span>SIMPLIFIED SIDE PROFILE / NOT TO SCALE</span>
        </div>

        <svg
          viewBox="0 0 900 330"
          role="img"
          aria-label="Simplified side profile diagram of a Tiger I tank with armour annotations"
          className="armour-svg"
        >
          <g fill="#45483f" stroke="#a4a78f" strokeWidth="2">
            <path d="M165 207 L190 160 L570 160 L650 207 L650 235 L165 235 Z" />
            <path d="M320 160 L350 112 L535 112 L585 160 Z" />
            <path d="M535 112 L610 130 L650 160 L585 160 Z" />
            <path d="M580 132 L745 132 L745 143 L580 143 Z" />
            <path d="M350 112 L350 101 L540 101 L540 112 Z" />
          </g>

          <g fill="#252923" stroke="#a4a78f" strokeWidth="3">
            <path d="M145 235 Q145 195 205 195 H620 Q680 195 680 235 Q680 278 620 278 H205 Q145 278 145 235 Z" />
          </g>

          <g fill="#45483f" stroke="#929781" strokeWidth="2">
            {Array.from({ length: 8 }, (_, i) => (
              <circle key={i} cx={215 + i * 55} cy="236" r="27" />
            ))}
          </g>

          <g fill="none" stroke="#e3c380" strokeWidth="1.5">
            <path d="M250 158 L250 65 L170 65" />
            <path d="M450 110 L450 42 L550 42" />
            <path d="M600 160 L700 85 L780 85" />
          </g>

          <g fill="#e3c380" fontSize="13" fontFamily="monospace">
            <text x="165" y="55">HULL FRONT</text>
            <text x="555" y="36">TURRET</text>
            <text x="785" y="80">REAR</text>
          </g>

          <g fill="#d5d5ca" fontSize="12" fontFamily="monospace">
            <text x="180" y="310">SCHEMATIC REPRESENTATION — NOT TO SCALE</text>
          </g>
        </svg>

        <p className="armour-diagram-caption">
          FIG. 004 — Simplified Tiger I side profile. Armour values are
          documented separately in the schedule below.
        </p>
      </div>

      <div className="armour-table-wrapper">
        <h3>ARMOUR THICKNESS SCHEDULE</h3>

        <table className="armour-table">
          <thead>
            <tr>
              <th>LOCATION</th>
              <th>THICKNESS</th>
              <th>PLATE ANGLE</th>
              <th>CONSTRUCTION</th>
            </tr>
          </thead>

          <tbody>
            {armourData.map((item) => (
              <tr key={item.location}>
                <td>{item.location}</td>
                <td>{item.thickness}</td>
                <td>{item.angle}</td>
                <td>{item.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="armour-disclaimer">
        PROVISIONAL ARMOUR REGISTER — values and construction descriptions
        require verification against technical references. Diagram is illustrative.
      </p>
    </section>
  )
}