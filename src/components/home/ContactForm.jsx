import { useState } from 'react'
import { usePackages } from '../../hooks/usePackages'
import { supabase } from '../../lib/supabase'
import { sendTelegramNotification } from '../../lib/telegram'

const inputClass =
  'block w-full border-0 border-b border-tertiary/30 bg-transparent py-3 px-0 text-on-surface placeholder:text-on-surface-variant/50 focus:border-secondary focus:ring-0 focus:outline-none font-body-md text-base transition-colors rounded-none'

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const { packages } = usePackages()

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', date: '', guests: '', package: '', details: ''
  })

  const activePackages = packages.filter(pkg => pkg.is_active)

  function handleChange(e) {
    setFormData({ ...formData, [e.target.id]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.from('contactos').insert([formData])

    if (!error) {
      await sendTelegramNotification(formData)

      setSent(true)
      setFormData({ name: '', email: '', phone: '', date: '', guests: '', package: '', details: '' })
      setTimeout(() => setSent(false), 5000)
    } else {
      alert('Hubo un error al enviar el mensaje. Inténtalo de nuevo.')
    }

    setLoading(false)
  }

  return (
    <section className="py-24 md:py-32 px-margin-mobile md:px-margin-desktop bg-surface relative overflow-hidden" id="contacto">
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none mix-blend-multiply"></div>
      <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-tertiary-fixed-dim/30 rounded-full blur-[150px] pointer-events-none mix-blend-multiply"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="font-label-sm text-label-sm text-secondary tracking-[0.2em] uppercase mb-4 block">
            Comencemos a crear
          </span>
          <h2 className="font-headline-lg text-4xl md:text-5xl text-tertiary mb-6">
            Diseñemos tu Evento Ideal
          </h2>
          <p className="font-body-md text-lg text-on-surface-variant max-w-2xl mx-auto">
            Nos encantaría conocer los detalles de tu próxima celebración. Completa el siguiente formulario y Daniela se pondrá en contacto contigo a la brevedad.
          </p>
        </div>

        <div className="glass-panel p-8 md:p-14 lg:p-16 rounded-3xl border border-white/60 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)] relative">
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <label className="block text-xs font-label-sm text-tertiary/80 uppercase tracking-widest mb-2" htmlFor="name">
                  Nombre
                </label>
                <input className={inputClass} id="name" value={formData.name} onChange={handleChange} type="text" placeholder="Ej. Ana" required />
              </div>
              <div>
                <label className="block text-xs font-label-sm text-tertiary/80 uppercase tracking-widest mb-2" htmlFor="email">
                  Correo Electrónico
                </label>
                <input className={inputClass} id="email" value={formData.email} onChange={handleChange} type="email" placeholder="ejemplo@correo.com" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <label className="block text-xs font-label-sm text-tertiary/80 uppercase tracking-widest mb-2" htmlFor="phone">
                  Teléfono / WhatsApp
                </label>
                <input className={inputClass} id="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+591 70000000" required />
              </div>
              <div>
                <label className="block text-xs font-label-sm text-tertiary/80 uppercase tracking-widest mb-2" htmlFor="date">
                  Fecha Estimada
                </label>
                <input className={inputClass} id="date" value={formData.date} onChange={handleChange} type="text" placeholder="Día / Mes / Año" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <label className="block text-xs font-label-sm text-tertiary/80 uppercase tracking-widest mb-2" htmlFor="guests">
                  Cantidad de Invitados (Aprox.)
                </label>
                <input className={inputClass} id="guests" value={formData.guests} onChange={handleChange} type="number" placeholder="Ej. 150" />
              </div>
              <div>
                <label className="block text-xs font-label-sm text-tertiary/80 uppercase tracking-widest mb-2" htmlFor="package">
                  Servicio de Interés
                </label>
                <select className={`${inputClass} [&>option]:text-on-surface`} id="package" value={formData.package} onChange={handleChange}>
                  <option value="" disabled className="text-on-surface-variant">
                    Selecciona una opción
                  </option>
                  {activePackages.map((pkg) => (
                    <option key={pkg.id || pkg.slug} value={pkg.name}>
                      {pkg.name}
                    </option>
                  ))}
                  <option value="Aún no estoy segura / Otro">Aún no estoy segura / Otro</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-label-sm text-tertiary/80 uppercase tracking-widest mb-2" htmlFor="details">
                Cuéntanos sobre tu visión
              </label>
              <textarea className={`${inputClass} resize-none min-h-[100px]`} id="details" value={formData.details} onChange={handleChange} placeholder="¿Tienes algún estilo en mente? ¿Tipo de evento o locación preferida?"></textarea>
            </div>

            <div className="pt-8 flex flex-col items-center gap-4">
              <button disabled={loading} className="w-full md:w-auto min-w-[250px] bg-tertiary text-on-tertiary px-10 py-4 rounded font-label-sm text-xs tracking-[0.2em] uppercase hover:bg-tertiary/90 hover:-translate-y-1 transition-all duration-300 shadow-md disabled:opacity-50" type="submit">
                {loading ? 'Enviando...' : 'Solicitar Propuesta'}
              </button>

              {sent && (
                <p className="font-label-sm text-xs tracking-widest text-[#25D366] uppercase animate-pulse">
                  ¡Mensaje enviado con éxito!
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
