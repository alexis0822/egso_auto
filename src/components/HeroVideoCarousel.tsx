import { useCallback, useEffect, useRef, useState } from 'react'

const VIDEOS = [
  '/videos/IMG_5074.MP4',
  '/videos/IMG_5467.MP4',
  '/videos/IMG_6832.MP4',
  '/videos/IMG_6947.MP4',
  '/videos/IMG_7126.MP4',
] as const

export function HeroVideoCarousel() {
  const [active, setActive] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(false)
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([])

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  const playActive = useCallback(
    (index: number) => {
      videoRefs.current.forEach((video, i) => {
        if (!video) return
        if (i === index) {
          video.currentTime = 0
          const playPromise = video.play()
          if (playPromise) {
            playPromise.catch(() => {
              /* Autoplay can be blocked; overlay still covers the frame. */
            })
          }
        } else {
          video.pause()
        }
      })
    },
    [],
  )

  useEffect(() => {
    playActive(active)
  }, [active, playActive])

  useEffect(() => {
    if (reduceMotion) {
      videoRefs.current.forEach((video) => video?.pause())
      return
    }

    const current = videoRefs.current[active]
    if (!current) return

    const onEnded = () => {
      setActive((index) => (index + 1) % VIDEOS.length)
    }

    current.addEventListener('ended', onEnded)
    return () => current.removeEventListener('ended', onEnded)
  }, [active, reduceMotion])

  const goTo = (index: number) => {
    setActive(index)
  }

  return (
    <div className="hero-carousel">
      {VIDEOS.map((src, index) => (
        <video
          key={src}
          ref={(node) => {
            videoRefs.current[index] = node
          }}
          className={`hero-carousel__video${index === active ? ' is-active' : ''}`}
          src={`${import.meta.env.BASE_URL}${src.slice(1)}`}
          muted
          playsInline
          preload={index === 0 || index === active ? 'auto' : 'metadata'}
          loop={reduceMotion}
          aria-hidden="true"
          tabIndex={-1}
        />
      ))}
      <div className="hero-carousel__veil" aria-hidden="true" />
      {!reduceMotion && (
        <div className="hero-carousel__dots" role="group" aria-label="Videos del hero">
          {VIDEOS.map((src, index) => (
            <button
              key={src}
              type="button"
              className={`hero-carousel__dot${index === active ? ' is-active' : ''}`}
              aria-label={`Mostrar video ${index + 1} de ${VIDEOS.length}`}
              aria-current={index === active ? 'true' : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
