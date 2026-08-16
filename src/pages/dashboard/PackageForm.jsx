import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

export default function PackageForm() {
  const navigate = useNavigate()
  const { id } = useParams() // Si hay ID en la URL, estamos en modo Edición
  const isEditing = Boolean(id)

  const [loading, setLoading] = useState(false)
  const [imageFile, setImageFile] = useState(null)
  const [currentImageUrl, setCurrentImageUrl] = useState('')

  // Estado base del formulario
  const [formData, setFormData] = useState({
    name: '', slug: '', type: 'service', category: '',
    tagline: '', description: '', price_amount: '', capacity: '', location: '', is_active: true
  })

  // Listas dinámicas (Arrays)
  const [includes, setIncludes] = useState([])
  const [notIncludes, setNotIncludes] = useState([])

  // Cargar datos si estamos editando
  useEffect(() => {
    if (isEditing) {
      async function fetchPackage() {
        const { data, error } = await supabase.from('packages').select('*').eq('id', id).single()
        if (data) {
          setFormData({
            name: data.name || '', slug: data.slug || '', type: data.type || 'service',
            category: data.category || '', tagline: data.tagline || '', description: data.description || '',
            price_amount: data.price_amount || '', capacity: data.capacity || '', location: data.location || '',
            is_active: data.is_active
          })
          setIncludes(data.includes || [])
          setNotIncludes(data.not_includes || [])
          setCurrentImageUrl(data.card_image || '')
        }
      }
      fetchPackage()
    }
  }, [id, isEditing])

  function handleChange(e) {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData({ ...formData, [e.target.name]: value })
  }

  function generateSlug() {
    if (isEditing) return // Evitamos cambiar el slug si ya está publicado
    const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    setFormData({ ...formData, slug })
  }

  // --- LÓGICA DE LISTAS DINÁMICAS ---
  const addInclude = () => setIncludes([...includes, { icon: 'check_circle', title: '', text: '' }])
  const updateInclude = (index, field, value) => {
    const newIncludes = [...includes]
    newIncludes[index][field] = value
    setIncludes(newIncludes)
  }
  const removeInclude = (index) => setIncludes(includes.filter((_, i) => i !== index))

  const addNotInclude = () => setNotIncludes([...notIncludes, ''])
  const updateNotInclude = (index, value) => {
    const newNotIncludes = [...notIncludes]
    newNotIncludes[index] = value
    setNotIncludes(newNotIncludes)
  }
  const removeNotInclude = (index) => setNotIncludes(notIncludes.filter((_, i) => i !== index))
  // ----------------------------------

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    let finalImageUrl = currentImageUrl

    // Si se subió una imagen nueva, la procesamos
    if (imageFile) {
      const fileExt = imageFile.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
      const { error: uploadError } = await supabase.storage.from('kairos-images').upload(`paquetes/${fileName}`, imageFile)

      if (!uploadError) {
        const { data } = supabase.storage.from('kairos-images').getPublicUrl(`paquetes/${fileName}`)
        finalImageUrl = data.publicUrl
      }
    }

    const payload = {
      ...formData,
      price_amount: formData.price_amount ? Number(formData.price_amount) : null,
      card_image: finalImageUrl,
      includes,
      not_includes: notIncludes
    }

    let dbError
    if (isEditing) {
      const { error } = await supabase.from('packages').update(payload).eq('id', id)
      dbError = error
    } else {
      const { error } = await supabase.from('packages').insert([payload])
      dbError = error
    }

    setLoading(false)

    if (dbError) {
      alert('Error: ' + dbError.message)
    } else {
      alert(`¡Paquete ${isEditing ? 'actualizado' : 'creado'} con éxito!`)
      navigate('/dashboard/paquetes')
    }
  }

  return (
    <div className="max-w-4xl mx-auto bg-surface-container p-8 rounded-xl border border-outline-variant/30 mb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-headline-md text-tertiary">{isEditing ? 'Editar Paquete' : 'Crear Nuevo Paquete'}</h2>
        <button onClick={() => navigate('/dashboard/paquetes')} className="text-secondary text-sm hover:underline">Volver</button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* ESTADO DEL PAQUETE */}
        <div className="flex items-center gap-2 bg-surface p-4 rounded border border-outline-variant/30">
          <input type="checkbox" name="is_active" checked={formData.is_active} onChange={handleChange} id="is_active" className="w-5 h-5" />
          <label htmlFor="is_active" className="font-bold text-on-surface-variant">Paquete Público (Visible en la web)</label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-on-surface-variant mb-2">Nombre del Servicio/Espacio</label>
            <input required type="text" name="name" value={formData.name} onChange={handleChange} onBlur={generateSlug} className="w-full border p-2 rounded" />
          </div>
          <div>
            <label className="block text-sm font-bold text-on-surface-variant mb-2">Slug (URL)</label>
            <input required type="text" name="slug" value={formData.slug} onChange={handleChange} readOnly={isEditing} className={`w-full border p-2 rounded ${isEditing ? 'bg-surface-variant/50' : ''}`} />
          </div>
          <div>
            <label className="block text-sm font-bold text-on-surface-variant mb-2">Tipo</label>
            <select name="type" value={formData.type} onChange={handleChange} className="w-full border p-2 rounded">
              <option value="service">Servicio de Planner</option>
              <option value="venue">Espacio / Salón</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-on-surface-variant mb-2">Categoría (Etiqueta visual)</label>
            <input type="text" name="category" value={formData.category} onChange={handleChange} className="w-full border p-2 rounded" />
          </div>
          <div>
            <label className="block text-sm font-bold text-on-surface-variant mb-2">Precio Base (Bs.)</label>
            <input type="number" name="price_amount" value={formData.price_amount} onChange={handleChange} className="w-full border p-2 rounded" />
          </div>
          <div>
            <label className="block text-sm font-bold text-on-surface-variant mb-2">Capacidad (Opcional)</label>
            <input type="text" name="capacity" value={formData.capacity} onChange={handleChange} className="w-full border p-2 rounded" />
          </div>
        </div>

        {/* TEXTOS */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-on-surface-variant mb-2">Eslogan (Tagline)</label>
            <input type="text" name="tagline" value={formData.tagline} onChange={handleChange} className="w-full border p-2 rounded" />
          </div>
          <div>
            <label className="block text-sm font-bold text-on-surface-variant mb-2">Descripción principal</label>
            <textarea required name="description" value={formData.description} onChange={handleChange} rows="4" className="w-full border p-2 rounded"></textarea>
          </div>
        </div>

        {/* ¿QUÉ INCLUYE? (Lista Dinámica) */}
        <div className="border border-outline-variant/50 p-6 rounded bg-surface">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-tertiary">¿Qué INCLUYE?</h3>
            <button type="button" onClick={addInclude} className="text-xs bg-secondary text-white px-3 py-1 rounded">+ Añadir Ítem</button>
          </div>
          {includes.map((inc, index) => (
            <div key={index} className="flex gap-4 mb-4 items-start">
              <div className="flex-grow space-y-2">
                <input type="text" placeholder="Título (ej: Concepto & Planificación)" value={inc.title} onChange={(e) => updateInclude(index, 'title', e.target.value)} className="w-full border p-2 rounded text-sm font-bold" />
                <textarea placeholder="Descripción detallada..." value={inc.text} onChange={(e) => updateInclude(index, 'text', e.target.value)} rows="2" className="w-full border p-2 rounded text-sm"></textarea>
              </div>
              <button type="button" onClick={() => removeInclude(index)} className="text-error font-bold text-xl px-2">×</button>
            </div>
          ))}
        </div>

        {/* ¿QUÉ NO INCLUYE? (Lista Dinámica simple) */}
        <div className="border border-outline-variant/50 p-6 rounded bg-surface">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-tertiary">¿Qué NO incluye? (Costos externos)</h3>
            <button type="button" onClick={addNotInclude} className="text-xs bg-secondary text-white px-3 py-1 rounded">+ Añadir Exclusión</button>
          </div>
          {notIncludes.map((item, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input type="text" value={item} onChange={(e) => updateNotInclude(index, e.target.value)} placeholder="Ej: Catering y bebidas" className="flex-grow border p-2 rounded text-sm" />
              <button type="button" onClick={() => removeNotInclude(index)} className="text-error font-bold text-xl px-2">×</button>
            </div>
          ))}
        </div>

        {/* IMAGEN */}
        <div className="border-2 border-dashed border-outline-variant p-6 rounded text-center bg-surface">
          <label className="block text-sm font-bold text-on-surface-variant mb-4">Foto Principal</label>
          {currentImageUrl && !imageFile && (
            <img src={currentImageUrl} alt="Actual" className="h-32 mx-auto mb-4 object-cover rounded" />
          )}
          <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} className="text-sm" />
        </div>

        <button type="submit" disabled={loading} className="w-full bg-tertiary text-on-tertiary py-4 rounded font-bold tracking-widest hover:bg-tertiary/90 disabled:opacity-50">
          {loading ? 'Guardando...' : (isEditing ? 'Actualizar Paquete' : 'Crear Paquete')}
        </button>
      </form>
    </div>
  )
}
