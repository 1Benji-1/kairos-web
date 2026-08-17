import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import PackagesManager from './PackagesManager'
import PackageForm from './PackageForm'
import FaqManager from './FaqManager'
import FaqForm from './FaqForm'
import ContactsManager from './ContactsManager'

export default function Dashboard() {
  const navigate = useNavigate()

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/login')
  }

  return (
    <div className="flex-grow pt-24 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <header className="flex flex-col sm:flex-row justify-between items-center mb-10 border-b border-outline-variant/30 pb-6">
        <h1 className="font-headline-lg text-tertiary mb-4 sm:mb-0">Panel KAIROS</h1>
        <div className="flex gap-4 flex-wrap justify-center">
          <Link to="/dashboard" className="px-4 py-2 bg-surface-variant rounded font-label-sm hover:bg-secondary hover:text-white transition-colors">
            Resumen
          </Link>
          <Link to="/dashboard/paquetes" className="px-4 py-2 bg-surface-variant rounded font-label-sm hover:bg-secondary hover:text-white transition-colors">
            Paquetes
          </Link>
          <Link to="/dashboard/faqs" className="px-4 py-2 bg-surface-variant rounded font-label-sm hover:bg-secondary hover:text-white transition-colors">
            FAQs
          </Link>
          <Link to="/dashboard/contactos" className="px-4 py-2 bg-surface-variant rounded font-label-sm hover:bg-secondary hover:text-white transition-colors relative">
            Mensajes
          </Link>
          <button onClick={handleLogout} className="border border-error text-error px-4 py-2 rounded font-label-sm hover:bg-error hover:text-on-error transition-colors">
            Salir
          </button>
        </div>
      </header>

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
    </div>
  )
}

function DashboardResumen() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/30">
        <h2 className="font-headline-md mb-2">Bienvenida</h2>
        <p className="text-on-surface-variant text-sm">Usa el menú superior para navegar por las opciones administrativas de los servicios y espacios de KAIROS.</p>
      </div>
    </div>
  )
}
