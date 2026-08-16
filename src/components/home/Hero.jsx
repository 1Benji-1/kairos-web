export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
      id="inicio"
    >
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA8YdX7SBy94F66ab7QHTt8vJK2tDRtORtXldHGeB1FV8D3TrAFAnyVSKxoG187lrVDtBwCFBoow5yntwf0VJu_HuSyf41E3FjnmAq3DQvfUSrlqe5aKsn1idP2Zrg6ie52LasOPutUC38eEh5WoPWYbzm3EHTfzQLqHcA2rQQrC9pZGOE6uvLVx9Ii8FaXJZCsN6qpqrZNVXeQXnaygHalVeyGR8wySHbL0LbPpWAj9eUFgtRQGI6j')",
          }}
        />
        <div className="absolute inset-0 bg-on-background/30 mix-blend-multiply" />
      </div>
      <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-[800px] mt-16 md:mt-0">
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary mb-6 drop-shadow-md">
          Diseñamos Momentos Inolvidables Para Tu Gran Día
        </h1>
        <p className="font-body-lg text-body-lg text-on-primary/90 mb-10 max-w-2xl mx-auto font-light drop-shadow">
          Organización de bodas a medida, selección de locales y coordinación integral de la mano de Daniela Vaca.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            className="w-full sm:w-auto bg-secondary text-on-secondary px-8 py-4 rounded font-label-sm text-label-sm tracking-widest hover:scale-[1.02] transition-transform duration-300 shadow-lg text-center"
            href="#paquetes"
          >
            Ver Paquetes de Bodas
          </a>
          <a
            className="w-full sm:w-auto border border-on-primary text-on-primary px-8 py-4 rounded font-label-sm text-label-sm tracking-widest hover:bg-on-primary/10 transition-colors duration-300 backdrop-blur-sm text-center"
            href="#contacto"
          >
            Hablar con Daniela
          </a>
        </div>
      </div>
    </section>
  )
}
