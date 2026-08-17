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
      <main className="flex-grow pt-32 pb-24 px-margin-mobile flex justify-center items-center min-h-[60vh]">
        <p className="font-label-sm text-secondary tracking-[0.2em] uppercase animate-pulse">Cargando experiencia...</p>
      </main>
    )
  }

  const pkg = getPackageBySlug(slug)

  if (!pkg) {
    return (
      <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h1 className="font-headline-lg text-4xl text-tertiary mb-6">Propuesta no encontrada</h1>
        <p className="text-on-surface-variant mb-10">El servicio que buscas no está disponible en este momento.</p>
        <Link to="/#paquetes" className="bg-tertiary text-on-tertiary px-8 py-4 rounded font-label-sm tracking-widest uppercase hover:bg-tertiary/90 transition-colors">
          Explorar Colección
        </Link>
      </main>
    )
  }

  const galleryImages = pkg.gallery?.length ? pkg.gallery : [{ src: pkg.cardImage, alt: pkg.name }]
  const includes = pkg.includes || []
  const notIncludes = pkg.notIncludes || []
  const services = pkg.services || []

  return (
    <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <header className="text-center mb-20 max-w-4xl mx-auto pt-4 md:pt-10">

        <Link to="/#paquetes" className="inline-flex items-center gap-2 text-xs font-label-sm uppercase tracking-[0.15em] text-outline hover:text-secondary transition-colors mb-12">
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          Volver a la colección
        </Link>

        <span className="font-label-sm text-xs text-secondary tracking-[0.2em] uppercase mb-6 block">
          {pkg.category || (pkg.type === 'service' ? 'Servicio KAIROS' : 'Espacio KAIROS')}
        </span>

        <h1 className="font-headline-lg text-4xl md:text-6xl lg:text-7xl text-tertiary mb-8">
          {pkg.name}
        </h1>

        {pkg.tagline && (
          <p className="font-headline-md text-xl md:text-2xl text-tertiary/80 italic mb-8">
            "{pkg.tagline}"
          </p>
        )}

        <div className="flex flex-wrap justify-center gap-8 md:gap-16 border-y border-outline-variant/30 py-8 mb-10">
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-[0.2em] text-outline mb-2">Inversión</span>
            <span className="font-headline-md text-secondary text-2xl italic">
              {pkg.priceAmount ? `${pkg.pricePrefix || 'Desde'} ${pkg.priceUnit || 'Bs'} ${pkg.priceAmount.toLocaleString('es-BO')}` : 'A cotizar'}
            </span>
          </div>
          {pkg.capacity && (
            <>
              <div className="hidden md:block w-[1px] h-12 bg-outline-variant/30"></div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] uppercase tracking-[0.2em] text-outline mb-2">Capacidad Ideal</span>
                <span className="font-headline-md text-tertiary text-xl">{pkg.capacity}</span>
              </div>
            </>
          )}
        </div>

        <p className="font-body-lg text-lg text-on-surface-variant leading-loose whitespace-pre-line">
          {pkg.description}
        </p>
      </header>

      <Gallery images={galleryImages} />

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
