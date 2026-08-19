import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import WhatsappButton from './components/layout/WhatsappButton'
import ScrollToHash from './components/layout/ScrollToHash'
import Preloader from './components/layout/Preloader' // <-- 1. Importar

// Páginas Públicas
import Home from './pages/Home'
import PaqueteDetalle from './pages/PaqueteDetalle'
import Faq from './pages/Faq'
import NotFound from './pages/NotFound'

// Páginas Privadas (Dashboard)
import Dashboard from './pages/dashboard/Dashboard'
import Login from './pages/dashboard/Login'

function ProtectedRoute({ children }) {
  const { session, loading } = useAuth()

  if (loading) return <div className="min-h-screen flex items-center justify-center">Cargando...</div>
  if (!session) return <Navigate to="/login" replace />

  return children
}

export default function App() {
  const { pathname } = useLocation()
  const isAdminRoute = pathname === '/login' || pathname.startsWith('/dashboard')

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <Preloader /> {/* <-- 2. Añadir aquí */}
      <ScrollToHash />

      {!isAdminRoute && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/paquetes/:slug" element={<PaqueteDetalle />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/login" element={<Login />} />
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

      {!isAdminRoute && (
        <>
          <Footer />
          <WhatsappButton />
        </>
      )}
    </div>
  )
}
