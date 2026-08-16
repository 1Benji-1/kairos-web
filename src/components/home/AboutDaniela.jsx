export default function AboutDaniela() {
  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop bg-surface-container-low" id="sobre-daniela">
      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1 rounded-xl overflow-hidden champagne-glow relative">
          <img
            className="w-full h-full object-cover aspect-[3/4]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_QcYTPQo5fbd-aKLfpsXlESv06EvgB22t196nuJQbN2jJqd8IkksfIWYf33Jng3P3k3S6ip9Pt8O77m1gzOTCFC0LLm5ufK33lmOxnNpLQcnAuXkl9Ssi17D1iJGTeA_Rxfy8SzSlmqzabwvCWIWJuY5-FHAT3uAVGj_hyq05taAp-qbREyx4JQBtij5S6spExVKEGl_WXwHTt9sYrBo5vXxSo68xXXUdt4LnLb_GGtuWmyR6byuS"
            alt="Daniela Vaca"
          />
        </div>
        <div className="order-1 md:order-2">
          <h2 className="font-headline-lg text-headline-lg text-tertiary mb-6">Conoce a Daniela Vaca</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6">
            Con más de una década dedicada a diseñar celebraciones excepcionales, creo que el verdadero lujo reside
            en la tranquilidad. Mi enfoque se centra en comprender la visión única de cada pareja y traducirla en un
            evento impecable donde cada detalle fluye con naturalidad.
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant mb-10">
            Para mí, organizar una boda no es solo coordinar proveedores, es tejer una historia, su historia, en un
            entorno de elegancia atemporal y cuidado meticuloso.
          </p>
          <div className="border-l-2 border-secondary pl-6">
            <span className="block font-headline-md text-headline-md text-tertiary italic mb-2">Daniela Vaca</span>
            <span className="font-label-sm text-label-sm tracking-widest text-outline">Fundadora & Lead Planner</span>
          </div>
        </div>
      </div>
    </section>
  )
}
