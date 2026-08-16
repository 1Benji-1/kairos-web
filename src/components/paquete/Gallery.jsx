import { useRef } from 'react'

export default function Gallery({ images }) {
  const containerRef = useRef(null)

  function scroll(direction) {
    const el = containerRef.current
    if (!el) return
    const amount = el.clientWidth * 0.9
    el.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' })
  }

  return (
    <section className="mb-24 w-full relative group">
      <div
        ref={containerRef}
        className="flex overflow-x-auto gap-4 md:gap-gutter gallery-scroll snap-x snap-mandatory rounded-xl"
      >
        {images.map((img) => (
          <div
            key={img.src}
            className="w-[85vw] md:w-[60vw] shrink-0 snap-center relative aspect-[16/9] rounded-xl overflow-hidden champagne-glow"
          >
            <img className="object-cover w-full h-full" alt={img.alt} src={img.src} />
          </div>
        ))}
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 glass-panel px-4 py-2 rounded-full">
        <button className="text-tertiary hover:text-secondary transition-colors" onClick={() => scroll('left')}>
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
        <div className="w-1 h-1 bg-secondary rounded-full self-center" />
        <button className="text-tertiary hover:text-secondary transition-colors" onClick={() => scroll('right')}>
          <span className="material-symbols-outlined">chevron_right</span>
        </button>
      </div>
    </section>
  )
}
