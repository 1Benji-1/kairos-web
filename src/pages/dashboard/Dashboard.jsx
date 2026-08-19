import { useState } from 'react'
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import PackagesManager from './PackagesManager'
import PackageForm from './PackageForm'
import FaqManager from './FaqManager'
import FaqForm from './FaqForm'
import ContactsManager from './ContactsManager'

export default function Dashboard() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/login')
  }

  const isActive = (path) => pathname === path || (path !== '/dashboard' && pathname.startsWith(path))

  const menuItems = [
    { name: 'Resumen', path: '/dashboard', icon: 'grid_view' },
    { name: 'Propuestas', path: '/dashboard/paquetes', icon: 'diamond' },
    { name: 'Mensajes', path: '/dashboard/contactos', icon: 'mail' },
    { name: 'Preguntas (FAQ)', path: '/dashboard/faqs', icon: 'help_center' },
  ]

  return (
    <div className="min-h-screen bg-surface-container-low flex flex-col md:flex-row">
      {/* Barra Superior Móvil */}
      <header className="md:hidden flex items-center justify-between bg-white px-5 py-4 border-b border-outline-variant/20 fixed top-0 left-0 right-0 z-30 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1 text-tertiary focus:outline-none"
            aria-label="Abrir menú"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
          <span className="font-headline-md text-lg tracking-[0.2em] text-tertiary">KAIROS</span>
        </div>
        <button 
          onClick={handleLogout} 
          className="text-error font-label-sm text-xs uppercase tracking-widest flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-[18px]">logout</span>
        </button>
      </header>

      {/* Menú Desplegable Móvil (Drawer Overlay) */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 md:hidden backdrop-blur-xs" 
          onClick={() => setMobileMenuOpen(false)}
        >
          <div 
            className="w-64 bg-white h-full p-6 shadow-xl flex flex-col" 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pb-6 border-b border-outline-variant/20 mb-6">
              <span className="font-headline-md text-xl tracking-[0.2em] text-tertiary">KAIROS</span>
              <span className="block font-label-sm text-[10px] tracking-widest text-secondary uppercase mt-1">Workspace</span>
            </div>

            <nav className="flex-grow space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-label-sm text-xs tracking-widest uppercase transition-colors ${
                    isActive(item.path)
                      ? 'bg-secondary/10 text-secondary font-bold'
                      : 'text-outline hover:bg-surface-variant/50 hover:text-tertiary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  {item.name}
                </Link>
              ))}
            </nav>

            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full rounded-xl font-label-sm text-xs tracking-widest uppercase text-error hover:bg-error/10 transition-colors border-t border-outline-variant/20 pt-4"
            >
              <span className="material-symbols-outlined text-[20px]">logout</span>
              Cerrar Sesión
            </button>
          </div>
        </div>
      )}

      {/* Barra Lateral Escritorio */}
      <aside className="hidden md:flex flex-col w-72 bg-white border-r border-outline-variant/20 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-10 shrink-0 sticky top-0 h-screen">
        <div className="p-10 border-b border-outline-variant/20 text-center">
          <span className="font-headline-md text-2xl tracking-[0.2em] text-tertiary">KAIROS</span>
          <span className="block font-label-sm text-[10px] tracking-widest text-secondary uppercase mt-2">Workspace</span>
        </div>

        <nav className="flex-grow py-8 px-6 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-6 py-4 rounded-xl font-label-sm text-xs tracking-widest uppercase transition-all duration-300 ${
                isActive(item.path)
                  ? 'bg-secondary/10 text-secondary font-bold'
                  : 'text-outline hover:bg-surface-variant/50 hover:text-tertiary'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-outline-variant/20">
          <button
            onClick={handleLogout}
            className="flex items-center gap-4 px-6 py-4 w-full rounded-xl font-label-sm text-xs tracking-widest uppercase text-error hover:bg-error/10 transition-all duration-300"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Contenido Principal */}
      <main className="flex-grow p-4 sm:p-6 md:p-12 lg:p-16 w-full max-w-[1400px] mx-auto pt-20 md:pt-12 overflow-x-hidden">
        <Routes>
          <Route path="/" element={<DashboardResumen />} />
          <Route path="/paquetes" element={<PackagesManager />} />
          <Route path="/paquetes/nuevo" element={<PackageForm />} />
          <Route path="/paquetes/editar/:id" element={<PackageForm />} />
          <Route path="/faqs" element={<FaqManager />} />
          <Route path="/faqs/nuevo" element={<FaqForm />} />
          <Route path="/faqs/editar/:id" element={<FaqForm />} />
          <Route path="/contactos" element={<ContactsManager />} />
        </Routes>
      </main>
    </div>
  )
}

function DashboardResumen() {
  return (
    <div>
      <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl text-tertiary mb-2">Bienvenida a tu panel</h2>
      <p className="text-on-surface-variant text-sm md:text-base mb-8 md:mb-12">Gestiona tus propuestas, responde a tus clientes y ajusta tu contenido.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 md:p-8 rounded-[24px] border border-outline-variant/20 shadow-sm flex items-center gap-5">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
            <span className="material-symbols-outlined text-2xl md:text-3xl">diamond</span>
          </div>
          <div>
            <h3 className="font-headline-md text-lg md:text-xl text-tertiary">Propuestas</h3>
            <Link to="/dashboard/paquetes" className="text-xs font-label-sm uppercase tracking-widest text-secondary hover:underline mt-1 inline-block">Gestionar</Link>
          </div>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-[24px] border border-outline-variant/20 shadow-sm flex items-center gap-5">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary shrink-0">
            <span className="material-symbols-outlined text-2xl md:text-3xl">mail</span>
          </div>
          <div>
            <h3 className="font-headline-md text-lg md:text-xl text-tertiary">Mensajes</h3>
            <Link to="/dashboard/contactos" className="text-xs font-label-sm uppercase tracking-widest text-secondary hover:underline mt-1 inline-block">Revisar bandeja</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
