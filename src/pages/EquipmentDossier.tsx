import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Shield, CalendarDays, Factory, MapPin } from 'lucide-react'
import './EquipmentDossier.css'
import HistoricalOverview from '../components/dossier/HistoricalOverview'
import TechnicalSpecifications from '../components/dossier/TechnicalSpecifications'
import ArmourProfile from '../components/dossier/ArmourProfile'
import ProductionHistory from '../components/dossier/ProductionHistory'
import ArchivalPlateGallery from '../components/dossier/ArchivalPlateGallery'
import SourcesAndReferences from '../components/dossier/SourcesAndReferences'
import RelatedVehicles from '../components/dossier/RelatedVehicles'

const vehicleData: Record<string, {
  designation: string
  alternateName: string
  classification: string
  status: string
  development: string
  manufacturer: string
  country: string
  service: string
  production: string
}> = {
  'tiger-i': {
    designation: 'Panzerkampfwagen VI Tiger Ausf. E',
    alternateName: 'Sd.Kfz. 181',
    classification: 'HEAVY TANK',
    status: 'SERIES PRODUCTION',
    development: '1937–1942',
    manufacturer: 'Henschel',
    country: 'Germany',
    service: '1942',
    production: '1942–1945',
  },
}

export default function EquipmentDossier() {
  const { slug } = useParams()
  const vehicle = slug ? vehicleData[slug] : undefined

  if (!vehicle) {
    return (
      <main className="dossier-page">
        <div className="dossier-container">
          <Link to="/catalogue" className="dossier-back">
            <ArrowLeft size={15} /> RETURN TO CATALOGUE
          </Link>
          <p className="eyebrow">PANZER ATLAS / EQUIPMENT DOSSIER</p>
          <h1>{slug?.replaceAll('-', ' ').toUpperCase()}</h1>
          <p className="dossier-placeholder">
            Documentation for this vehicle is being assembled.
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="dossier-page">
      <div className="dossier-container">

        <Link to="/catalogue" className="dossier-back">
          <ArrowLeft size={15} /> RETURN TO CATALOGUE
        </Link>

        <section className="dossier-identity">
          <div className="dossier-identity-top">
            <p className="eyebrow">PANZER ATLAS / EQUIPMENT DOSSIER / 001</p>

            <div className="dossier-tags">
              <span>{vehicle.status}</span>
              <span>{vehicle.classification}</span>
            </div>
          </div>

          <h1>{vehicle.designation}</h1>
          <p className="dossier-alternate">{vehicle.alternateName}</p>

          <div className="dossier-register">
            <div>
              <CalendarDays />
              <span>DEVELOPMENT PERIOD</span>
              <strong>{vehicle.development}</strong>
            </div>

            <div>
              <Factory />
              <span>MANUFACTURER</span>
              <strong>{vehicle.manufacturer}</strong>
            </div>

            <div>
              <MapPin />
              <span>COUNTRY OF ORIGIN</span>
              <strong>{vehicle.country}</strong>
            </div>

            <div>
              <Shield />
              <span>SERVICE INTRODUCTION</span>
              <strong>{vehicle.service}</strong>
            </div>

            <div>
              <CalendarDays />
              <span>PRODUCTION PERIOD</span>
              <strong>{vehicle.production}</strong>
            </div>
          </div>

          <div className="dossier-hero-image">
            <div className="image-placeholder">
              <span>ARCHIVAL PLATE</span>
              <p>Vehicle photograph will be added after image verification.</p>
            </div>
            <p className="image-caption">
              FIG. 001 — {vehicle.designation.toUpperCase()}
            </p>
          </div>
        </section>
<HistoricalOverview />
<TechnicalSpecifications />
<ArmourProfile />
<ProductionHistory />
<ArchivalPlateGallery plates={[]} />
<SourcesAndReferences sources={[]} />
<RelatedVehicles relationships={[]} />
      </div>
    </main>
  )
}
