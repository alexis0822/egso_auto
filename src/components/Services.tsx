import { useReveal } from '../hooks/useReveal'

const groups = [
  {
    title: 'Lavados',
    items: [
      'Lavado básico interior y exterior',
      'Lavado detallado interior y exterior',
    ],
  },
  {
    title: 'Interior',
    items: [
      'Shampoo de interiores',
      'Shampoo de tapicería y muebles',
    ],
  },
  {
    title: 'Motor y pintura',
    items: [
      'Limpieza de motor',
      'Descontaminación de pintura',
    ],
  },
  {
    title: 'Restauración',
    items: [
      'Restauración de faros',
      'Restauración de plásticos',
      'Pulido de cristales',
    ],
  },
]

const paintHighlights = [
  {
    title: 'Corrección de pintura',
    body: 'Trabajo por etapas para nivelar defectos superficiales y devolver claridad y profundidad al color. Ideal antes de un sellador o ceramic coating.',
  },
  {
    title: 'Ceramic coating',
    body: 'Protección de larga duración sobre la pintura. Brillo intenso, rechazo al agua y mayor resistencia a suciedad, rayos UV y contaminación ambiental.',
  },
]

export function Services() {
  const ref = useReveal<HTMLDivElement>()
  const highlightsRef = useReveal<HTMLDivElement>()

  return (
    <section className="section services" id="servicios" aria-labelledby="servicios-title">
      <div className="section__inner">
        <div className="reveal" ref={ref}>
          <p className="section__label">Servicios</p>
          <h2 className="section__title" id="servicios-title">
            Detailing que se nota
          </h2>
          <p className="section__intro">
            Desde un lavado bien hecho hasta corrección y protección de pintura. Escoge lo que
            necesita tu vehículo — te orientamos por WhatsApp.
          </p>
        </div>

        <div className="service-grid">
          {groups.map((group, index) => (
            <article className="service-card" key={group.title}>
              <p className="service-card__index">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="service-card__title">{group.title}</h3>
              <ul className="service-card__list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="paint-highlights reveal" ref={highlightsRef}>
          <h3 className="paint-highlights__title">Corrección y cerámica</h3>
          <p className="paint-highlights__lede">
            Dos servicios clave para recuperar y proteger la pintura de tu vehículo.
          </p>
          <div className="paint-highlights__grid">
            {paintHighlights.map((item) => (
              <article className="paint-highlight" key={item.title}>
                <h4 className="paint-highlight__title">{item.title}</h4>
                <p className="paint-highlight__body">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
