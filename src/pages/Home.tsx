
import './Home.css'
import PeriodNavigation from '../components/home/PeriodNavigation'
import CataloguePreview from '../components/home/CataloguePreview'
import DevelopmentGraph from '../components/home/DevelopmentGraph'

export default function Home() {
  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-image" />

        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="hero-eyebrow">
            INSTITUTIONAL ARCHIVE / EST. MMXXIV
          </p>

          <h1>
            PANZER
            <br />
            ATLAS
          </h1>

          <div className="hero-divider" />

          <p className="hero-description">
            An independent digital archive documenting the engineering,
            evolution and historical legacy of German armoured vehicles.
          </p>

          <div className="hero-actions">
            <a href="/catalogue" className="hero-primary">
              EXPLORE THE COLLECTION
            </a>

            <a href="/lineage" className="hero-secondary">
              VIEW DEVELOPMENT LINEAGE
            </a>
          </div>
        </div>

        <div className="hero-index">
          <span>ARCHIVE INDEX</span>
          <span>001 — 2026</span>
        </div>
      </section>

<section id="featured-dossier" className="featured-section">
  <div className="section-heading">
    <p className="hero-eyebrow">01 / COLLECTION HIGHLIGHT</p>
    <h2>Featured Archival Vehicle</h2>
    <p>Selected from the historical vehicle registry</p>
  </div>

  <div className="featured-grid">
    <div className="featured-image">
      <img
        src="https://lh3.googleusercontent.com/aida/ALJJyrBUatf5wQqBwp4FcrTV4JwfNFkMuR1XS4L50LXxS1nBpjvWAZmLSK9ZJ1wNNnk5WASjqFQULTh6KmgN6S46k_4Skglt8jtk9OdgeP40gstP0GzWF-RsTNrIwIaPvxusibBHZou_y_8jhzwfQj0RjD9E02o7MsJrvKu0b28wIaSktU6JrhqIchSSXETmDpo_NwgMEQteeHOfSkLt9ST3-QZir1ELF8ifSM77RqqZ5QRMOkMV-KshgMqr_62oVCUX4g"
        alt="Archival-style image of a Tiger I heavy tank"
      />
      <span className="image-caption">ARCHIVAL COLLECTION / 1943</span>
    </div>

    <div className="featured-details">
      <p className="featured-label">HEAVY TANK / SECOND WORLD WAR</p>
      <h3>Pz.Kpfw. VI Tiger Ausf. E</h3>

      <p className="featured-description">
        The Tiger I represents a significant chapter in German armoured
        vehicle engineering during the Second World War. Its development
        brought together heavy armour, a powerful main armament and
        substantial mechanical complexity.
      </p>

      <div className="featured-metadata">
        <div>
          <span>DEVELOPMENT</span>
          <strong>1937–1942</strong>
        </div>
        <div>
          <span>MANUFACTURER</span>
          <strong>Henschel</strong>
        </div>
        <div>
          <span>PRODUCTION</span>
          <strong>1942–1944</strong>
        </div>
      </div>

      <a href="/equipment/tiger-i" className="featured-link">
        EXPLORE VEHICLE DOSSIER →
      </a>
    </div>
  </div>
</section>
<PeriodNavigation />
<CataloguePreview />
<DevelopmentGraph />
    </main>
  )
}
