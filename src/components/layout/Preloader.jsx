import { useEffect, useState } from 'react'

export default function Preloader() {
  const [mounted, setMounted] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    // Da tiempo para que las fuentes y peticiones iniciales se asienten
    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(() => setMounted(false), 600) // tiempo de transición
    }, 900)

    return () => clearTimeout(timer)
  }, [])

  if (!mounted) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background transition-opacity duration-500 pointer-events-none ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <span className="font-headline-md text-3xl md:text-4xl tracking-[0.25em] text-tertiary animate-pulse">
          KAIROS
        </span>
        <div className="w-12 h-[1px] bg-secondary/60"></div>
        <span className="font-label-sm text-[10px] tracking-[0.3em] uppercase text-outline">
          Daniela Vaca
        </span>
      </div>
    </div>
  )
}
