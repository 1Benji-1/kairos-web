import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full text-center">
      <span className="font-label-sm text-label-sm text-secondary tracking-[0.2em] uppercase mb-4 block">404</span>
      <h1 className="font-headline-lg text-headline-lg text-tertiary mb-6">Página no encontrada</h1>
      <p className="text-on-surface-variant mb-10">La página que buscas no existe o fue movida.</p>
      <Link to="/" className="inline-block bg-tertiary text-on-tertiary px-6 py-3 rounded font-label-sm text-label-sm tracking-widest">
        Volver al Inicio
      </Link>
    </main>
  )
}
