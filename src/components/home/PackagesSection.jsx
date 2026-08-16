import { useState } from 'react'
import { usePackages } from '../../hooks/usePackages'
import PackageCard from './PackageCard'

export default function PackagesSection() {
  const { packages, loading } = usePackages()
  const [filter, setFilter] = useState('all') // 'all', 'service', 'venue'

  // Filtramos para asegurar que solo se muestren los activos
  const activePackages = packages.filter(pkg => pkg.is_active)

  // Filtramos según el botón seleccionado
  const filteredPackages = activePackages.filter(pkg => {
    if (filter === 'all') return true
    return pkg.type === filter
  })

  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop bg-background" id="paquetes">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-tertiary mb-4">Nuestras Propuestas</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto mb-8">
            Propuestas integrales diseñadas para adaptarse al estilo y alcance de tu evento.
          </p>

          {/* Botones de Filtro */}
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-widest transition-colors ${filter === 'all' ? 'bg-secondary text-white' : 'bg-surface-variant text-on-surface-variant hover:bg-secondary/20'}`}
            >
              TODOS
            </button>
            <button
              onClick={() => setFilter('service')}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-widest transition-colors ${filter === 'service' ? 'bg-secondary text-white' : 'bg-surface-variant text-on-surface-variant hover:bg-secondary/20'}`}
            >
              ORGANIZACIÓN & DÍA D
            </button>
            <button
              onClick={() => setFilter('venue')}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-widest transition-colors ${filter === 'venue' ? 'bg-secondary text-white' : 'bg-surface-variant text-on-surface-variant hover:bg-secondary/20'}`}
            >
              ESPACIOS TODO INCLUIDO
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-center py-12 font-bold text-secondary">Cargando catálogo...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
