import { Link } from 'react-router-dom'

export default function PackageCard({ pkg }) {
  const imageUrl = pkg.cardImage || 'https://via.placeholder.com/600x800?text=KAIROS'

  // Función para evitar que el clic en el enlace active el carrusel o el centrado
  const handleLinkClick = (e) => {
    e.stopPropagation()
  }

  return (
    <div className="h-full bg-surface border border-outline-variant/30 rounded-xl overflow-hidden flex flex-col group transition-all duration-500 hover:shadow-[0px_10px_30px_rgba(212,175,55,0.12)] hover:-translate-y-1">

      {/* Imagen Editorial (Vertical) con efecto zoom sutil */}
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-variant">
        <img
          alt={pkg.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          src={imageUrl}
          draggable={false}
        />
      </div>

      <div className="p-6 md:p-8 flex flex-col flex-grow">
        {/* Etiquetas minimalistas */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {pkg.category && (
            <span className="text-[10px] uppercase tracking-widest text-outline font-label-sm">
              {pkg.category}
            </span>
          )}
          {pkg.capacity && pkg.category && (
            <span className="text-[10px] text-outline-variant">•</span>
          )}
          {pkg.capacity && (
            <span className="text-[10px] uppercase tracking-widest text-outline font-label-sm">
              {pkg.capacity}
            </span>
          )}
        </div>

        {/* Título y Precio */}
        <h3 className="font-headline-md text-headline-md text-tertiary mb-2">
          {pkg.name}
        </h3>

        <div className="mb-8 flex-grow">
          <span className="font-headline-md text-secondary italic text-lg">
            {pkg.priceAmount
              ? `${pkg.pricePrefix || 'Desde'} ${pkg.priceUnit || 'Bs'} ${pkg.priceAmount.toLocaleString('es-BO')}`
              : 'Precio a cotizar'}
          </span>
        </div>

        {/* Botón Simple con Flecha - AHORA CON onPointerDown para aislarlo */}
        <Link
          to={`/paquetes/${pkg.slug}`}
          onClick={handleLinkClick}
          onPointerDown={handleLinkClick}
          className="inline-flex items-center gap-2 text-tertiary font-label-sm text-xs tracking-widest uppercase hover:text-secondary transition-colors w-fit group/btn"
        >
          Ver Detalles
          <span className="material-symbols-outlined text-sm transform transition-transform duration-300 group-hover/btn:translate-x-1">
            arrow_forward
          </span>
        </Link>
      </div>
    </div>
  )
}
