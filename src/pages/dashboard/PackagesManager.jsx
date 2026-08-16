import { Link } from 'react-router-dom'
import { usePackages } from '../../hooks/usePackages'
import { supabase } from '../../lib/supabase'

export default function PackagesManager() {
  const { packages, loading, refreshPackages } = usePackages()

  async function handleDelete(id, name) {
    if (!window.confirm(`¿Estás seguro de eliminar "${name}"?`)) return

    const { error } = await supabase.from('packages').delete().eq('id', id)
    if (error) {
      alert('Error al eliminar: ' + error.message)
    } else {
      refreshPackages()
    }
  }

  if (loading) return <p className="text-center py-12">Cargando paquetes...</p>

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-headline-md text-tertiary">Gestión de Paquetes y Espacios</h2>
        <Link
          to="/dashboard/paquetes/nuevo"
          className="bg-tertiary text-on-tertiary px-6 py-2 rounded font-label-sm hover:bg-tertiary/90 inline-block text-center"
        >
          + Nuevo Paquete
        </Link>
      </div>

      <div className="bg-surface-container rounded-xl overflow-hidden border border-outline-variant/30">
        <table className="w-full text-left">
          <thead className="bg-primary-container border-b border-outline-variant/30">
            <tr>
              <th className="p-4 font-label-sm text-outline">Nombre</th>
              <th className="p-4 font-label-sm text-outline">Tipo</th>
              <th className="p-4 font-label-sm text-outline">Estado</th>
              <th className="p-4 font-label-sm text-outline">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {packages.map((pkg) => (
              <tr key={pkg.id} className="border-b border-outline-variant/20 hover:bg-surface-variant/50">
                <td className="p-4 font-body-md font-bold">{pkg.name}</td>
                <td className="p-4 text-sm capitalize">{pkg.type === 'service' ? 'Servicio' : 'Espacio'}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${pkg.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {pkg.is_active ? 'Activo' : 'Oculto'}
                  </span>
                </td>
                <td className="p-4 space-x-3">
                  {/* Aquí está el enlace de edición correctamente configurado */}
                  <Link
                    to={`/dashboard/paquetes/editar/${pkg.id}`}
                    className="text-secondary text-sm hover:underline font-bold"
                  >
                    Editar
                  </Link>
                  <button
                    onClick={() => handleDelete(pkg.id, pkg.name)}
                    className="text-error text-sm hover:underline font-bold"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
            {packages.length === 0 && (
              <tr>
                <td colSpan="4" className="p-8 text-center text-on-surface-variant">
                  No hay paquetes registrados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
