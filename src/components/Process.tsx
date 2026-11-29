import { useReveal } from '../hooks/useReveal'

const steps = [
  {
    title: 'Cuéntanos qué necesitas',
    body: 'Completa vehículo, servicio y pueblo para armar tu mensaje de cotización.',
  },
  {
    title: 'Abre WhatsApp',
    body: 'Te llevamos a un chat con un mensaje listo para editar. Tú decides cuándo enviarlo.',
  },
  {
    title: 'Recibe tu cotización',
    body: 'Te orientamos con opciones y disponibilidad según lo que pidas.',
  },
]

export function Process() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section className="section steps" id="proceso" aria-labelledby="proceso-title">
      <div className="section__inner">
        <div className="reveal" ref={ref}>
          <p className="section__label">Proceso</p>
          <h2 className="section__title" id="proceso-title">
            Cotizar es sencillo
          </h2>
          <p className="section__intro">
            Sin formularios complicados ni datos guardados. Solo una conversación directa.
          </p>
        </div>

        <ol className="steps-list">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
