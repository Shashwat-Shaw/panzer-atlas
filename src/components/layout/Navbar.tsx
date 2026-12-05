
import { NavLink } from 'react-router-dom'
import { Shield, Menu } from 'lucide-react'
import './Navbar.css'

const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Catalogue', path: '/catalogue' },
  { label: 'Lineage', path: '/lineage' },
  { label: 'Archive', path: '/archive' },
]

export default function Navbar() {
  return (
    <header className="site-header">
      <NavLink to="/" className="brand">
        <Shield size={25} strokeWidth={1.5} />
        <span>PANZER ATLAS</span>
      </NavLink>

      <nav className="main-nav">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button className="menu-button" aria-label="Open navigation">
        <Menu size={22} />
      </button>
    </header>
  )
}
