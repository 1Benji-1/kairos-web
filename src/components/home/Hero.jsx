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
          alt="KAIROS - Eventos por Daniela Vaca"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />
      </div>

      {/* Contenido central perfectamente alineado */}
      <div className="relative z-10 flex flex-col items-center max-w-4xl">

        {/* 1. Título principal: KAIROS en color dorado oficial (secondary) */}
        <h1 className="font-headline-lg text-6xl sm:text-7xl md:text-9xl tracking-[0.2em] font-normal mb-4 md:mb-6 text-secondary drop-shadow-[0_8px_16px_rgba(0,0,0,0.8)]">
          KAIROS
        </h1>

        {/* 2. Etiqueta "By Daniela Vaca" en blanco puro */}
        <div className="flex flex-col items-center">
          <div className="w-12 h-[1px] bg-white/80 mb-3 drop-shadow-md"></div>
          <span className="text-xs md:text-sm font-label-sm tracking-[0.3em] uppercase text-white/90 drop-shadow-md">
            By Daniela Vaca • Event Planner
          </span>
        </div>

      </div>

      {/* 3. Indicador de scroll estilo editorial anclado abajo */}
      <a
        href="#paquetes"
        className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10 group cursor-pointer opacity-80 hover:opacity-100 transition-opacity duration-300"
        aria-label="Descubrir propuestas"
      >
        <span className="text-[9px] md:text-[11px] font-label-sm tracking-[0.4em] uppercase text-white drop-shadow-md">
          Nuestras propuestas
        </span>
        {/* Línea fina vertical con degradado que invita a deslizar */}
        <div className="w-[1px] h-12 md:h-16 bg-gradient-to-b from-white to-transparent group-hover:h-20 transition-all duration-500"></div>
      </a>
    </section>
  )
}
