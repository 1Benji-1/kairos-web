export default function Hero() {
  return (
    <section
      className="relative min-h-[100dvh] w-full flex flex-col justify-center items-center text-center overflow-hidden px-6"
      id="inicio"
    >
      {/* Fondo fotográfico con velo suave */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero.jpg"
          alt="KAIROS - Bodas por Daniela Vaca"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/60" />
      </div>

      {/* Contenido central perfectamente alineado */}
      <div className="relative z-10 flex flex-col items-center max-w-4xl">

        {/* 1. Título principal */}
        <h1 className="font-headline-lg text-4xl sm:text-5xl md:text-7xl text-white font-normal leading-[1.1] drop-shadow-lg mb-2 md:mb-1">
          El arte de celebrar <br />
          <span className="font-script text-secondary text-5xl sm:text-6xl md:text-8xl font-normal drop-shadow-md">
            tu historia de amor
          </span>
        </h1>

        {/* 2. Etiqueta "By Daniela Vaca" más juntita al texto */}
        <div className="flex flex-col items-center mt-2 md:mt-0">
          <div className="w-12 h-[1px] bg-secondary/80 mb-3"></div>
          <span className="text-xs md:text-sm font-label-sm tracking-[0.3em] uppercase text-white/90">
            By Daniela Vaca • Wedding Planner
          </span>
        </div>

      </div>

      {/* 3. Indicador de scroll estilo editorial anclado abajo */}
      <a
        href="#paquetes"
        className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10 group cursor-pointer opacity-80 hover:opacity-100 transition-opacity duration-300"
        aria-label="Descubrir propuestas"
      >
        <span className="text-[9px] md:text-[11px] font-label-sm tracking-[0.4em] uppercase text-white">
          Nuestras propuestas
        </span>
        {/* Línea fina vertical con degradado que invita a deslizar */}
        <div className="w-[1px] h-12 md:h-16 bg-gradient-to-b from-white to-transparent group-hover:h-20 transition-all duration-500"></div>
      </a>
    </section>
  )
}
