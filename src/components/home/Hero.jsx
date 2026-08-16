export default function Hero() {
  return (
    <section
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
      id="inicio"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/hero.jpg"
          alt="KAIROS - Bodas por Daniela Vaca"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 w-full flex flex-col items-center justify-center text-center px-5 sm:px-8 md:px-margin-desktop py-20">
        <div className="max-w-2xl mx-auto">

          <h1 className="font-display-lg-mobile md:font-display-lg text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-on-primary font-normal leading-tight md:leading-[1.15] mb-5 drop-shadow-md">
            Organización de bodas y espacios exclusivos
          </h1>

          <p className="font-body-md text-sm sm:text-base md:text-lg text-on-primary/95 mb-8 sm:mb-10 max-w-xl mx-auto font-light drop-shadow leading-relaxed">
            Te acompaño desde la primera idea hasta el último instante de tu celebración. Diseñamos cada detalle para que vivas tu gran día con total tranquilidad y sin preocupaciones.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-6 w-full max-w-xs sm:max-w-none mx-auto">
            <a
              href="#paquetes"
              className="w-full sm:w-auto bg-secondary text-on-secondary px-6 py-3.5 sm:px-8 sm:py-4 rounded font-label-sm text-xs tracking-widest hover:scale-[1.02] transition-transform duration-300 shadow-lg text-center uppercase"
            >
              Ver paquetes y locales
            </a>
            <a
              href="#contacto"
              className="w-full sm:w-auto border border-on-primary text-on-primary px-6 py-3.5 sm:px-8 sm:py-4 rounded font-label-sm text-xs tracking-widest hover:bg-on-primary/10 transition-colors duration-300 backdrop-blur-sm text-center uppercase"
            >
              Hablar con Daniela
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
