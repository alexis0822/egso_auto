import { WHATSAPP_PHONE } from '../whatsapp'
import { useReveal } from '../hooks/useReveal'

const included = [
  'Lavado detallado (interior y exterior)',
  'Lavado de motor',
  'Un paso de pulido',
  'Sellador de 1 año',
]

const vehicles = ['Carros', 'SUVs', 'Pick-ups', 'Jeeps', 'Van']

const offerWhatsAppUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
  '¡Hola! Me interesa la Oferta Pa Que Brille ($300). ¿Me pueden orientar con disponibilidad?',
)}`

export function Offer() {
  const ref = useReveal<HTMLDivElement>()
  const whatsappUrl = offerWhatsAppUrl

  return (
    <section className="section offer" id="oferta" aria-labelledby="oferta-title">
      <div className="section__inner">
        <div className="offer-panel reveal" ref={ref}>
          <div className="offer-panel__copy">
            <p className="section__label">Oferta</p>
            <h2 className="offer-panel__title" id="oferta-title">
              Oferta <em>Pa Que</em> <span>Brille</span>
            </h2>
            <p className="offer-panel__badge">Paquete completo</p>
            <p className="section__intro offer-panel__intro">
              Un paquete completo para dejar tu vehículo con brillo de showroom — por tan solo
              $300, en todo tipo de vehículo.
            </p>

            <p className="offer-panel__includes-label">Incluye</p>
            <ul className="offer-panel__list">
              {included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="offer-panel__vehicles-label">Todo tipo de vehículo</p>
            <p className="offer-panel__vehicles">
              {vehicles.map((type, index) => (
                <span key={type}>
                  {index > 0 ? <span className="offer-panel__sep" aria-hidden="true">|</span> : null}
                  {type}
                </span>
              ))}
            </p>
          </div>

          <div className="offer-panel__aside">
            <p className="offer-panel__price">
              <span className="offer-panel__price-label">Por tan solo</span>
              <span className="offer-panel__price-value">$300</span>
            </p>
            <a className="btn btn--primary btn--block btn--pill" href="#cotizar">
              Cotiza y agenda tu cita
            </a>
            <a
              className="offer-panel__phone"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  fill="currentColor"
                  d="M6.62 10.79a15.15 15.15 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.02l-2.2 2.19z"
                />
              </svg>
              787-433-0378
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
