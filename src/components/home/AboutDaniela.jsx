export default function AboutDaniela() {
  return (
    <section className="py-24 md:py-32 px-margin-mobile md:px-margin-desktop bg-surface-container-low relative" id="sobre-daniela">
      <div className="max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center">

          <div className="w-[90%] max-w-[400px] md:max-w-none md:w-5/12 lg:w-4/12 relative z-10 mx-auto md:mx-0 flex justify-center">
            <div className="w-full relative aspect-[3/4] md:aspect-[4/5] overflow-hidden rounded-xl champagne-glow shadow-xl">
              <img
                className="w-full h-full object-cover object-[30%_15%] transition-transform duration-1000 hover:scale-105"
                src="/presentation.jpeg"
                alt="Daniela Vaca - Fundadora de Kairos"
                loading="lazy"
              />
            </div>
          </div>

          <div className="w-[95%] sm:w-[85%] md:w-7/12 lg:w-8/12 relative z-20 -mt-12 md:mt-0 md:-ml-8 lg:-ml-12 bg-surface p-8 md:p-12 lg:p-16 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.06)] border border-outline-variant/20 flex flex-col justify-center mx-auto md:mx-0">
            <div className="mb-6 md:mb-8">
              <span className="font-label-sm text-label-sm text-secondary tracking-[0.2em] uppercase mb-4 block">
                El Rostro detrás de Kairos
              </span>
              <h2 className="font-headline-lg text-4xl md:text-5xl lg:text-6xl text-tertiary">
                Conoce a Daniela
              </h2>
            </div>

            <p className="font-body-lg text-lg md:text-xl text-on-surface-variant mb-6 leading-relaxed">
              Con más de una década dedicada a diseñar celebraciones excepcionales, creo fielmente que
              <span className="text-secondary italic font-headline-md font-normal px-1">el verdadero lujo reside en la tranquilidad.</span>
            </p>

            <p className="font-body-md text-base text-on-surface-variant/90 mb-10 leading-loose">
              Mi enfoque se centra en comprender la visión única de cada cliente y traducirla en un evento impecable donde cada detalle fluye con absoluta naturalidad. Para mí, organizar un evento no es solo coordinar proveedores, es crear una experiencia memorable en un entorno de elegancia atemporal y cuidado meticuloso.
            </p>

            <div className="border-l-[2px] border-secondary pl-6 flex flex-col justify-center">
              <span className="block font-headline-md text-2xl md:text-3xl text-tertiary italic mb-2">
                Daniela Vaca
              </span>
              <span className="font-label-sm text-xs tracking-[0.15em] text-outline uppercase">
                Fundadora & Lead Planner
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
