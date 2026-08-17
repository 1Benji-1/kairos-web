export default function SpecsAndServices({ includes, services, notIncludes }) {
  return (
    <div className="mb-24 space-y-24">

      {includes && includes.length > 0 && (
        <section className="bg-surface-container-low -mx-margin-mobile px-margin-mobile md:-mx-margin-desktop md:px-margin-desktop py-20 md:py-24 rounded-[40px] shadow-sm">
          <div className="max-w-container-max mx-auto">
            <div className="text-center mb-16">
              <span className="font-label-sm text-secondary tracking-[0.2em] uppercase mb-4 block">Detalles</span>
              <h2 className="font-headline-lg text-4xl md:text-5xl text-tertiary">¿Qué incluye la propuesta?</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
              {includes.map((item, index) => (
                <div key={index} className="flex flex-col border-t border-outline-variant/40 pt-8 group">
                  <span className="material-symbols-outlined text-secondary mb-6 text-4xl transition-transform duration-500 group-hover:-translate-y-2">
                    {item.icon || 'check'}
                  </span>
                  <h3 className="font-headline-md text-xl text-tertiary mb-4">
                    {item.title}
                  </h3>
                  <p className="text-on-surface-variant leading-loose">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {services && services.length > 0 && (
        <section className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-label-sm text-secondary tracking-[0.2em] uppercase mb-4 block">Metodología</span>
            <h2 className="font-headline-lg text-4xl md:text-5xl text-tertiary">Servicios Integrales</h2>
          </div>
          <div className="space-y-6">
            {services.map((item, index) => (
              <div key={index} className="flex flex-col md:flex-row gap-6 md:gap-10 items-start md:items-center bg-surface p-8 md:p-10 rounded-2xl border border-outline-variant/20 hover:border-secondary/50 transition-colors duration-500">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-secondary/10 text-secondary shrink-0">
                  <span className="material-symbols-outlined text-2xl">{item.icon || 'favorite'}</span>
                </div>
                <div>
                  <h3 className="font-headline-md text-xl text-tertiary mb-2">{item.title}</h3>
                  <p className="text-on-surface-variant leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {notIncludes && notIncludes.length > 0 && (
        <section className="max-w-3xl mx-auto pt-10">
          <div className="text-center bg-surface p-10 md:p-14 rounded-3xl border border-outline-variant/30">
            <h3 className="font-label-sm text-outline tracking-[0.2em] uppercase mb-10">Costos no incluidos en el paquete</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-left">
              {notIncludes.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-outline/40 text-sm">close</span>
                  <span className="text-on-surface-variant">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

    </div>
  )
}
