
import { useState } from 'react'
import './PeriodNavigation.css'

const periods = [
  {
    id: 'interwar',
    tab: 'I · Interwar (1919–1938)',
    label: 'ERA I · VERSAILLES TO PANZERTRUPPE',
    title: 'Clandestine Tractors & Training Chassis',
    description:
      'Prohibited from fielding armoured fighting vehicles under the 1919 Treaty of Versailles, the Reichswehr conducted secret trials under agricultural cover names before standardizing the Panzerkampfwagen I–IV family.',
    plates: '24 ARCHIVAL PLATES',
    archive: 'KAMA PROVING ARCHIVE',
    vehicles: [
      ['Großtraktor (Krupp / Rheinmetall)', '1929', '7.5 cm KwK L/24', '16.4 t'],
      ['Pz.Kpfw. I Ausf. A (Sd.Kfz. 101)', '1934', '2 × 7.92 mm MG 13', '5.4 t'],
      ['Pz.Kpfw. II Ausf. C (Sd.Kfz. 121)', '1938', '2 cm KwK 30 L/55', '8.9 t'],
    ],
  },
  {
    id: 'ww2',
    tab: 'II · Wehrmacht (1939–1945)',
    label: 'ERA II · MASS PRODUCTION & HEAVY ARMOUR',
    title: 'Sloped Ballistics & Heavy Breakthrough Chassis',
    description:
      'Rapid wartime escalation drove the transition to high-velocity armament, sloped glacis armour, and specialized tank destroyers such as the Sturmgeschütz and Jagdpanzer.',
    plates: '68 ARCHIVAL PLATES',
    archive: 'WAFFENPRÜFAMT 6',
    vehicles: [
      ['Pz.Kpfw. IV Ausf. H (Sd.Kfz. 161/2)', '1943', '7.5 cm KwK 40 L/48', '25.0 t'],
      ['Pz.Kpfw. V Panther Ausf. G', '1944', '7.5 cm KwK 42 L/70', '44.8 t'],
      ['Pz.Kpfw. VI Tiger II (Ausf. B)', '1944', '8.8 cm KwK 43 L/71', '69.8 t'],
    ],
  },
  {
    id: 'coldwar',
    tab: 'III · Cold War (1956–1989)',
    label: 'ERA III · BUNDESWEHR REARMAMENT',
    title: 'Mobility Doctrine & Composite Armour',
    description:
      'Post-1956 German engineering prioritized power-to-weight mobility and fire-control accuracy in the Leopard 1, culminating in the Leopard 2 and its 120 mm smoothbore armament.',
    plates: '34 ARCHIVAL PLATES',
    archive: 'KRAUSS-MAFFEI ARCHIVE',
    vehicles: [
      ['Kampfpanzer Leopard 1', '1965', '105 mm L7A3', '40.0 t'],
      ['Schützenpanzer Marder 1A3', '1971', '20 mm MK 20 Rh 202', '33.5 t'],
      ['Kampfpanzer Leopard 2A4', '1985', '120 mm Rh-120 L/44', '55.2 t'],
    ],
  },
  {
    id: 'contemporary',
    tab: 'IV · Contemporary (1990–2026)',
    label: 'ERA IV · MODULAR DIGITAL PLATFORMS',
    title: 'Networked Fire Control & Modular Protection',
    description:
      'Modern German armoured development emphasizes modular protection, programmable ammunition, digital fire control, and networked systems across tracked and wheeled fleets.',
    plates: '22 ARCHIVAL PLATES',
    archive: 'KMW / RHEINMETALL',
    vehicles: [
      ['GTK Boxer (A2)', '2009', 'FLW 200 / 30 mm', '36.5 t'],
      ['Schützenpanzer Puma VJTF', '2015', '30 mm MK 30-2/ABM', '43.0 t'],
      ['Kampfpanzer Leopard 2A7V', '2021', '120 mm Rh-120 L/55A1', '66.5 t'],
    ],
  },
]

export default function PeriodNavigation() {
  const [activePeriod, setActivePeriod] = useState('interwar')

  const period = periods.find((item) => item.id === activePeriod)!

  return (
    <section id="period-navigation" className="period-section">
      <div className="period-container">
        <div className="period-heading">
          <div>
            <span className="eyebrow">CHRONOLOGICAL INDEX</span>
            <h2>Historical Period Navigation</h2>
          </div>
          <span className="period-instruction">
            SELECT ERA TO INSPECT DOCTRINE & PLATFORMS
          </span>
        </div>

        <div className="period-tabs" role="tablist" aria-label="Historical periods">
          {periods.map((item) => (
            <button
              key={item.id}
              id={`tab-${item.id}`}
              role="tab"
              aria-selected={activePeriod === item.id}
              aria-controls={`panel-${item.id}`}
              className={activePeriod === item.id ? 'period-tab active' : 'period-tab'}
              onClick={() => setActivePeriod(item.id)}
            >
              {item.tab}
            </button>
          ))}
        </div>

        <div
          id={`panel-${period.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${period.id}`}
          className="period-panel"
        >
          <div className="period-description">
            <span className="eyebrow">{period.label}</span>
            <h3>{period.title}</h3>
            <p>{period.description}</p>

            <div className="period-tags">
              <span>{period.plates}</span>
              <span>{period.archive}</span>
            </div>
          </div>

          <div className="period-table-wrapper">
            <table className="period-table">
              <thead>
                <tr>
                  <th>Platform</th>
                  <th>Year</th>
                  <th>Armament</th>
                  <th>Weight</th>
                </tr>
              </thead>
              <tbody>
                {period.vehicles.map((vehicle) => (
                  <tr key={vehicle[0]}>
                    <td>{vehicle[0]}</td>
                    <td className="mono">{vehicle[1]}</td>
                    <td className="mono">{vehicle[2]}</td>
                    <td className="mono weight-cell">{vehicle[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
