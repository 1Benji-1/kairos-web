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
    let dbError

    if (isEditing) {
      const { error } = await supabase.from('faq_categories').update(payload).eq('id', id)
      dbError = error
    } else {
      const { error } = await supabase.from('faq_categories').insert([payload])
      dbError = error
    }

    setLoading(false)
    if (dbError) alert('Error: ' + dbError.message)
    else navigate('/dashboard/faqs')
  }

  return (
    <div className="max-w-4xl mx-auto bg-surface-container p-8 rounded-xl border border-outline-variant/30 mb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-headline-md text-tertiary">{isEditing ? 'Editar Categoría FAQ' : 'Nueva Categoría FAQ'}</h2>
        <button onClick={() => navigate('/dashboard/faqs')} className="text-secondary text-sm hover:underline">Volver</button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-on-surface-variant mb-2">Nombre de la Categoría</label>
            <input required type="text" name="label" value={formData.label} onChange={handleChange} onBlur={generateSlug} className="w-full border p-2 rounded" placeholder="Ej. Logística" />
          </div>
          <div>
            <label className="block text-sm font-bold text-on-surface-variant mb-2">Slug (Identificador interno)</label>
            <input required type="text" name="slug" value={formData.slug} onChange={handleChange} readOnly={isEditing} className={`w-full border p-2 rounded ${isEditing ? 'bg-surface-variant/50' : ''}`} />
          </div>
        </div>

        <div className="border border-outline-variant/50 p-6 rounded bg-surface">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-tertiary">Preguntas y Respuestas</h3>
            <button type="button" onClick={addItem} className="text-xs bg-secondary text-white px-3 py-1 rounded">+ Añadir Pregunta</button>
          </div>
          {items.map((item, index) => (
            <div key={index} className="flex gap-4 mb-4 items-start border-b border-outline-variant/30 pb-4">
              <div className="flex-grow space-y-2">
                <input type="text" placeholder="Pregunta (Ej: ¿Con cuánta anticipación...)" value={item.q} onChange={(e) => updateItem(index, 'q', e.target.value)} className="w-full border p-2 rounded text-sm font-bold" />
                <textarea placeholder="Respuesta detallada..." value={item.a} onChange={(e) => updateItem(index, 'a', e.target.value)} rows="3" className="w-full border p-2 rounded text-sm"></textarea>
              </div>
              <button type="button" onClick={() => removeItem(index)} className="text-error font-bold text-xl px-2">×</button>
            </div>
          ))}
        </div>

        <button type="submit" disabled={loading} className="w-full bg-tertiary text-on-tertiary py-4 rounded font-bold tracking-widest hover:bg-tertiary/90 disabled:opacity-50">
          {loading ? 'Guardando...' : (isEditing ? 'Actualizar Categoría' : 'Crear Categoría')}
        </button>
      </form>
    </div>
  )
}
