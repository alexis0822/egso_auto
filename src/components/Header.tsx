import { useEffect, useId, useState } from 'react'

const links = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#oferta', label: 'Oferta' },
  { href: '#galeria', label: 'Galería' },
  { href: '#resenas', label: 'Reseñas' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#cotizar', label: 'Cotizar' },
  { href: '#contacto', label: 'Contacto' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [isMobileNav, setIsMobileNav] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const navId = useId()

  useEffect(() => {
    const query = window.matchMedia('(max-width: 719px)')
    const sync = () => {
      setIsMobileNav(query.matches)
      if (!query.matches) setOpen(false)
    }
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open && isMobileNav ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open, isMobileNav])

  useEffect(() => {
    const hero = document.getElementById('inicio')
    if (!hero) return

    const headerOffset = Math.round(
      parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.25,
    )

    const observer = new IntersectionObserver(
      ([entry]) => {
        setPastHero(!entry.isIntersecting)
      },
      { rootMargin: `-${headerOffset}px 0px 0px 0px`, threshold: 0 },
    )

    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const close = () => setOpen(false)

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand-mark" href="#inicio" onClick={close}>
          <img
            className="brand-mark__logo"
            src={`${import.meta.env.BASE_URL}logo-egso.png`}
            alt="E.G.S.O. Auto Wash & Detailing"
            width={971}
            height={720}
          />
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls={navId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="visually-hidden">Menú</span>
          <span className="nav-toggle__bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav
          id={navId}
          className={`site-nav${open ? ' is-open' : ''}`}
          aria-label="Principal"
          {...(isMobileNav && !open ? { inert: true } : {})}
        >
          <ul className="site-nav__list">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          className={`btn btn--primary header-cta${pastHero ? ' is-visible' : ''}`}
          href="#cotizar"
          onClick={close}
        >
          Cotiza por WhatsApp
        </a>
      </div>
    </header>
  )
}
