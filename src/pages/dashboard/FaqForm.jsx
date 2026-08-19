import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

export default function FaqForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditing = Boolean(id)

  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({ label: '', slug: '', is_active: true })
  const [items, setItems] = useState([])

  useEffect(() => {
    if (isEditing) {
      async function fetchFaq() {
        const { data } = await supabase.from('faq_categories').select('*').eq('id', id).single()
        if (data) {
          setFormData({ label: data.label, slug: data.slug, is_active: data.is_active })
          setItems(data.items || [])
        }
      }
      fetchFaq()
    }
  }, [id, isEditing])

  function handleChange(e) {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData({ ...formData, [e.target.name]: value })
  }

  function generateSlug() {
    if (isEditing) return
    const slug = formData.label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    setFormData({ ...formData, slug })
  }

  const addItem = () => setItems([...items, { q: '', a: '' }])
  const updateItem = (index, field, value) => {
    const newItems = [...items]
    newItems[index][field] = value
    setItems(newItems)
  }
  const removeItem = (index) => setItems(items.filter((_, i) => i !== index))

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    const payload = { ...formData, items }
    const { error } = isEditing
      ? await supabase.from('faq_categories').update(payload).eq('id', id)
      : await supabase.from('faq_categories').insert([payload])

    setLoading(false)
    if (error) alert('Error: ' + error.message)
    else navigate('/dashboard/faqs')
  }

  const inputClass = "w-full border border-outline-variant/40 bg-surface-container-low p-4 rounded-xl focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all text-sm"

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <button onClick={() => navigate('/dashboard/faqs')} className="text-outline hover:text-secondary flex items-center gap-2 text-xs font-label-sm uppercase tracking-widest mb-4 transition-colors">
            <span className="material-symbols-outlined text-[16px]">arrow_back</span> Volver
          </button>
          <h2 className="font-headline-lg text-4xl text-tertiary">{isEditing ? 'Editar Categoría' : 'Nueva Categoría FAQ'}</h2>
        </div>
        <button onClick={handleSubmit} disabled={loading} className="bg-tertiary text-white px-10 py-4 rounded-xl font-label-sm text-xs tracking-widest uppercase hover:bg-tertiary/90 disabled:opacity-50 shadow-md transition-all">
          {loading ? 'Guardando...' : 'Guardar Cambios'}
        </button>
      </div>

      <form className="space-y-8">
        <div className="bg-white p-8 rounded-[24px] border border-outline-variant/20 shadow-sm">

          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-outline-variant/20">
            <div className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${formData.is_active ? 'bg-secondary' : 'bg-outline-variant'}`} onClick={() => setFormData({...formData, is_active: !formData.is_active})}>
              <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${formData.is_active ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </div>
            <div>
              <span className="block font-headline-md text-tertiary text-lg">Visibilidad</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-label-sm uppercase tracking-widest text-tertiary mb-2">Nombre de la Categoría</label>
              <input required type="text" name="label" value={formData.label} onChange={handleChange} onBlur={generateSlug} className={inputClass} placeholder="Ej. Logística" />
            </div>
            <div>
              <label className="block text-xs font-label-sm uppercase tracking-widest text-tertiary mb-2">Slug (Identificador interno)</label>
              <input required type="text" name="slug" value={formData.slug} onChange={handleChange} readOnly={isEditing} className={`${inputClass} ${isEditing ? 'opacity-50 cursor-not-allowed' : ''}`} />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[24px] border border-outline-variant/20 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline-md text-2xl text-tertiary">Preguntas y Respuestas</h3>
            <button type="button" onClick={addItem} className="text-[10px] font-label-sm tracking-widest uppercase bg-secondary/10 text-secondary px-4 py-2 rounded-lg hover:bg-secondary/20 transition-colors">+ Añadir Pregunta</button>
          </div>

          <div className="space-y-6">
            {items.map((item, index) => (
              <div key={index} className="flex gap-4 p-6 bg-surface-container-low rounded-2xl border border-outline-variant/20 relative group">
                <button type="button" onClick={() => removeItem(index)} className="absolute top-4 right-4 text-outline hover:text-error transition-colors">
                  <span className="material-symbols-outlined text-lg">delete</span>
                </button>
                <div className="flex-grow space-y-4 pt-2">
                  <input type="text" placeholder="Escribe la pregunta aquí..." value={item.q} onChange={(e) => updateItem(index, 'q', e.target.value)} className="w-full bg-transparent border-b border-outline-variant/40 outline-none text-lg font-headline-md text-tertiary focus:border-secondary pb-2" />
                  <textarea placeholder="Respuesta detallada..." value={item.a} onChange={(e) => updateItem(index, 'a', e.target.value)} rows="3" className="w-full bg-transparent outline-none text-sm text-on-surface-variant leading-relaxed resize-none"></textarea>
                </div>
              </div>
            ))}
            {items.length === 0 && (
              <div className="text-center py-10 border-2 border-dashed border-outline-variant/40 rounded-2xl">
                <p className="text-xs text-outline italic">No has agregado ninguna pregunta a esta categoría.</p>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}
