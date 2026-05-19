import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = ['Beranda', 'Tentang', 'Skills', 'Proyek', 'Kontak']

  const scrollTo = (section) => {
    const id = section.toLowerCase()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className="fixed top-0 w-full z-50 bg-netflix-black bg-opacity-95 border-b border-netflix-red border-opacity-30">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span
          className="text-netflix-red font-sans text-2xl tracking-widest cursor-pointer"
          onClick={() => scrollTo('beranda')}
        >
          RISWANDA
        </span>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                className="font-body text-sm text-gray-300 hover:text-netflix-red transition-colors duration-200 tracking-wide"
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-netflix-dark border-t border-gray-800">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="block w-full text-left px-6 py-3 font-body text-sm text-gray-300 hover:text-netflix-red hover:bg-netflix-card transition-colors duration-200"
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar
