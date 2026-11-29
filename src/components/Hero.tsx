import { HeroVideoCarousel } from './HeroVideoCarousel'

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-brand">
      <div className="hero__visual">
        <HeroVideoCarousel />
      </div>
      <div className="hero__content">
        <p className="hero__eyebrow">Detailing móvil · Oeste de Puerto Rico</p>
        <h1 className="hero__brand" id="hero-brand">
          E.G.S.O.
          <span>Auto Wash & Detailing</span>
        </h1>
        <p className="hero__headline">La diferencia está en los detalles.</p>
        <p className="hero__lede">
          Cuidado premium para tu vehículo, donde estés. Acabado limpio, profundo y con carácter.
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#cotizar">
            Cotiza por WhatsApp
          </a>
          <a className="btn btn--ghost" href="#servicios">
            Ver servicios
          </a>
        </div>
      </div>
    </section>
  )
}
