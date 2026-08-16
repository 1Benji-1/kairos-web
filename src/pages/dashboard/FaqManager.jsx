import { Link } from 'react-router-dom'
import { useFaqs } from '../../hooks/useFaqs'
import { supabase } from '../../lib/supabase'

export default function FaqManager() {
  const { faqs, loading, refreshFaqs } = useFaqs()

  async function handleDelete(id, label) {
    if (!window.confirm(`¿Estás seguro de eliminar la categoría "${label}" y todas sus preguntas?`)) return
    const { error } = await supabase.from('faq_categories').delete().eq('id', id)
    if (error) alert('Error al eliminar: ' + error.message)
    else refreshFaqs()
  }

  if (loading) return <p className="text-center py-12">Cargando FAQs...</p>

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-headline-md text-tertiary">Gestión de Preguntas Frecuentes</h2>
        <Link to="/dashboard/faqs/nuevo" className="bg-tertiary text-on-tertiary px-6 py-2 rounded font-label-sm hover:bg-tertiary/90">
          + Nueva Categoría FAQ
        </Link>
      </div>

      <div className="bg-surface-container rounded-xl overflow-hidden border border-outline-variant/30">
        <table className="w-full text-left">
          <thead className="bg-primary-container border-b border-outline-variant/30">
            <tr>
              <th className="p-4 font-label-sm text-outline">Categoría</th>
              <th className="p-4 font-label-sm text-outline">Cant. Preguntas</th>
              <th className="p-4 font-label-sm text-outline">Estado</th>
              <th className="p-4 font-label-sm text-outline">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {faqs.map((cat) => (
              <tr key={cat.id} className="border-b border-outline-variant/20 hover:bg-surface-variant/50">
                <td className="p-4 font-body-md font-bold">{cat.label}</td>
                <td className="p-4 text-sm">{cat.items?.length || 0} preguntas</td>
                <td className="p-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${cat.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {cat.is_active ? 'Activo' : 'Oculto'}
                  </span>
                </td>
                <td className="p-4 space-x-3">
                  <Link to={`/dashboard/faqs/editar/${cat.id}`} className="text-secondary text-sm hover:underline font-bold">Editar</Link>
                  <button onClick={() => handleDelete(cat.id, cat.label)} className="text-error text-sm hover:underline font-bold">Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
