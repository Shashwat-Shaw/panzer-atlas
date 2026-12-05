import { Link } from 'react-router-dom'
import './CataloguePreview.css'

const vehicles = [
  {
    name: 'Leopard 2A7V',
    slug: 'leopard-2a7v',
    inventory: 'INV-2021-BW07 · ERA IV',
    description:
      'Upgraded Bundeswehr main battle tank integrating third-generation ATTICA thermal optics, auxiliary power unit, and the high-pressure 120 mm L/55A1 smoothbore cannon.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDyrXxEdbwuCFyvJ4rnHn2Ms7jYV5W_m5R14u2Enk07lMHHAdTIjIceM0_ai_wqvdJE0jZkmU_VZeiN1k0UF8hUvSapDMMG9zyrl-Uwid5J2Zjx4bJXHyEcwVrJGTjcZFixUwEbnWi_ZeMXy4FZPDnr6s9aLpRspPboJYUKfr4FH2TEI4fPNU17LxY7GxU0lPdjg5k7g0DO0vbTW3IBu1EpH7VHSF2RJex9kgB-TtfqhiacKIbH5XofsY_I6T0',
    alt: 'Leopard 2A7V main battle tank in a museum hangar',
    specifications: '66.5 t · 1,500 PS · 120 mm L/55A1',
    archive: 'HALL IV · PLATE 07',
    size: 'catalogue-card-lead',
  },
  {
    name: 'Pz.Kpfw. III Ausf. J',
    slug: 'panzer-iii-ausf-j',
    inventory: 'INV-1941-SD141 · ERA II',
    description:
      'Pioneering three-man turret ergonomics with commander cupola and internal intercom, forming the backbone of early Panzer divisions.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD_od4O46u5oZJKL0daoY2HFEHMZjlMXl375-Y83vU9OYVF6LaFETj0-WTnky1NRJ2YcIQjDNE-x8Iic9GELnS8N7_lyOvcyaOfYHjlw1Rci-2a4gtA5K_phNCH-JhZtc5m3mSIO9UyfPtUISUdAZnrIOInls_5tzKx_sH0Iz1NvBmAlz4UQY1GRO9CWsrbLZ5m9SJEuQ0IdLi6DPGfCYrJwboIpXzfM4VNWC68XDn81yN-NfE-GFKPxVc',
    alt: 'Panzerkampfwagen III Ausf. J in a museum gallery',
    specifications: '21.5 t · 300 PS · 5 cm L/60',
    archive: 'HALL II · PLATE 14',
    size: 'catalogue-card-secondary',
  },
  {
    name: 'Leopard 1A5',
    slug: 'leopard-1a5',
    inventory: 'INV-1987-BW03 · ERA III',
    description:
      'Final German upgrade of the 1965 Leopard 1 chassis, introducing the EMES 18 laser-rangefinder fire control system and 105 mm L7A3 rifled gun.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDERthZmtnkwsUdWHtk-i4A5EZ3NyYOZ54YPFmtrUrldb2UddT6hl-CB5YWHkKEOQsE_w6dCt3uctzTe750w7A0pyXYFnTPZJvcuR81YhsN_zYYVCaUt9Fi2hVbNMvzZhmXqqLowNT4OEoZ4DcT5ND7sLwKVJQhPT0EvKPsr6KQkVW8i-QKhbr2Unj1_TAApvJJWoFwB_r695o50cG-QRS6byLYa1F1i5nUiOHuVqAAG7F9yiDyuMduz3JhtWg',
    alt: 'Leopard 1A5 main battle tank',
    specifications: '42.2 t · 830 PS · 105 mm L7A3',
    archive: 'HALL III · PLATE 09',
    size: 'catalogue-card-half',
  },
  {
    name: 'Schützenpanzer Puma',
    slug: 'puma',
    inventory: 'INV-2015-BW12 · ERA IV',
    description:
      'Unmanned remote-controlled turret armed with a stabilized 30 mm MK 30-2/ABM autocannon and modular A/C-level composite protection kits.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBMP3zupEHh6e28bt4N1tUsYd6p7xMG7EBTkCE5FOtjqtPlY5W_C4NqnDtiuYi01EGPbyvDZE49CuU1G1eMOdCX1HSTW915KEOpIHbWvU2UCpUbBkiS5cSSVQy9u1NXQ3RKc47hyr-VdVugFTfKoXort7JkxO6XFV1FE4D7I9IgTt0u-1ZRfguu44Ly7ObXiY65Zr_WcQNn1CBuFQeZjZZ4iF0AyUMlXCfqF1xVQbJ0nm2BGXubzwu6WA',
    alt: 'Modern German Puma infantry fighting vehicle',
    specifications: '43.0 t · 1,088 PS · 30 mm ABM',
    archive: 'HALL IV · PLATE 12',
    size: 'catalogue-card-half',
  },
]

export default function CataloguePreview() {
  return (
    <section id="equipment-catalogue" className="catalogue-preview">
      <div className="catalogue-container">
        <div className="catalogue-heading">
          <div>
            <span className="eyebrow">SELECTED HOLDINGS</span>
            <h2>Equipment Catalogue Preview</h2>
          </div>

          <span className="catalogue-count">
            SHOWING 4 OF 30 VEHICLES
          </span>
        </div>

        <div className="catalogue-grid">
          {vehicles.map((vehicle) => (
            <Link
              key={vehicle.slug}
              to={`/equipment/${vehicle.slug}`}
              className={`catalogue-card ${vehicle.size}`}
            >
              <div className="catalogue-card-content">
                <div className="catalogue-image">
                  <img src={vehicle.image} alt={vehicle.alt} />
                </div>

                <header className="catalogue-card-header">
                  <h3>{vehicle.name}</h3>
                  <span>{vehicle.inventory}</span>
                </header>

                <p className="catalogue-description">
                  {vehicle.description}
                </p>
              </div>

              <footer className="catalogue-card-footer">
                <span>{vehicle.specifications}</span>
                <span>{vehicle.archive}</span>
              </footer>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}