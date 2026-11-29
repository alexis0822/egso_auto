import { useCallback, useEffect, useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const SLIDES = [
  {
    src: '/gallery/01-ram-rebel-azul.jpg?v=3',
    alt: 'RAM Rebel azul con acabado brillante',
    caption: 'Exterior · RAM Rebel',
  },
  {
    src: '/gallery/02-ram-rebel-interior.jpg?v=3',
    alt: 'Interior detallado de RAM Rebel',
    caption: 'Interior · RAM Rebel',
  },
  {
    src: '/gallery/03-tacoma-gris-detalle.jpg?v=3',
    alt: 'Detalle de pintura y rueda en Toyota Tacoma',
    caption: 'Detalle · Toyota Tacoma',
  },
  {
    src: '/gallery/04-lexus-interior.jpg?v=3',
    alt: 'Interior limpio de Lexus',
    caption: 'Interior · Lexus',
  },
  {
    src: '/gallery/05-waverunner.jpg?v=3',
    alt: 'Yamaha WaveRunner detallado',
    caption: 'Jet ski · Yamaha WaveRunner',
  },
  {
    src: '/gallery/06-lexus-rueda.jpg?v=3',
    alt: 'Rueda y pintura blanca de Lexus',
    caption: 'Ruedas · Lexus',
  },
  {
    src: '/gallery/07-ram-letrero.jpg?v=3',
    alt: 'RAM detallado con letrero de E.G.S.O.',
    caption: 'Servicio móvil · RAM 1500',
  },
  {
    src: '/gallery/08-tacoma-roja.jpg?v=3',
    alt: 'Toyota Tacoma roja levantada',
    caption: 'Exterior · Tacoma TRD',
  },
  {
    src: '/gallery/09-f150-gris.jpg?v=3',
    alt: 'Ford F-150 gris con brillo profundo',
    caption: 'Exterior · Ford F-150',
  },
  {
    src: '/gallery/10-bmw-x3.jpg?v=3',
    alt: 'BMW X3 blanca detallada',
    caption: 'Exterior · BMW X3',
  },
  {
    src: '/gallery/11-lincoln-navigator.jpg?v=3',
    alt: 'Lincoln Navigator negra con acabado espejo',
    caption: 'Exterior · Lincoln Navigator',
  },
  {
    src: '/gallery/12-tacoma-gris.jpg?v=3',
    alt: 'Toyota Tacoma gris metálica',
    caption: 'Exterior · Toyota Tacoma',
  },
  {
    src: '/gallery/13-banshee-atv.jpg?v=3',
    alt: 'Yamaha Banshee ATV en proceso de detailing',
    caption: 'Fourtrack · Yamaha Banshee',
  },
  {
    src: '/gallery/14-mercedes-amg.jpg?v=3',
    alt: 'Mercedes-AMG coupe con acabado premium',
    caption: 'Exterior · Mercedes-AMG',
  },
  {
    src: '/gallery/15-toyota-chr.jpg?v=3',
    alt: 'Toyota C-HR blanca detallada',
    caption: 'Exterior · Toyota C-HR',
  },
  {
    src: '/gallery/16-f150-trasera.jpg?v=3',
    alt: 'Vista trasera de Ford F-150 detallado',
    caption: 'Exterior · F-150 STX',
  },
  {
    src: '/gallery/17-lexus-tx.jpg?v=3',
    alt: 'Lexus TX blanca con brillo de showroom',
    caption: 'Exterior · Lexus TX',
  },
  {
    src: '/gallery/18-tacoma-roja-trasera.jpg?v=3',
    alt: 'Vista trasera de Toyota Tacoma TRD Sport roja',
    caption: 'Exterior · Tacoma TRD Sport',
  },
] as const

const INTERVAL_MS = 4500

export function Gallery() {
  const ref = useReveal<HTMLDivElement>()
  const [active, setActive] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  const goTo = useCallback((index: number) => {
    setActive((index + SLIDES.length) % SLIDES.length)
  }, [])

  const next = useCallback(() => goTo(active + 1), [active, goTo])
  const prev = useCallback(() => goTo(active - 1), [active, goTo])

  useEffect(() => {
    if (reduceMotion || paused) return
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % SLIDES.length)
    }, INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const section = document.getElementById('galeria')
      if (!section?.contains(document.activeElement) && document.activeElement !== document.body) {
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        next()
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        prev()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  const current = SLIDES[active]

  return (
    <section className="section gallery" id="galeria" aria-labelledby="galeria-title">
      <div className="section__inner">
        <div className="reveal" ref={ref}>
          <p className="section__label">Galería</p>
          <h2 className="section__title" id="galeria-title">
            El resultado se nota
          </h2>
          <p className="section__intro">
            Carros, interiores, jet skis y más — trabajo real de detailing móvil en el oeste.
          </p>
        </div>

        <div
          className="gallery-carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setPaused(false)
            }
          }}
        >
          <div className="gallery-carousel__stage" aria-live="polite">
            {SLIDES.map((slide, index) => (
              <figure
                key={slide.src}
                className={`gallery-carousel__slide${index === active ? ' is-active' : ''}`}
                aria-hidden={index !== active}
              >
                <img
                  src={`${import.meta.env.BASE_URL}${slide.src.slice(1)}`}
                  alt={slide.alt}
                  width={1440}
                  height={1920}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                />
              </figure>
            ))}
            <div className="gallery-carousel__veil" aria-hidden="true" />
            <p className="gallery-carousel__caption">{current.caption}</p>
          </div>

          <div className="gallery-carousel__controls">
            <button
              type="button"
              className="gallery-carousel__nav"
              onClick={prev}
              aria-label="Foto anterior"
            >
              ‹
            </button>
            <div className="gallery-carousel__dots" role="group" aria-label="Fotos de la galería">
              {SLIDES.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  className={`gallery-carousel__dot${index === active ? ' is-active' : ''}`}
                  aria-label={`${slide.caption} (${index + 1} de ${SLIDES.length})`}
                  aria-current={index === active ? 'true' : undefined}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>
            <button
              type="button"
              className="gallery-carousel__nav"
              onClick={next}
              aria-label="Foto siguiente"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
