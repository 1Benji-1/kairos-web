import { Link } from 'react-router-dom'

export default function CtaBanner() {
  return (
    <section className="bg-tertiary text-on-tertiary rounded-2xl p-12 text-center relative overflow-hidden">
      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        <span className="material-symbols-outlined text-secondary mb-6" style={{ fontSize: '48px' }}>
          calendar_month
        </span>
        <h2 className="font-headline-lg text-headline-lg mb-6">¿Lista para comenzar a planear?</h2>
        <p className="font-body-lg text-body-lg mb-10 text-on-tertiary/90">
          Asegura tu fecha y permítenos transformar tu visión en una realidad extraordinaria.
        </p>
        <Link
          className="inline-flex items-center gap-3 bg-secondary text-on-secondary px-8 py-4 rounded-full font-label-sm text-label-sm tracking-widest hover:bg-secondary-fixed-dim transition-transform duration-300 hover:scale-[1.02]"
          to="/#contacto"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
            chat
          </span>
          Consulta Disponibilidad para tu Fecha
        </Link>
      </div>
    </section>
  )
}
