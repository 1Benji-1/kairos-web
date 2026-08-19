import { Link } from 'react-router-dom'
import { usePackages } from '../../hooks/usePackages'
import { supabase } from '../../lib/supabase'

export default function PackagesManager() {
  const { packages, loading, refreshPackages } = usePackages()

  async function handleDelete(id, name) {
    if (!window.confirm(`¿Eliminar la propuesta "${name}" permanentemente?`)) return
    const { error } = await supabase.from('packages').delete().eq('id', id)
    if (!error) refreshPackages()
  }

  if (loading) return <p className="text-center py-20 text-outline font-label-sm tracking-widest uppercase">Cargando propuestas...</p>

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 md:mb-12 gap-6">
        <div>
          <h2 className="font-headline-lg text-3xl md:text-4xl text-tertiary mb-2">Propuestas KAIROS</h2>
          <p className="text-on-surface-variant text-sm md:text-base">Administra tus servicios y espacios.</p>
        </div>
        <Link
          to="/dashboard/paquetes/nuevo"
          className="bg-tertiary text-white px-6 md:px-8 py-3.5 md:py-4 rounded-xl font-label-sm text-xs tracking-widest uppercase hover:bg-tertiary/90 shadow-md transition-all flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Crear Nueva
        </Link>
      </div>

      <div className="bg-white rounded-[24px] shadow-sm border border-outline-variant/20 overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse min-w-[580px]">
            <thead>
              <tr className="border-b border-outline-variant/20 bg-surface-container-low/50">
                <th className="p-4 md:p-6 font-label-sm text-[10px] tracking-[0.2em] uppercase text-outline">Propuesta</th>
                <th className="p-4 md:p-6 font-label-sm text-[10px] tracking-[0.2em] uppercase text-outline">Tipo</th>
                <th className="p-4 md:p-6 font-label-sm text-[10px] tracking-[0.2em] uppercase text-outline">Estado</th>
                <th className="p-4 md:p-6 font-label-sm text-[10px] tracking-[0.2em] uppercase text-outline text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {packages.map((pkg) => (
                <tr key={pkg.id} className="border-b border-outline-variant/10 hover:bg-surface-container-low/30 transition-colors">
                  <td className="p-4 md:p-6">
                    <span className="block font-headline-md text-tertiary text-base md:text-lg mb-1">{pkg.name}</span>
                    <span className="block text-xs text-outline">{pkg.category || '-'}</span>
                  </td>
                  <td className="p-4 md:p-6 text-sm text-on-surface-variant capitalize">
                    {pkg.type === 'service' ? 'Servicio Planner' : 'Espacio'}
                  </td>
                  <td className="p-4 md:p-6">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-label-sm tracking-widest uppercase rounded-full ${pkg.is_active ? 'bg-green-100 text-green-700' : 'bg-surface-variant text-outline'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${pkg.is_active ? 'bg-green-500' : 'bg-outline'}`}></span>
                      {pkg.is_active ? 'Público' : 'Oculto'}
                    </span>
                  </td>
                  <td className="p-4 md:p-6 text-right space-x-4 whitespace-nowrap">
                    <Link to={`/dashboard/paquetes/editar/${pkg.id}`} className="text-xs font-label-sm uppercase tracking-widest text-secondary hover:text-tertiary transition-colors">
                      Editar
                    </Link>
                    <button onClick={() => handleDelete(pkg.id, pkg.name)} className="text-xs font-label-sm uppercase tracking-widest text-error hover:text-error/70 transition-colors">
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {packages.length === 0 && (
          <div className="text-center py-20">
            <p className="text-outline font-label-sm tracking-widest uppercase">No hay propuestas creadas.</p>
          </div>
        )}
      </div>
    </div>
  )
}
