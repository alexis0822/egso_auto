import { INSTAGRAM_URL, buildWhatsAppUrl } from '../whatsapp'
import { useReveal } from '../hooks/useReveal'

export function Contact() {
  const ref = useReveal<HTMLDivElement>()
  const whatsappUrl = buildWhatsAppUrl({ vehicle: '', service: '', town: '' })

  return (
    <section className="section contact" id="contacto" aria-labelledby="contacto-title">
      <div className="section__inner contact__grid reveal" ref={ref}>
        <div>
          <p className="section__label">Contacto</p>
          <h2 className="section__title" id="contacto-title">
            Estamos listos cuando tú lo estés
          </h2>
          <p className="section__intro">
            Detailing móvil en el oeste de Puerto Rico. Escríbenos o síguenos para ver el trabajo
            en acción.
          </p>
          <p className="contact__credential">Certified Automotive Detailer</p>
          <img
            className="contact__logo"
            src={`${import.meta.env.BASE_URL}logo-egso.png`}
            alt="E.G.S.O. Auto Wash & Detailing"
            width={971}
            height={720}
          />
        </div>

        <ul className="contact__list">
          <li>
            <span className="contact__meta">WhatsApp</span>
            <br />
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              787-433-0378
            </a>
          </li>
          <li>
            <span className="contact__meta">Instagram</span>
            <br />
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              @e.g.s.o_detailing
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
