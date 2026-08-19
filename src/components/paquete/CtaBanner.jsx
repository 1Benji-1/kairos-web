import { Link } from 'react-router-dom'

export default function CtaBanner() {
  return (
    <section className="bg-surface-container-low border border-outline-variant/30 rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        <span className="font-label-sm text-xs text-secondary tracking-[0.2em] uppercase mb-6 block">
          El Siguiente Paso
        </span>

        <h2 className="font-headline-lg text-4xl md:text-5xl text-tertiary mb-6">
          Comencemos a diseñar tu próximo evento
        </h2>

        <p className="font-body-lg text-lg text-on-surface-variant mb-12 leading-relaxed max-w-2xl mx-auto">
          Hablemos sobre tu visión. Reserva una consulta inicial y descubre cómo podemos dar vida a cada detalle de tu celebración, permitiéndote disfrutar de todo el proceso con absoluta tranquilidad.
        </p>

        <Link
          className="inline-flex items-center gap-3 bg-tertiary text-on-tertiary px-10 py-5 rounded font-label-sm text-xs tracking-[0.2em] uppercase hover:bg-tertiary/90 transition-all duration-300 hover:-translate-y-1 shadow-md"
          to="/#contacto"
        >
          Consultar Disponibilidad
          <span className="material-symbols-outlined text-sm">
            arrow_forward
          </span>
        </Link>
      </div>
    </section>
  )
}
