
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-about">
            <Link to="/" className="footer-brand">
              PANZER ATLAS
            </Link>
            <p>
              Digital Military Technology Museum & Technical Archive.
              Preserving historical engineering documentation for
              scholarly research and public education.
            </p>
          </div>

          <div className="footer-links">
            <span className="footer-heading">EXHIBITION HALLS</span>
            <Link to="/#featured-dossier">Featured Dossier</Link>
            <Link to="/#period-navigation">Chronological Index</Link>
            <Link to="/#equipment-catalogue">Equipment Catalogue</Link>
            <Link to="/lineage">Development Lineage</Link>
            <Link to="/archive">Archival Documents</Link>
          </div>

          <div className="footer-research">
            <span className="footer-heading">RESEARCH DESK</span>
            <span>Digital Historical & Technical Archive</span>
            <span>Project Reference: PA-DE-2026-V1</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 PANZER ATLAS · DEUTSCHES PANZERARCHIV
          </span>
          <span>HISTORICAL & TECHNICAL DOCUMENTATION</span>
        </div>
      </div>
    </footer>
  )
}
