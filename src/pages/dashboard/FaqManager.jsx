import { Link } from 'react-router-dom'
import { useFaqs } from '../../hooks/useFaqs'
import { supabase } from '../../lib/supabase'

export default function FaqManager() {
  const { faqs, loading, refreshFaqs } = useFaqs()

  async function handleDelete(id, label) {
    if (!window.confirm(`¿Eliminar la categoría "${label}" y todas sus preguntas?`)) return
    const { error } = await supabase.from('faq_categories').delete().eq('id', id)
    if (!error) refreshFaqs()
  }

  if (loading) return <p className="text-center py-20 text-outline font-label-sm tracking-widest uppercase">Cargando preguntas frecuentes...</p>

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 md:mb-12 gap-6">
        <div>
          <h2 className="font-headline-lg text-3xl md:text-4xl text-tertiary mb-2">Preguntas Frecuentes</h2>
          <p className="text-on-surface-variant text-sm md:text-base">Gestiona las dudas para brindar claridad a tus clientes.</p>
        </div>
        <Link
          to="/dashboard/faqs/nuevo"
          className="bg-tertiary text-white px-6 md:px-8 py-3.5 md:py-4 rounded-xl font-label-sm text-xs tracking-widest uppercase hover:bg-tertiary/90 shadow-md transition-all flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Crear Categoría
        </Link>
      </div>

      <div className="bg-white rounded-[24px] shadow-sm border border-outline-variant/20 overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse min-w-[580px]">
            <thead>
              <tr className="border-b border-outline-variant/20 bg-surface-container-low/50">
                <th className="p-4 md:p-6 font-label-sm text-[10px] tracking-[0.2em] uppercase text-outline">Categoría</th>
                <th className="p-4 md:p-6 font-label-sm text-[10px] tracking-[0.2em] uppercase text-outline">Volumen</th>
                <th className="p-4 md:p-6 font-label-sm text-[10px] tracking-[0.2em] uppercase text-outline">Estado</th>
                <th className="p-4 md:p-6 font-label-sm text-[10px] tracking-[0.2em] uppercase text-outline text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {faqs.map((cat) => (
                <tr key={cat.id} className="border-b border-outline-variant/10 hover:bg-surface-container-low/30 transition-colors">
                  <td className="p-4 md:p-6 font-headline-md text-tertiary text-base md:text-lg">{cat.label}</td>
                  <td className="p-4 md:p-6 text-sm text-on-surface-variant">{cat.items?.length || 0} preguntas</td>
                  <td className="p-4 md:p-6">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-label-sm tracking-widest uppercase rounded-full ${cat.is_active ? 'bg-green-100 text-green-700' : 'bg-surface-variant text-outline'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${cat.is_active ? 'bg-green-500' : 'bg-outline'}`}></span>
                      {cat.is_active ? 'Visible' : 'Oculto'}
                    </span>
                  </td>
                  <td className="p-4 md:p-6 text-right space-x-4 whitespace-nowrap">
                    <Link to={`/dashboard/faqs/editar/${cat.id}`} className="text-xs font-label-sm uppercase tracking-widest text-secondary hover:text-tertiary transition-colors">Editar</Link>
                    <button onClick={() => handleDelete(cat.id, cat.label)} className="text-xs font-label-sm uppercase tracking-widest text-error hover:text-error/70 transition-colors">Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {faqs.length === 0 && (
          <div className="text-center py-20">
            <p className="text-outline font-label-sm tracking-widest uppercase">No hay categorías creadas.</p>
          </div>
        )}
      </div>
    </div>
  )
}
