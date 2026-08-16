export default function SpecsAndServices({ includes, services, notIncludes }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-24">

      {/* COLUMNA IZQUIERDA: ¿QUÉ INCLUYE? */}
      <section className="md:col-span-6 bg-primary-container rounded-xl p-8 md:p-12 champagne-glow flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="material-symbols-outlined text-secondary" style={{ fontSize: '32px' }}>
              domain
            </span>
            <h2 className="font-headline-md text-headline-md text-on-surface">Especificaciones Incluidas</h2>
          </div>
          <ul className="space-y-8">
            {includes?.map((item, index) => (
              <li key={index} className="flex gap-4">
                <span className="material-symbols-outlined text-outline mt-1">{item.icon || 'check_circle'}</span>
                <div>
                  <h3 className="font-label-sm text-label-sm text-on-surface uppercase tracking-wide mb-2">
                    {item.title}
                  </h3>
                  <p className="text-on-surface-variant">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* COLUMNA DERECHA: SERVICIOS Y ¿QUÉ NO INCLUYE? */}
      <section className="md:col-span-6 bg-surface-container rounded-xl p-8 md:p-12 champagne-glow flex flex-col gap-10">

        {/* SERVICIOS (Se mantiene por compatibilidad con datos viejos) */}
        {services && services.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-secondary" style={{ fontSize: '32px' }}>
                volunteer_activism
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface">Servicios Integrales</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {services.map((item, index) => (
                <div key={index} className="glass-panel p-6 rounded-lg">
                  <span className="material-symbols-outlined text-secondary mb-3 block">{item.icon}</span>
                  <h3 className="font-label-sm text-label-sm text-on-surface uppercase tracking-wide mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ¿QUÉ NO INCLUYE? (El nuevo bloque dinámico) */}
        {notIncludes && notIncludes.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-error" style={{ fontSize: '32px' }}>
                cancel
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface">Costos Externos (No Incluye)</h2>
            </div>
            <ul className="space-y-3 bg-surface p-6 rounded-lg border border-outline-variant/30">
              {notIncludes.map((item, index) => (
                <li key={index} className="flex gap-3 items-start">
                  <span className="material-symbols-outlined text-error/70 mt-0.5" style={{ fontSize: '20px' }}>
                    close
                  </span>
                  <span className="text-on-surface-variant text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

      </section>
    </div>
  )
}
