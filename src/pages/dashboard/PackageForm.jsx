import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

export default function PackageForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditing = Boolean(id)

  const [loading, setLoading] = useState(false)
  const [imageFile, setImageFile] = useState(null)
  const [currentImageUrl, setCurrentImageUrl] = useState('')

  const [existingGallery, setExistingGallery] = useState([])
  const [newGalleryFiles, setNewGalleryFiles] = useState([])

  const [formData, setFormData] = useState({
    name: '', slug: '', type: 'service', category: '',
    tagline: '', description: '', price_amount: '', capacity: '', location: '', is_active: true
  })

  const [includes, setIncludes] = useState([])
  const [notIncludes, setNotIncludes] = useState([])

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
          setExistingGallery(data.gallery || [])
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
    if (isEditing) return
    const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    setFormData({ ...formData, slug })
  }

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

  const handleGalleryChange = (e) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files)
      setNewGalleryFiles(prev => [...prev, ...filesArray])
    }
  }

  const removeExistingGalleryImage = (index) => {
    setExistingGallery(existingGallery.filter((_, i) => i !== index))
  }

  const removeNewGalleryFile = (index) => {
    setNewGalleryFiles(newGalleryFiles.filter((_, i) => i !== index))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    let finalImageUrl = currentImageUrl

    if (imageFile) {
      const fileExt = imageFile.name.split('.').pop()
      const fileName = `${Date.now()}-main.${fileExt}`
      const { error: uploadError } = await supabase.storage.from('kairos-images').upload(`paquetes/${fileName}`, imageFile)

      if (!uploadError) {
        const { data } = supabase.storage.from('kairos-images').getPublicUrl(`paquetes/${fileName}`)
        finalImageUrl = data.publicUrl
      }
    }

    let finalGallery = [...existingGallery]
    for (let i = 0; i < newGalleryFiles.length; i++) {
      const file = newGalleryFiles[i]
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-gal-${i}.${fileExt}`
      const { error: uploadError } = await supabase.storage.from('kairos-images').upload(`paquetes/${fileName}`, file)

      if (!uploadError) {
        const { data } = supabase.storage.from('kairos-images').getPublicUrl(`paquetes/${fileName}`)
        finalGallery.push({ src: data.publicUrl, alt: formData.name })
      }
    }

    const payload = {
      ...formData,
      price_amount: formData.price_amount ? Number(formData.price_amount) : null,
      card_image: finalImageUrl,
      gallery: finalGallery,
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-outline-variant/30 pt-8">
          <div className="border-2 border-dashed border-outline-variant p-6 rounded text-center bg-surface">
            <label className="block text-sm font-bold text-on-surface-variant mb-4">Foto Principal (Portada)</label>
            {currentImageUrl && !imageFile && (
              <img src={currentImageUrl} alt="Actual" className="h-32 mx-auto mb-4 object-cover rounded shadow-md" />
            )}
            <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} className="text-sm w-full" />
          </div>

          <div className="border-2 border-dashed border-outline-variant p-6 rounded text-center bg-surface flex flex-col justify-between">
            <label className="block text-sm font-bold text-on-surface-variant mb-4">Imágenes de Galería</label>

            <div className="flex flex-wrap gap-3 justify-center mb-4">
              {existingGallery.map((img, index) => (
                <div key={`exist-${index}`} className="relative w-16 h-16 group">
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover rounded shadow-sm" />
                  <button type="button" onClick={() => removeExistingGalleryImage(index)} className="absolute -top-2 -right-2 bg-error text-white w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs">×</button>
                </div>
              ))}
              {newGalleryFiles.map((file, index) => (
                <div key={`new-${index}`} className="relative w-16 h-16 group">
                  <img src={URL.createObjectURL(file)} alt="preview" className="w-full h-full object-cover rounded shadow-sm opacity-70" />
                  <button type="button" onClick={() => removeNewGalleryFile(index)} className="absolute -top-2 -right-2 bg-error text-white w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs">×</button>
                </div>
              ))}
            </div>

            <label className="text-xs bg-tertiary text-on-tertiary px-4 py-2 rounded cursor-pointer hover:bg-tertiary/90 transition-colors w-fit mx-auto">
              + Seleccionar Múltiples Fotos
              <input type="file" multiple accept="image/*" onChange={handleGalleryChange} className="hidden" />
            </label>
          </div>
        </div>

        <button type="submit" disabled={loading} className="w-full bg-tertiary text-on-tertiary py-4 rounded font-bold tracking-widest uppercase hover:bg-tertiary/90 disabled:opacity-50 mt-8">
          {loading ? 'Guardando y subiendo imágenes...' : (isEditing ? 'Actualizar Paquete' : 'Crear Paquete')}
        </button>
      </form>
    </div>
  )
}
