import { useParams, Link } from 'react-router-dom'
import { usePackages } from '../hooks/usePackages'
import Gallery from '../components/paquete/Gallery'
import SpecsAndServices from '../components/paquete/SpecsAndServices'
import CtaBanner from '../components/paquete/CtaBanner'

export default function PaqueteDetalle() {
  const { slug } = useParams()
  const { getPackageBySlug, loading } = usePackages()

  if (loading) {
    return (
      <main className="flex-grow pt-32 pb-24 px-margin-mobile flex justify-center">
        <p className="font-bold text-secondary">Cargando información...</p>
      </main>
    )
  }

  const pkg = getPackageBySlug(slug)

  if (!pkg) {
    return (
      <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full text-center">
        <h1 className="font-headline-lg text-headline-lg text-tertiary mb-6">Paquete no encontrado</h1>
        <p className="text-on-surface-variant mb-10">El paquete o espacio que buscas ya no está disponible.</p>
        <Link
          to="/#paquetes"
          className="inline-block bg-tertiary text-on-tertiary px-6 py-3 rounded font-label-sm text-label-sm tracking-widest"
        >
          Ver Nuestras Propuestas
        </Link>
      </main>
    )
  }

  // Extraemos toda la información dinámica
  const galleryImages = pkg.gallery?.length ? pkg.gallery : [{ src: pkg.cardImage, alt: pkg.name }]
  const includes = pkg.includes || []
  const notIncludes = pkg.notIncludes || [] // <-- Agregamos esta línea clave
  const services = []

  return (
    <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <header className="text-center mb-16 max-w-3xl mx-auto">
        <span className="font-label-sm text-label-sm text-secondary tracking-[0.2em] uppercase mb-4 block">
          {pkg.category || 'Servicio KAIROS'}
        </span>
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-6">
          {pkg.tagline || pkg.name}
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant whitespace-pre-line">{pkg.description}</p>
      </header>

      <Gallery images={galleryImages} />

      {/* Le pasamos notIncludes al componente */}
      {(includes.length > 0 || services.length > 0 || notIncludes.length > 0) && (
        <SpecsAndServices
          includes={includes}
          services={services}
          notIncludes={notIncludes}
        />
      )}

      <CtaBanner />
    </main>
  )
}
