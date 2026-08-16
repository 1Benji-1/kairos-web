import { useState, useRef, useEffect } from 'react'
import { usePackages } from '../../hooks/usePackages'
import PackageCard from './PackageCard'

const AUTO_SCROLL_SPEED = 0.6
const RESUME_DELAY = 2000
const DRAG_THRESHOLD = 4
const LOOP_MIN_ITEMS = 3

export default function PackagesSection() {
  const { packages, loading } = usePackages()
  const [filter, setFilter] = useState('venue')
  const [isPaused, setIsPaused] = useState(false)

  const trackRef = useRef(null)
  const frameRef = useRef(null)
  const resumeTimeoutRef = useRef(null)
  const scrollPosRef = useRef(0)
  const directionRef = useRef(1)
  const isDraggingRef = useRef(false)
  const hasDraggedRef = useRef(false)
  const dragStartXRef = useRef(0)
  const dragStartScrollRef = useRef(0)

  const activePackages = packages.filter(pkg => pkg.is_active)
  const filteredPackages = activePackages.filter(pkg => pkg.type === filter)

  const shouldLoop = filteredPackages.length >= LOOP_MIN_ITEMS
  const trackPackages = shouldLoop ? [...filteredPackages, ...filteredPackages] : filteredPackages

  useEffect(() => {
    scrollPosRef.current = 0
    directionRef.current = 1
    if (trackRef.current) trackRef.current.scrollLeft = 0
  }, [filter])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function step() {
      const track = trackRef.current
      if (track && !isPaused && !prefersReducedMotion) {
        if (shouldLoop) {
          const half = track.scrollWidth / 2
          scrollPosRef.current += AUTO_SCROLL_SPEED
          if (half > 0 && scrollPosRef.current >= half) {
            scrollPosRef.current -= half
          }
        } else {
          const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
          scrollPosRef.current += AUTO_SCROLL_SPEED * directionRef.current
          if (scrollPosRef.current >= maxScroll) {
            scrollPosRef.current = maxScroll
            directionRef.current = -1
          } else if (scrollPosRef.current <= 0) {
            scrollPosRef.current = 0
            directionRef.current = 1
          }
        }
        track.scrollLeft = scrollPosRef.current
      }
      frameRef.current = requestAnimationFrame(step)
    }

    frameRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameRef.current)
  }, [isPaused, shouldLoop, filteredPackages.length])

  useEffect(() => {
    return () => {
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current)
    }
  }, [])

  function pauseThenResume() {
    setIsPaused(true)
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current)
    resumeTimeoutRef.current = setTimeout(() => setIsPaused(false), RESUME_DELAY)
  }

  function scrollByCard(direction) {
    const track = trackRef.current
    if (!track) return

    const firstCard = track.firstElementChild
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 320
    const gap = 32
    const step = cardWidth + gap

    let target
    if (shouldLoop) {
      const half = track.scrollWidth / 2
      target = scrollPosRef.current + direction * step
      if (half > 0) {
        if (target < 0) target += half
        else if (target >= half) target -= half
      }
    } else {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
      target = Math.min(maxScroll, Math.max(0, scrollPosRef.current + direction * step))
      directionRef.current = direction >= 0 ? 1 : -1
    }

    scrollPosRef.current = target
    pauseThenResume()
    track.scrollTo({ left: target, behavior: 'smooth' })
  }

  function handlePointerDown(e) {
    const track = trackRef.current
    if (!track) return

    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current)
    setIsPaused(true)
    hasDraggedRef.current = false

    if (e.pointerType === 'mouse') {
      isDraggingRef.current = true
      dragStartXRef.current = e.clientX
      dragStartScrollRef.current = track.scrollLeft
      track.setPointerCapture(e.pointerId)
    }
  }

  function handlePointerMove(e) {
    if (!isDraggingRef.current) return
    const track = trackRef.current
    if (!track) return

    const dx = e.clientX - dragStartXRef.current
    if (Math.abs(dx) > DRAG_THRESHOLD) hasDraggedRef.current = true

    let newScroll = dragStartScrollRef.current - dx

    if (shouldLoop) {
      const half = track.scrollWidth / 2
      if (newScroll < 0) {
        newScroll += half
        dragStartScrollRef.current += half
      } else if (newScroll >= half) {
        newScroll -= half
        dragStartScrollRef.current -= half
      }
    } else {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
      newScroll = Math.min(maxScroll, Math.max(0, newScroll))
    }

    track.scrollLeft = newScroll
    scrollPosRef.current = newScroll
  }

  function endDrag() {
    if (isDraggingRef.current && trackRef.current) {
      scrollPosRef.current = trackRef.current.scrollLeft
      directionRef.current = 1
    }
    isDraggingRef.current = false
    pauseThenResume()
  }

  function handleTouchEnd() {
    if (trackRef.current) scrollPosRef.current = trackRef.current.scrollLeft
    pauseThenResume()
  }

  function handleClickCapture(e) {
    if (hasDraggedRef.current) {
      e.preventDefault()
      e.stopPropagation()
      hasDraggedRef.current = false
    }
  }

  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop bg-background" id="paquetes">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-tertiary mb-4">Nuestras Propuestas</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto mb-8">
            Propuestas integrales diseñadas para adaptarse al estilo y alcance de tu evento.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setFilter('venue')}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-widest transition-colors ${filter === 'venue' ? 'bg-secondary text-white' : 'bg-surface-variant text-on-surface-variant hover:bg-secondary/20'}`}
            >
              ESPACIOS TODO INCLUIDO
            </button>
            <button
              onClick={() => setFilter('service')}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-widest transition-colors ${filter === 'service' ? 'bg-secondary text-white' : 'bg-surface-variant text-on-surface-variant hover:bg-secondary/20'}`}
            >
              ORGANIZACIÓN & DÍA D
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-center py-12 font-bold text-secondary">Cargando catálogo...</p>
        ) : filteredPackages.length === 0 ? (
          <p className="text-center py-12 font-bold text-secondary">No hay propuestas disponibles en esta categoría.</p>
        ) : (
          <div className="relative group">
            <button
              type="button"
              aria-label="Ver propuesta anterior"
              onClick={() => scrollByCard(-1)}
              className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-11 h-11 rounded-full bg-surface champagne-glow border border-outline-variant/40 items-center justify-center text-tertiary hover:bg-secondary hover:text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>

            <div
              ref={trackRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onPointerLeave={() => isDraggingRef.current && endDrag()}
              onTouchStart={() => { if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current); setIsPaused(true) }}
              onTouchEnd={handleTouchEnd}
              onClickCapture={handleClickCapture}
              className={`flex gap-8 overflow-x-auto gallery-scroll select-none cursor-grab active:cursor-grabbing ${shouldLoop ? 'marquee-fade' : 'md:justify-center'}`}
            >
              {trackPackages.map((pkg, index) => (
                <div key={`${pkg.id}-${index}`} className="w-[320px] sm:w-[360px] shrink-0">
                  <PackageCard pkg={pkg} />
                </div>
              ))}
            </div>

            <button
              type="button"
              aria-label="Ver siguiente propuesta"
              onClick={() => scrollByCard(1)}
              className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-11 h-11 rounded-full bg-surface champagne-glow border border-outline-variant/40 items-center justify-center text-tertiary hover:bg-secondary hover:text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
