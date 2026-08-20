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
        const { data } = await supabase.from('packages').select('*').eq('id', id).single()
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
      setNewGalleryFiles(prev => [...prev, ...Array.from(e.target.files)])
    }
  }

  // Funciones para eliminar fotos
  const removeCoverImage = () => {
    setImageFile(null)
    setCurrentImageUrl('')
  }
  const removeExistingGalleryImage = (index) => setExistingGallery(existingGallery.filter((_, i) => i !== index))
  const removeNewGalleryFile = (index) => setNewGalleryFiles(newGalleryFiles.filter((_, i) => i !== index))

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
      card_image: finalImageUrl || null,
      gallery: finalGallery,
      includes,
      not_includes: notIncludes
    }

    const { error } = isEditing
      ? await supabase.from('packages').update(payload).eq('id', id)
      : await supabase.from('packages').insert([payload])

    setLoading(false)
    if (error) alert('Error: ' + error.message)
    else navigate('/dashboard/paquetes')
  }

  const inputClass = "w-full border border-outline-variant/40 bg-surface-container-low p-4 rounded-xl focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all text-sm"

  const coverPreview = imageFile ? URL.createObjectURL(imageFile) : currentImageUrl

  return (
    <div className="max-w-5xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <button onClick={() => navigate('/dashboard/paquetes')} className="text-outline hover:text-secondary flex items-center gap-2 text-xs font-label-sm uppercase tracking-widest mb-4 transition-colors">
            <span className="material-symbols-outlined text-[16px]">arrow_back</span> Volver
          </button>
          <h2 className="font-headline-lg text-4xl text-tertiary">{isEditing ? 'Editar Propuesta' : 'Nueva Propuesta'}</h2>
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
              <span className="block font-headline-md text-tertiary text-lg">Visibilidad Pública</span>
              <span className="text-xs text-outline">Si está inactivo, los clientes no lo verán en la web.</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-label-sm uppercase tracking-widest text-tertiary mb-2">Nombre de la propuesta</label>
              <input required type="text" name="name" value={formData.name} onChange={handleChange} onBlur={generateSlug} className={inputClass} placeholder="Ej. Boda Íntima" />
            </div>
            <div>
              <label className="block text-xs font-label-sm uppercase tracking-widest text-tertiary mb-2">Enlace URL (Slug)</label>
              <input required type="text" name="slug" value={formData.slug} onChange={handleChange} readOnly={isEditing} className={`${inputClass} ${isEditing ? 'opacity-50 cursor-not-allowed' : ''}`} />
            </div>
            <div>
              <label className="block text-xs font-label-sm uppercase tracking-widest text-tertiary mb-2">Tipo</label>
              <select name="type" value={formData.type} onChange={handleChange} className={inputClass}>
                <option value="service">Servicio de Organización</option>
                <option value="venue">Espacio / Salón</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-label-sm uppercase tracking-widest text-tertiary mb-2">Etiqueta Visual</label>
              <input type="text" name="category" value={formData.category} onChange={handleChange} className={inputClass} placeholder="Ej. Premium, Básico, Exterior" />
            </div>
            <div>
              <label className="block text-xs font-label-sm uppercase tracking-widest text-tertiary mb-2">Precio Base (Bs.)</label>
              <input type="number" name="price_amount" value={formData.price_amount} onChange={handleChange} className={inputClass} placeholder="Ej. 15000" />
            </div>
            <div>
              <label className="block text-xs font-label-sm uppercase tracking-widest text-tertiary mb-2">Capacidad Indicativa</label>
              <input type="text" name="capacity" value={formData.capacity} onChange={handleChange} className={inputClass} placeholder="Ej. 50 - 100 personas" />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[24px] border border-outline-variant/20 shadow-sm">
          <h3 className="font-headline-md text-2xl text-tertiary mb-6">Textos Descriptivos</h3>
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-label-sm uppercase tracking-widest text-tertiary mb-2">Eslogan (Frase inspiradora)</label>
              <input type="text" name="tagline" value={formData.tagline} onChange={handleChange} className={inputClass} placeholder="Una frase romántica o descriptiva..." />
            </div>
            <div>
              <label className="block text-xs font-label-sm uppercase tracking-widest text-tertiary mb-2">Descripción Completa</label>
              <textarea required name="description" value={formData.description} onChange={handleChange} rows="5" className={inputClass} placeholder="Describe detalladamente la propuesta..."></textarea>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[24px] border border-outline-variant/20 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline-md text-xl text-tertiary">Incluye</h3>
              <button type="button" onClick={addInclude} className="text-[10px] font-label-sm tracking-widest uppercase bg-secondary/10 text-secondary px-4 py-2 rounded-lg hover:bg-secondary/20 transition-colors">+ Añadir</button>
            </div>
            <div className="space-y-4">
              {includes.map((inc, index) => (
                <div key={index} className="flex gap-4 p-4 bg-surface-container-low rounded-xl border border-outline-variant/20">
                  <div className="flex-grow space-y-3">
                    <input type="text" placeholder="Ej: Decoración Floral" value={inc.title} onChange={(e) => updateInclude(index, 'title', e.target.value)} className="w-full bg-transparent border-b border-outline-variant/40 outline-none text-sm font-bold text-tertiary focus:border-secondary pb-1" />
                    <textarea placeholder="Detalles de la decoración..." value={inc.text} onChange={(e) => updateInclude(index, 'text', e.target.value)} rows="2" className="w-full bg-transparent outline-none text-xs text-on-surface-variant resize-none"></textarea>
                  </div>
                  <button type="button" onClick={() => removeInclude(index)} className="text-error hover:bg-error/10 w-8 h-8 rounded-full flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-lg">close</span>
                  </button>
                </div>
              ))}
              {includes.length === 0 && <p className="text-xs text-outline italic">No has agregado elementos incluidos.</p>}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[24px] border border-outline-variant/20 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline-md text-xl text-tertiary">No Incluye</h3>
              <button type="button" onClick={addNotInclude} className="text-[10px] font-label-sm tracking-widest uppercase bg-secondary/10 text-secondary px-4 py-2 rounded-lg hover:bg-secondary/20 transition-colors">+ Añadir</button>
            </div>
            <div className="space-y-3">
              {notIncludes.map((item, index) => (
                <div key={index} className="flex gap-2 items-center">
                  <input type="text" value={item} onChange={(e) => updateNotInclude(index, e.target.value)} placeholder="Ej: Catering y bebidas" className="flex-grow border border-outline-variant/40 bg-surface-container-low p-3 rounded-lg outline-none focus:border-secondary text-sm" />
                  <button type="button" onClick={() => removeNotInclude(index)} className="text-error hover:bg-error/10 w-10 h-10 rounded-lg flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-lg">delete</span>
                  </button>
                </div>
              ))}
              {notIncludes.length === 0 && <p className="text-xs text-outline italic">Lista de exclusiones vacía.</p>}
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[24px] border border-outline-variant/20 shadow-sm">
          <h3 className="font-headline-md text-2xl text-tertiary mb-6">Imágenes</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Foto de Portada */}
            <div className="col-span-1 border-2 border-dashed border-outline-variant/40 rounded-2xl p-6 flex flex-col items-center justify-center text-center bg-surface-container-lowest relative">
              <span className="font-label-sm text-xs tracking-widest uppercase text-tertiary mb-4 block">Foto Portada</span>
              {coverPreview ? (
                <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4 shadow-sm group">
                  <img src={coverPreview} alt="Portada" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={removeCoverImage}
                    className="absolute top-2 right-2 bg-red-600/90 text-white p-2 rounded-full hover:bg-red-700 transition-colors shadow-md flex items-center justify-center"
                    title="Eliminar portada"
                  >
                    <span className="material-symbols-outlined text-base">delete</span>
                  </button>
                </div>
              ) : (
                <span className="material-symbols-outlined text-4xl text-outline mb-4">image</span>
              )}
              <label className="text-[10px] font-label-sm tracking-widest uppercase bg-tertiary text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-tertiary/90 transition-colors w-full">
                {coverPreview ? 'Cambiar Portada' : 'Elegir Portada'}
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/jpg, image/webp, image/*"
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      setImageFile(e.target.files[0])
                    }
                  }}
                  className="hidden"
                />
              </label>
            </div>

            {/* Galería Adicional */}
            <div className="col-span-1 md:col-span-2 border-2 border-dashed border-outline-variant/40 rounded-2xl p-6 bg-surface-container-lowest">
              <div className="flex justify-between items-center mb-6">
                <span className="font-label-sm text-xs tracking-widest uppercase text-tertiary">Galería Adicional</span>
                <label className="text-[10px] font-label-sm tracking-widest uppercase bg-secondary text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-secondary/90 transition-colors">
                  + Subir Fotos
                  <input
                    type="file"
                    multiple
                    accept="image/png, image/jpeg, image/jpg, image/webp, image/*"
                    onChange={handleGalleryChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex flex-wrap gap-4">
                {/* Fotos existentes guardadas en Supabase */}
                {existingGallery.map((img, index) => (
                  <div key={`exist-${index}`} className="relative w-24 h-24 group rounded-xl overflow-hidden shadow-sm">
                    <img src={img.src} alt={img.alt || 'Foto galería'} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeExistingGalleryImage(index)}
                      className="absolute top-1 right-1 bg-red-600/90 text-white p-1.5 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity shadow-md flex items-center justify-center"
                      title="Eliminar de galería"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                  </div>
                ))}

                {/* Nuevas fotos pendientes de guardar */}
                {newGalleryFiles.map((file, index) => (
                  <div key={`new-${index}`} className="relative w-24 h-24 group rounded-xl overflow-hidden shadow-sm">
                    <img src={URL.createObjectURL(file)} alt="preview" className="w-full h-full object-cover opacity-75" />
                    <button
                      type="button"
                      onClick={() => removeNewGalleryFile(index)}
                      className="absolute top-1 right-1 bg-red-600/90 text-white p-1.5 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity shadow-md flex items-center justify-center"
                      title="Quitar foto"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                  </div>
                ))}

                {existingGallery.length === 0 && newGalleryFiles.length === 0 && (
                  <p className="text-xs text-outline italic w-full text-center py-6">No hay fotos en la galería.</p>
                )}
              </div>
            </div>
          </div>
        </div>

      </form>
    </div>
  )
}
