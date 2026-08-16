import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import WhatsappButton from './components/layout/WhatsappButton'
import ScrollToHash from './components/layout/ScrollToHash'

// Páginas Públicas
import Home from './pages/Home'
import PaqueteDetalle from './pages/PaqueteDetalle'
import Faq from './pages/Faq'
import NotFound from './pages/NotFound'

// Páginas Privadas (Dashboard)
import Dashboard from './pages/dashboard/Dashboard'
import Login from './pages/dashboard/Login'

// Componente para proteger rutas
function ProtectedRoute({ children }) {
  const { session, loading } = useAuth()

  if (loading) return <div className="min-h-screen flex items-center justify-center">Cargando...</div>
  if (!session) return <Navigate to="/login" replace />

  return children
}

export default function App() {
  const { pathname } = useLocation()

  // Verificamos si la URL actual es el login o empieza con /dashboard
  const isAdminRoute = pathname === '/login' || pathname.startsWith('/dashboard')

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <ScrollToHash />

      {/* Solo renderizamos el Navbar si NO estamos en admin/login */}
      {!isAdminRoute && <Navbar />}

      <Routes>
        {/* Rutas Públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/paquetes/:slug" element={<PaqueteDetalle />} />
        <Route path="/faq" element={<Faq />} />

        {/* Ruta de Login */}
        <Route path="/login" element={<Login />} />

        {/* Rutas Protegidas del Dashboard */}
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Solo renderizamos el Footer y botón de WhatsApp si NO estamos en admin/login */}
      {!isAdminRoute && (
        <>
          <Footer />
          <WhatsappButton />
        </>
      )}
    </div>
  )
}
