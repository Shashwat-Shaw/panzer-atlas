
import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Home from './pages/Home'
import Footer from './components/layout/Footer'
import Catalogue from './pages/Catalogue'
import EquipmentDossier from './pages/EquipmentDossier'

function SectionPage({ title }: { title: string }) {
  return (
    <main className="page-content">
      <p className="eyebrow">PANZER ATLAS / HISTORICAL ARCHIVE</p>
      <h1>{title}</h1>
      <p className="page-description">
        This section is currently under development.
      </p>
    </main>
  )
}

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/equipment/:slug" element={<EquipmentDossier />} />
        <Route path="/lineage" element={<SectionPage title="Development Lineage" />} />
        <Route path="/archive" element={<SectionPage title="Archival Documents" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  )
}
