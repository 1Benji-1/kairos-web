import { Link } from 'react-router-dom'

export default function PackageCard({ pkg }) {
  // Manejo seguro de la imagen por si no se subió ninguna
  const imageUrl = pkg.cardImage || 'https://via.placeholder.com/600x400?text=KAIROS'

  return (
    <div className="bg-primary-container rounded-xl overflow-hidden champagne-glow flex flex-col justify-between">
      <div>
        <div className="relative h-64 overflow-hidden">
          <img alt={pkg.name} className="w-full h-full object-cover" src={imageUrl} />
        </div>
        <div className="p-8">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-headline-md text-headline-md text-tertiary">{pkg.name}</h3>
            <span className="font-label-sm text-secondary font-bold whitespace-nowrap ml-4">
              {pkg.priceAmount
                ? `${pkg.pricePrefix || 'Desde'} ${pkg.priceUnit || 'Bs'} ${pkg.priceAmount.toLocaleString('es-BO')}`
                : 'A cotizar'}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {pkg.category && (
              <span className="px-3 py-1 bg-surface-variant text-on-surface-variant rounded-full font-label-sm text-label-sm">
                {pkg.category}
              </span>
            )}
            {pkg.capacity && (
              <span className="px-3 py-1 bg-surface-variant text-on-surface-variant rounded-full font-label-sm text-label-sm">
                {pkg.capacity}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="px-8 pb-8 space-y-3">
        <Link
          to="/#contacto"
          className="block text-center w-full bg-tertiary text-on-tertiary px-6 py-3 rounded font-label-sm text-label-sm tracking-widest hover:bg-tertiary/90 transition-colors"
        >
          Consultar Disponibilidad
        </Link>
        <Link
          to={`/paquetes/${pkg.slug}`}
          className="block text-center w-full border border-outline text-tertiary px-6 py-3 rounded font-label-sm text-label-sm tracking-widest hover:border-secondary hover:text-secondary transition-colors"
        >
          Ver Detalles
        </Link>
      </div>
    </div>
  )
}
