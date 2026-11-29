import { useId, useMemo, useState, type FormEvent } from 'react'
import { buildQuoteMessage, buildWhatsAppUrl } from '../whatsapp'
import { useReveal } from '../hooks/useReveal'

const serviceOptions = [
  '',
  'Lavado básico interior y exterior',
  'Lavado detallado interior y exterior',
  'Shampoo de interiores',
  'Shampoo de tapicería y muebles',
  'Limpieza de motor',
  'Descontaminación de pintura',
  'Corrección de pintura',
  'Ceramic coating',
  'Restauración de faros',
  'Restauración de plásticos',
  'Pulido de cristales',
  'Otro / combinación',
]

export function QuoteForm() {
  const ref = useReveal<HTMLDivElement>()
  const formId = useId()
  const [vehicle, setVehicle] = useState('')
  const [service, setService] = useState('')
  const [town, setTown] = useState('')

  const fields = useMemo(() => ({ vehicle, service, town }), [vehicle, service, town])
  const preview = useMemo(() => buildQuoteMessage(fields), [fields])
  const whatsappUrl = useMemo(() => buildWhatsAppUrl(fields), [fields])

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="section quote" id="cotizar" aria-labelledby="cotizar-title">
      <div className="section__inner">
        <div className="quote-panel reveal" ref={ref}>
          <div>
            <p className="section__label">Cotización</p>
            <h2 className="section__title" id="cotizar-title">
              Habla con nosotros
            </h2>
            <p className="section__intro">
              Completa lo que quieras. Abrimos WhatsApp con un mensaje en español listo para
              revisar y editar. No enviamos nada por ti ni guardamos tu información.
            </p>
            <p className="quote-note">Vista previa del mensaje:</p>
            <pre className="quote-preview" aria-live="polite">
              {preview}
            </pre>
          </div>

          <form className="quote-form" onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor={`${formId}-vehicle`}>
                Vehículo <span className="optional">(opcional)</span>
              </label>
              <input
                id={`${formId}-vehicle`}
                name="vehicle"
                type="text"
                autoComplete="off"
                placeholder="Ej. Toyota Corolla 2019"
                value={vehicle}
                onChange={(event) => setVehicle(event.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor={`${formId}-service`}>
                Servicio <span className="optional">(opcional)</span>
              </label>
              <select
                id={`${formId}-service`}
                name="service"
                value={service}
                onChange={(event) => setService(event.target.value)}
              >
                <option value="">Selecciona un servicio</option>
                {serviceOptions.filter(Boolean).map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor={`${formId}-town`}>
                Pueblo <span className="optional">(opcional)</span>
              </label>
              <input
                id={`${formId}-town`}
                name="town"
                type="text"
                autoComplete="address-level2"
                placeholder="Ej. Mayagüez"
                value={town}
                onChange={(event) => setTown(event.target.value)}
              />
            </div>

            <button className="btn btn--primary btn--block" type="submit">
              Cotiza por WhatsApp
            </button>
            <p className="quote-note">
              También puedes{' '}
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                abrir el enlace directo
              </a>
              .
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
