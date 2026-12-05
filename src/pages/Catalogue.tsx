
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Catalogue.css'

const vehicles = [
  {
    slug: 'panther-ausf-g',
    name: 'Pz.Kpfw. V Panther Ausf. G',
    code: 'INV-1944-SD171',
    period: 'wehrmacht',
    era: 'ERA II · WEHRMACHT (1943–1945)',
    category: 'Medium Tank',
    status: 'production',
    manufacturer: 'MAN / Daimler-Benz / Henschel',
    armament: '7.5 cm KwK 42 L/70',
    weight: '44.8 t',
    engine: '700 PS Maybach HL230 P30',
    specifications: '44.8 t · 700 PS · 7.5 cm L/70',
    description:
      'Standardized medium battle tank combining an 80 mm sloped glacis with the high-velocity 7.5 cm KwK 42 L/70 cannon and overlapping Schachtellaufwerk roadwheels.',
    notes:
      'Designed in response to wartime encounters with Soviet armour, the Panther combined sloped frontal armour with a high-velocity main gun.',
    span: 'lead',
    imageLabel: 'PANTHER AUSF. G',
  },
  {
    slug: 'leopard-2a7v',
    name: 'Kampfpanzer Leopard 2A7V',
    code: 'INV-2021-BW07',
    period: 'contemporary',
    era: 'ERA IV · CONTEMPORARY',
    category: 'Main Battle Tank',
    status: 'modern',
    manufacturer: 'Krauss-Maffei Wegmann (KNDS)',
    armament: '120 mm Rh-120 L/55A1 Smoothbore',
    weight: '66.5 t',
    engine: '1,500 PS MTU MB 873 Ka-501',
    specifications: '66.5 t · 1,500 PS',
    description:
      'Modernized Bundeswehr main battle tank featuring modular passive protection, an auxiliary power unit and a 120 mm L/55A1 smoothbore gun.',
    notes:
      'A modernized Leopard 2 configuration incorporating updated protection, systems and armament.',
    span: 'wide',
    imageLabel: 'LEOPARD 2A7V',
  },
  {
    slug: 'grosstraktor',
    name: 'Großtraktor',
    code: 'INV-1929-GT01',
    period: 'interwar',
    era: 'ERA I · INTERWAR',
    category: 'Medium Tank',
    status: 'prototype',
    manufacturer: 'Krupp / Rheinmetall / Daimler-Benz',
    armament: '7.5 cm KwK L/24',
    weight: '16.4 t',
    engine: '250 PS BMW Va 6-Cylinder',
    specifications: '16.4 t · 250 PS',
    description:
      'Interwar experimental chassis associated with Germany’s clandestine armoured vehicle development and trials at Kama.',
    notes:
      'The Großtraktor programme involved experimental vehicles developed by multiple German firms during the interwar period.',
    span: 'narrow',
    imageLabel: 'GROSSTRAKTOR',
  },
  {
    slug: 'tiger-i',
    name: 'Pz.Kpfw. VI Tiger Ausf. E',
    code: 'INV-1942-SD181',
    period: 'wehrmacht',
    era: 'ERA II · WEHRMACHT (1942–1944)',
    category: 'Heavy Tank',
    status: 'production',
    manufacturer: 'Henschel & Sohn',
    armament: '8.8 cm KwK 36 L/56',
    weight: '57.0 t',
    engine: '700 PS Maybach HL230 P45',
    specifications: '57.0 t · 700 PS · 8.8 cm L/56',
    description:
      'Heavy tank combining substantial armour with the 8.8 cm KwK 36 L/56 gun and interleaved roadwheel suspension.',
    notes:
      'The Tiger I was developed as a heavy tank and entered service during the Second World War.',
    span: 'half',
    imageLabel: 'TIGER I',
  },
  {
    slug: 'sturmgschutz-iii-ausf-g',
    name: 'Sturmgeschütz III Ausf. G',
    code: 'INV-1942-SD142',
    period: 'wehrmacht',
    era: 'ERA II · WEHRMACHT (1942–1945)',
    category: 'Assault Gun',
    status: 'production',
    manufacturer: 'Alkett',
    armament: '7.5 cm StuK 40 L/48',
    weight: '23.9 t',
    engine: '300 PS Maybach HL120 TRM',
    specifications: '23.9 t · 300 PS · 7.5 cm L/48',
    description:
      'Low-silhouette casemate assault gun based on the Pz.Kpfw. III chassis, mounting the 7.5 cm StuK 40 L/48.',
    notes:
      'The StuG III developed from an infantry-support vehicle concept into an important anti-armour platform.',
    span: 'half',
    imageLabel: 'STURMGESCHÜTZ III',
  },
  {
    slug: 'panzer-iii-ausf-j',
    name: 'Pz.Kpfw. III Ausf. J',
    code: 'INV-1941-SD141',
    period: 'wehrmacht',
    era: 'ERA II · WEHRMACHT (1941–1942)',
    category: 'Medium Tank',
    status: 'production',
    manufacturer: 'Daimler-Benz / MAN / Henschel',
    armament: '5 cm KwK 39 L/60',
    weight: '21.5 t',
    engine: '300 PS Maybach HL120 TRM',
    specifications: '21.5 t · 300 PS',
    description:
      'Up-armoured Panzer III variant associated with the 5 cm KwK 39 L/60 gun and torsion-bar suspension.',
    notes:
      'The Panzer III was designed around a three-man turret crew arrangement, separating commander, gunner and loader roles.',
    span: 'narrow',
    imageLabel: 'PANZER III AUSF. J',
  },
  {
    slug: 'leopard-1a5',
    name: 'Kampfpanzer Leopard 1A5',
    code: 'INV-1987-BW03',
    period: 'coldwar',
    era: 'ERA III · COLD WAR',
    category: 'Main Battle Tank',
    status: 'production',
    manufacturer: 'Krauss-Maffei',
    armament: '105 mm L7A3 Rifled Gun',
    weight: '42.2 t',
    engine: '830 PS MTU MB 838 CaM-500',
    specifications: '42.2 t · 830 PS · 105 mm L7A3',
    description:
      'Cold War main battle tank upgraded with an improved fire-control system and 105 mm L7A3 armament.',
    notes:
      'The Leopard 1A5 was a later upgrade of the Leopard 1 family.',
    span: 'wide',
    imageLabel: 'LEOPARD 1A5',
  },
  {
    slug: 'puma',
    name: 'Schützenpanzer Puma',
    code: 'INV-2015-BW12',
    period: 'contemporary',
    era: 'ERA IV · CONTEMPORARY',
    category: 'Infantry Fighting Vehicle',
    status: 'modern',
    manufacturer: 'PSM (KMW / Rheinmetall)',
    armament: '30 mm MK 30-2/ABM Autocannon',
    weight: '43.0 t',
    engine: '1,088 PS MTU V10 892',
    specifications: '43.0 t · 1,088 PS · 30 mm ABM',
    description:
      'Tracked infantry fighting vehicle with an unmanned turret and modular protection configurations.',
    notes:
      'The Puma was developed for the mechanized infantry role in the Bundeswehr.',
    span: 'half',
    imageLabel: 'SCHÜTZENPANZER PUMA',
  },
  {
    slug: 'gtk-boxer',
    name: 'GTK Boxer (A2)',
    code: 'INV-2009-BW04',
    period: 'contemporary',
    era: 'ERA IV · CONTEMPORARY',
    category: 'Wheeled Armoured',
    status: 'modern',
    manufacturer: 'ARTEC (KNDS / Rheinmetall)',
    armament: 'FLW 200 / 30 mm Mission Module',
    weight: '36.5 t',
    engine: '720 PS MTU 8V 199 TE20',
    specifications: '36.5 t · 720 PS · 8×8 AWD',
    description:
      'Modular 8×8 wheeled armoured vehicle separating its common drive module from mission-specific modules.',
    notes:
      'The Boxer is a multinational modular armoured vehicle programme.',
    span: 'half',
    imageLabel: 'GTK BOXER',
  },
]

const periods = [
  { id: 'all', label: 'All Periods (1919–2026)' },
  { id: 'interwar', label: 'I · Interwar (1919–1938)' },
  { id: 'wehrmacht', label: 'II · Wehrmacht (1939–1945)' },
  { id: 'coldwar', label: 'III · Cold War (1956–1989)' },
  { id: 'contemporary', label: 'IV · Contemporary (1990–2026)' },
]

const categories = [
  'Medium Tank',
  'Heavy Tank',
  'Main Battle Tank',
  'Assault Gun',
  'Infantry Fighting Vehicle',
  'Wheeled Armoured',
]

export default function Catalogue() {
  const [period, setPeriod] = useState('all')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [status, setStatus] = useState('all')

  const filteredVehicles = vehicles.filter((vehicle) => {
    const searchText = [
      vehicle.name,
      vehicle.code,
      vehicle.manufacturer,
      vehicle.category,
      vehicle.notes,
    ]
      .join(' ')
      .toLowerCase()

    return (
      (period === 'all' || vehicle.period === period) &&
      (category === 'all' || vehicle.category === category) &&
      (status === 'all' || vehicle.status === status) &&
      searchText.includes(search.trim().toLowerCase())
    )
  })

  const hasFilters =
    period !== 'all' ||
    category !== 'all' ||
    status !== 'all' ||
    search !== ''

  function resetFilters() {
    setPeriod('all')
    setSearch('')
    setCategory('all')
    setStatus('all')
  }

  return (
    <main id="catalogue-top" className="catalogue-page">
      <section className="catalogue-intro">
        <div className="catalogue-page-container intro-grid">
          <div className="catalogue-intro-copy">
            <span className="eyebrow">
              PERMANENT HOLDINGS · INVENTORY REGISTER
            </span>
            <h1>Equipment Catalogue</h1>
            <p>
              Systematic technical index of German armoured fighting
              vehicles from 1919 to the present. Filter by historical
              period, vehicle category, or classification to inspect
              individual equipment records.
            </p>
          </div>

          <aside className="classification-key">
            <span className="eyebrow">CLASSIFICATION KEY</span>
            <div>
              <span className="status-tag prototype">PROTOTYPE</span>
              <p>Experimental & trials chassis</p>
            </div>
            <div>
              <span className="status-tag production">PRODUCTION</span>
              <p>Historical series vehicles</p>
            </div>
            <div>
              <span className="status-tag modern">MODERN PLATFORM</span>
              <p>Contemporary Bundeswehr</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="catalogue-filters" aria-label="Catalogue filters">
        <div className="catalogue-page-container filter-container">
          <div className="period-tabs" role="tablist" aria-label="Filter by historical period">
            {periods.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={period === item.id}
                className={period === item.id ? 'period-tab active' : 'period-tab'}
                onClick={() => setPeriod(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="filter-controls">
            <div className="filter-field search-field">
              <label htmlFor="catalogue-search">
                SEARCH DESIGNATION OR ARCHIVE CODE
              </label>
              <input
                id="catalogue-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="e.g. Panther, Sd.Kfz. 181, Leopard 2A7V..."
              />
            </div>

            <div className="filter-field">
              <label htmlFor="filter-category">VEHICLE CATEGORY</label>
              <select
                id="filter-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="all">All Categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="filter-status">
                CLASSIFICATION & SERVICE ERA
              </label>
              <select
                id="filter-status"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                <option value="all">All Classifications</option>
                <option value="prototype">Prototype</option>
                <option value="production">Series Production</option>
                <option value="modern">Modern Platform</option>
              </select>
            </div>
          </div>

          <div className="filter-summary">
            <div>
              <strong>
                SHOWING {filteredVehicles.length} OF {vehicles.length} LOADED SAMPLE RECORDS
              </strong>
              <span>INITIAL COLLECTION TARGET: 30 VEHICLES</span>
            </div>

            {hasFilters && (
              <button type="button" className="reset-filters" onClick={resetFilters}>
                RESET ALL FILTERS
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="catalogue-listing">
        <div className="catalogue-page-container">
          {filteredVehicles.length > 0 ? (
            <div className="catalogue-results-grid">
              {filteredVehicles.map((vehicle) => (
                <article
                  key={vehicle.slug}
                  className={`catalogue-record record-${vehicle.span}`}
                >
                  <div className="record-image-placeholder">
                    <span>IMAGE / PENDING VERIFIED MEDIA</span>
                    <strong>{vehicle.imageLabel}</strong>
                  </div>

                  <div className="record-content">
                    <div className="record-topline">
                      <span className={`status-tag ${vehicle.status}`}>
                        {vehicle.status === 'modern'
                          ? 'MODERN PLATFORM'
                          : vehicle.status === 'prototype'
                            ? 'PROTOTYPE'
                            : 'SERIES PRODUCTION'}
                      </span>
                      <span className="record-code">{vehicle.code}</span>
                    </div>

                    <h2>{vehicle.name}</h2>
                    <p className="record-manufacturer">
                      {vehicle.manufacturer} · {vehicle.category}
                    </p>
                    <p className="record-description">
                      {vehicle.description}
                    </p>

                    <div className="record-technical">
                      <span>{vehicle.weight}</span>
                      <span>{vehicle.engine}</span>
                      <span>{vehicle.armament}</span>
                    </div>
                  </div>

                  <footer className="record-footer">
                    <span>{vehicle.specifications}</span>
                    <Link to={`/equipment/${vehicle.slug}`}>
                      OPEN DOSSIER <span aria-hidden="true">→</span>
                    </Link>
                  </footer>
                </article>
              ))}
            </div>
          ) : (
            <div className="catalogue-empty">
              <span className="eyebrow">NO MATCHING ARCHIVAL RECORDS</span>
              <h2>No vehicles match the selected criteria</h2>
              <p>
                Adjust the historical period, category, or search
                designation to restore entries from the collection.
              </p>
              <button type="button" onClick={resetFilters}>
                SHOW ALL RECORDS
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
