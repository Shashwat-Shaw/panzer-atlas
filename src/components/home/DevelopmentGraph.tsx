
import { useState } from 'react'
import './DevelopmentGraph.css'

const nodes = [
  {
    id: 'grosstraktor',
    x: 16, y: 88, w: 160, h: 56,
    year: '1929 · PROTOTYPE',
    name: 'Großtraktor',
    color: 'gold',
    note: '1929 · Großtraktor prototypes were developed by Krupp, Rheinmetall and other firms under the interwar German rearmament programme.',
  },
  {
    id: 'panzer-iii-iv',
    x: 236, y: 88, w: 150, h: 56,
    year: '1939 · MEDIUM',
    name: 'Pz.Kpfw. III / IV',
    color: 'gold',
    note: 'The Panzer III and Panzer IV were separate medium-tank designs with different intended roles. Their development histories need to be traced independently.',
  },
  {
    id: 'panther',
    x: 430, y: 58, w: 120, h: 54,
    year: '1943 · SLOPED',
    name: 'Panther',
    color: 'gold',
    featured: true,
    note: '1943 · The Panther introduced sloped frontal armour and the high-velocity 7.5 cm KwK 42 L/70. Its development was influenced by wartime requirements and encounters with Soviet tanks.',
  },
  {
    id: 'tiger',
    x: 430, y: 128, w: 120, h: 54,
    year: '1942 · HEAVY',
    name: 'Tiger I / II',
    color: 'muted',
    note: 'The Tiger I and Tiger II were distinct heavy-tank designs. Their engineering histories and relationship to other vehicle families require separate documentation.',
  },
  {
    id: 'leopard-1',
    x: 610, y: 88, w: 140, h: 56,
    year: '1965 · MBT GEN 1',
    name: 'Leopard 1',
    color: 'gold',
    note: '1965 · The Leopard 1 marked the Bundeswehr’s return to a highly mobile main battle tank concept, armed with a 105 mm gun.',
  },
  {
    id: 'leopard-2a4',
    x: 780, y: 88, w: 120, h: 56,
    year: '1985 · MBT GEN 2',
    name: 'Leopard 2A4',
    color: 'gold',
    note: 'The Leopard 2 family introduced a new design with composite armour and a 120 mm smoothbore gun. The A4 was a major production configuration.',
  },
  {
    id: 'leopard-2a7v',
    x: 940, y: 88, w: 160, h: 56,
    year: '2021 · MODERN',
    name: 'Leopard 2A7V',
    color: 'gold',
    featured: true,
    note: 'The Leopard 2A7V is a modern Bundeswehr upgrade of the Leopard 2, incorporating updated protection, systems and other improvements.',
  },
  {
    id: 'sdkfz-251',
    x: 16, y: 218, w: 160, h: 56,
    year: '1938 · HALF-TRACK',
    name: 'Sd.Kfz. 251',
    color: 'olive',
    note: 'The Sd.Kfz. 251 was a German half-track armoured personnel carrier used to transport mechanized infantry.',
  },
  {
    id: 'luchs-250',
    x: 236, y: 218, w: 150, h: 56,
    year: '1943 · RECON',
    name: 'Luchs / 250',
    color: 'olive',
    note: 'This preview groups reconnaissance vehicles for display. The Sd.Kfz. 123 Luchs and Sd.Kfz. 250 belong to different vehicle families and should not be read as one lineage.',
  },
  {
    id: 'marder',
    x: 610, y: 218, w: 140, h: 56,
    year: '1971 · IFV',
    name: 'Marder 1',
    color: 'olive',
    note: 'The Marder was developed as a tracked infantry fighting vehicle for the Bundeswehr.',
  },
  {
    id: 'puma',
    x: 940, y: 218, w: 160, h: 56,
    year: '2015 · DIGITAL IFV',
    name: 'SPz Puma',
    color: 'olive',
    featured: true,
    note: 'The Puma is a modern German infantry fighting vehicle with a remotely operated turret and modular protection configurations.',
  },
]

const connectors = [
  { d: 'M 176 116 L 236 116', color: 'gold' },
  { d: 'M 386 116 L 410 116 L 410 86 L 430 86', color: 'gold' },
  { d: 'M 386 116 L 410 116 L 410 156 L 430 156', color: 'muted' },
  { d: 'M 550 86 L 590 86 L 590 116 L 610 116', color: 'gold' },
  { d: 'M 750 116 L 780 116', color: 'gold' },
  { d: 'M 900 116 L 940 116', color: 'gold' },
  { d: 'M 176 246 L 236 246', color: 'olive' },
  { d: 'M 386 246 L 610 246', color: 'olive' },
  { d: 'M 750 246 L 940 246', color: 'olive' },
]

const eras = [
  { x: 16, label: 'I · INTERWAR' },
  { x: 230, label: 'II · 1939–1945' },
  { x: 580, label: 'III · COLD WAR' },
  { x: 890, label: 'IV · CONTEMPORARY' },
]

export default function DevelopmentGraph() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null)

  const selected = nodes.find((node) => node.id === selectedNode)

  return (
    <section id="development-graph" className="development-section">
      <div className="development-container">
        <div className="development-heading">
          <div className="development-intro">
            <span className="eyebrow">TECHNICAL LINEAGE</span>
            <h2>Development Graph Preview</h2>
            <p>
              Tracing chassis inheritance, suspension architecture, and
              armoured vehicle development across ten decades of German
              engineering.
            </p>
          </div>

          <div className="graph-legend">
            <span>
              <i className="legend-line legend-gold" />
              Main Battle Tank Spine
            </span>
            <span>
              <i className="legend-line legend-olive" />
              Mechanized Infantry Branch
            </span>
          </div>
        </div>

        <div className="graph-plate">
          <div className="graph-scroll">
            <svg
              viewBox="0 0 1120 340"
              className="lineage-svg"
              role="group"
              aria-label="Illustrative German armoured vehicle development graph, 1929 to 2021. Select a vehicle node to read its note."
            >
              {eras.slice(1).map((era) => (
                <line
                  key={era.label}
                  x1={era.x}
                  y1="16"
                  x2={era.x}
                  y2="324"
                  className="era-guide"
                />
              ))}

              {eras.map((era) => (
                <text
                  key={era.label}
                  x={era.x}
                  y="24"
                  className="era-label"
                >
                  {era.label}
                </text>
              ))}

              {connectors.map((connector, index) => (
                <path
                  key={index}
                  d={connector.d}
                  className={`graph-connector connector-${connector.color}`}
                />
              ))}

              {nodes.map((node) => (
                <g
                  key={node.id}
                  className={`graph-node node-${node.color} ${
                    node.featured ? 'node-featured' : ''
                  } ${selectedNode === node.id ? 'node-selected' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.name}: select to inspect note`}
                  aria-pressed={selectedNode === node.id}
                  onClick={() => setSelectedNode(node.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setSelectedNode(node.id)
                    }
                  }}
                >
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={node.h}
                    rx="2"
                  />
                  <text
                    x={node.x + 12}
                    y={node.y + 21}
                    className="node-year"
                  >
                    {node.year}
                  </text>
                  <text
                    x={node.x + 12}
                    y={node.y + 42}
                    className="node-name"
                  >
                    {node.name}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="graph-annotation">
            <p aria-live="polite">
              {selected
                ? selected.note
                : 'SELECT ANY NODE ABOVE TO INSPECT ITS HISTORICAL NOTE'}
            </p>
            <span>11 KEY NODES · 1929–2021</span>
          </div>
        </div>

        <p className="graph-disclaimer">
          Illustrative preview only. Connections and dates are subject to
          historical source verification.
        </p>
      </div>
    </section>
  )
}
