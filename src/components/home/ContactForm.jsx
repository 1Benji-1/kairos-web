import { useState } from 'react'
import { usePackages } from '../../hooks/usePackages'

const inputClass =
  'block w-full border-0 border-b border-outline-variant bg-transparent py-2 px-0 focus:border-secondary focus:ring-0 font-body-md text-body-md'

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const { packages } = usePackages()

  // Solo mostramos en el select los paquetes que estén activos
  const activePackages = packages.filter(pkg => pkg.is_active)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop bg-background" id="contacto">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline-lg text-headline-lg text-tertiary mb-4">Diseñemos Tu Boda Soñada</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Completa el formulario para iniciar la conversación sobre tu gran día.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="bg-primary-container p-8 md:p-12 rounded-xl champagne-glow space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-label-sm text-outline-variant mb-2" htmlFor="name">
                Nombre Completo
              </label>
              <input className={inputClass} id="name" type="text" placeholder="Ej. Ana Gómez" />
            </div>
            <div>
              <label className="block text-sm font-label-sm text-outline-variant mb-2" htmlFor="email">
                Correo Electrónico
              </label>
              <input className={inputClass} id="email" type="email" placeholder="ejemplo@correo.com" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-label-sm text-outline-variant mb-2" htmlFor="phone">
                Teléfono
              </label>
              <input className={inputClass} id="phone" type="tel" placeholder="+591 70000000" />
            </div>
            <div>
              <label className="block text-sm font-label-sm text-outline-variant mb-2" htmlFor="date">
                Fecha Estimada
              </label>
              <input className={inputClass} id="date" type="text" placeholder="MM/AAAA" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-label-sm text-outline-variant mb-2" htmlFor="guests">
                Cantidad de Invitados
              </label>
              <input className={inputClass} id="guests" type="number" placeholder="100" />
            </div>
            <div>
              <label className="block text-sm font-label-sm text-outline-variant mb-2" htmlFor="package">
                Interés Principal
              </label>
              <select
                className={`${inputClass} text-on-surface-variant`}
                id="package"
                defaultValue=""
              >
                <option value="" disabled>
                  Selecciona una opción
                </option>
                {/* Cargamos las opciones dinámicamente desde Supabase */}
                {activePackages.map((pkg) => (
                  <option key={pkg.id || pkg.slug} value={pkg.slug}>
                    {pkg.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="pt-4 text-center">
            <button
              className="bg-tertiary text-on-tertiary px-8 py-4 rounded font-label-sm text-label-sm tracking-widest hover:bg-tertiary/90 hover:scale-[1.02] transition-all duration-300 w-full md:w-auto"
              type="submit"
            >
              Solicitar Propuesta Personalizada
            </button>
            {sent && (
              <p className="mt-4 font-label-sm text-label-sm text-secondary">
                ¡Gracias! Hemos recibido tu solicitud, Daniela te contactará pronto.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
