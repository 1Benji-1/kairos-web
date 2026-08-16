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
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()
  const [activeSection, setActiveSection] = useState(hash || '')

  useEffect(() => {
    const handleTransparency = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleTransparency)
    handleTransparency()
    return () => window.removeEventListener('scroll', handleTransparency)
  }, [pathname])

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

  const isTransparent = pathname === '/' && !scrolled && !open

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        isTransparent
          ? 'bg-transparent border-b border-transparent'
          : 'bg-surface/95 backdrop-blur-md border-b border-outline-variant/20 shadow-sm'
      }`}
    >
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-3.5 md:py-4 max-w-container-max mx-auto relative">

        {/* MÓVIL: Botón Hamburguesa (Izquierda) */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setOpen((v) => !v)}
            className={`p-2 transition-colors duration-300 ${isTransparent ? 'text-white' : 'text-tertiary'}`}
            aria-label="Abrir menú"
          >
            <span className="material-symbols-outlined text-2xl">
              {open ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* DESKTOP: Logo (Izquierda) */}
        <Link
          to="/"
          className={`hidden md:block font-headline-md text-headline-md tracking-[0.2em] transition-colors duration-300 ${
            isTransparent ? 'text-white' : 'text-tertiary'
          }`}
        >
          KAIROS
        </Link>

        {/* MÓVIL: Logo KAIROS (Centrado Absoluto) */}
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className={`md:hidden font-headline-md text-lg tracking-[0.25em] font-medium transition-colors duration-300 absolute left-1/2 -translate-x-1/2 ${
            isTransparent ? 'text-white' : 'text-tertiary'
          }`}
        >
          KAIROS
        </Link>

        {/* DESKTOP: Enlaces (Centro) */}
        <div
          className={`hidden md:flex items-center gap-gutter font-label-sm text-label-sm tracking-widest transition-colors duration-300 ${
            isTransparent ? 'text-white/90' : 'text-tertiary/80'
          }`}
        >
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={
                isActive(link.to)
                  ? "text-secondary font-bold relative after:content-[''] after:absolute after:-bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-secondary after:rounded-full"
                  : `${isTransparent ? 'hover:text-white' : 'hover:text-secondary'} transition-colors duration-300`
              }
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* DERECHA: Botón Desktop / Ícono Teléfono Móvil */}
        <div className="flex items-center">
          <Link
            to="/#contacto"
            className={`hidden md:inline-block px-6 py-3 rounded font-label-sm text-label-sm tracking-widest transition-colors duration-300 ${
              isTransparent
                ? 'bg-white/10 border border-white text-white hover:bg-white/20 backdrop-blur-sm'
                : 'bg-tertiary text-on-tertiary hover:bg-tertiary/90'
            }`}
          >
            Agendar Cita
          </Link>

          {/* MÓVIL: Ícono Teléfono */}
          <a
            href="/#contacto"
            onClick={() => setOpen(false)}
            className={`md:hidden p-2 transition-colors duration-300 ${
              isTransparent ? 'text-white' : 'text-tertiary'
            }`}
            aria-label="Contactar"
          >
            <span className="material-symbols-outlined text-2xl">mail</span>
          </a>
        </div>
      </div>

      {/* Menú Desplegable Móvil */}
      {open && (
        <div className="md:hidden bg-surface border-b border-outline-variant/30 px-margin-mobile py-6 flex flex-col gap-5 font-label-sm text-label-sm tracking-widest text-tertiary text-center shadow-lg">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setOpen(false)}
              className={`py-1 text-sm ${
                isActive(link.to) ? 'text-secondary font-bold' : 'hover:text-secondary'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/#contacto"
            onClick={() => setOpen(false)}
            className="bg-secondary text-white py-3.5 rounded-lg text-center font-label-sm tracking-widest text-xs uppercase mt-2 shadow-md"
          >
            Agendar Cita
          </Link>
        </div>
      )}
    </nav>
  )
}
