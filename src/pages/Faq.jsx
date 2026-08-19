import FaqTabs from '../components/faq/FaqTabs'
import { useFaqs } from '../hooks/useFaqs'

export default function Faq() {
  const { faqs, loading } = useFaqs()
  const activeFaqs = faqs.filter(cat => cat.is_active) // Filtramos solo las categorías activas

  return (
    <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop">
      <div className="max-w-[800px] mx-auto">
        <header className="text-center mb-16">
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-tertiary mb-6">
            Preguntas Frecuentes
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Todo lo que necesitas saber para que tu evento sea perfecto, organizado de manera clara y transparente.
          </p>
        </header>

        {loading ? (
          <p className="text-center py-12 text-secondary font-bold">Cargando preguntas frecuentes...</p>
        ) : activeFaqs.length > 0 ? (
          <FaqTabs categories={activeFaqs} />
        ) : (
          <p className="text-center py-12 text-on-surface-variant">No hay preguntas frecuentes disponibles por el momento.</p>
        )}

        <div className="mt-20 text-center bg-primary-container/50 rounded-xl p-10 border border-outline-variant/30">
          <h3 className="font-headline-lg text-headline-lg text-tertiary mb-4">¿Tienes otra duda?</h3>
          <p className="mb-8 text-on-surface-variant">
            Escríbenos directamente por WhatsApp y te responderemos a la brevedad.
          </p>
          <a
            className="inline-flex items-center gap-2 bg-tertiary text-on-tertiary px-8 py-4 rounded hover:bg-tertiary/90 transition-all font-label-sm text-label-sm tracking-widest"
            href="https://wa.me/+59160844973"
            target="_blank"
            rel="noreferrer"
          >
            <span className="material-symbols-outlined">chat</span>
            Contactar por WhatsApp
          </a>
        </div>
      </div>
    </main>
  )
}
