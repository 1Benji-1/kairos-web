import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { label: 'Inicio', to: '/' },
  { label: 'Paquetes', to: '/#paquetes' },
  { label: 'Sobre Daniela', to: '/#sobre-daniela' },
  { label: 'Contacto', to: '/#contacto' },
  { label: 'Preguntas Frecuentes', to: '/faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()
  const [activeSection, setActiveSection] = useState(hash || '')

  useEffect(() => {
    if (pathname !== '/') return

    const handleScroll = () => {
      const sections = ['inicio', 'paquetes', 'sobre-daniela', 'contacto']
      let currentSection = ''

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= window.innerHeight / 3) {
            currentSection = `#${section}`
          }
        }
      }

      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [pathname])

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('')
    } else if (hash) {
      setActiveSection(hash)
    }
  }, [pathname, hash])

  function isActive(linkTo) {
    if (linkTo === '/faq') return pathname === '/faq'

    if (pathname === '/') {
      if (linkTo === '/') return activeSection === '' || activeSection === '#inicio'
      return `/${activeSection}` === linkTo
    }
    return false
  }

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
        <Link to="/" className="font-headline-md text-headline-md tracking-[0.2em] text-tertiary">
          KAIROS
        </Link>
        <div className="hidden md:flex items-center gap-gutter font-label-sm text-label-sm tracking-widest text-tertiary/80">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={
                isActive(link.to)
                  ? "text-secondary font-bold relative after:content-[''] after:absolute after:-bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-secondary after:rounded-full"
                  : 'hover:text-secondary transition-colors duration-300'
              }
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          to="/#contacto"
          className="hidden md:inline-block bg-tertiary text-on-tertiary px-6 py-3 rounded font-label-sm text-label-sm tracking-widest hover:bg-tertiary/90 transition-colors duration-300"
        >
          Agendar Cita
        </Link>
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-tertiary p-2"
          aria-label="Abrir menú"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>

      {/* Menú Móvil */}
      {open && (
        <div className="md:hidden bg-surface border-b border-outline-variant/30 px-margin-mobile py-4 flex flex-col gap-4 font-label-sm text-label-sm tracking-widest text-tertiary">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setOpen(false)}
              className={isActive(link.to) ? 'text-secondary font-bold py-1' : 'hover:text-secondary py-1'}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/#contacto"
            onClick={() => setOpen(false)}
            className="bg-tertiary text-on-tertiary px-4 py-3 rounded text-center font-label-sm tracking-widest mt-2"
          >
            Agendar Cita
          </Link>
        </div>
      )}
    </nav>
  )
}
