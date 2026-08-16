export default function Footer() {
  return (
    <footer className="w-full py-12 bg-surface-container mt-auto">
      <div className="flex flex-col items-center gap-8 px-margin-mobile md:px-margin-desktop text-center max-w-container-max mx-auto">
        <div className="font-headline-md text-headline-md text-tertiary tracking-[0.2em]">
          KAIROS
        </div>
        <div className="flex gap-6 font-label-sm text-label-sm tracking-wide text-on-surface-variant">
          <a className="hover:text-secondary transition-all duration-200" href="#">Instagram</a>
          <a className="hover:text-secondary transition-all duration-200" href="#">Pinterest</a>
          <a className="hover:text-secondary transition-all duration-200" href="#">Facebook</a>
        </div>
        <div className="font-body-md text-body-md text-on-surface-variant text-sm opacity-70">
          © 2024 KAIROS by Daniela Vaca. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
