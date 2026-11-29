import { useCallback, useEffect, useId, useState, type FormEvent } from 'react'
import { useReveal } from '../hooks/useReveal'
import { isReviewsConfigured, supabase } from '../supabase'

type Review = {
  id: string
  name: string | null
  body: string
  created_at: string
}

const NAME_MAX = 80
const BODY_MIN = 2
const BODY_MAX = 500

function displayName(name: string | null) {
  const trimmed = name?.trim()
  return trimmed ? trimmed : 'Anónimo'
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('es-PR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function Reviews() {
  const ref = useReveal<HTMLDivElement>()
  const formId = useId()
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(isReviewsConfigured)
  const [loadError, setLoadError] = useState('')
  const [name, setName] = useState('')
  const [body, setBody] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [formMessage, setFormMessage] = useState('')
  const [formError, setFormError] = useState('')

  const loadReviews = useCallback(async () => {
    if (!supabase) return

    setLoadError('')
    const { data, error } = await supabase
      .from('reviews')
      .select('id, name, body, created_at')
      .order('created_at', { ascending: false })
      .limit(50)

    if (error) {
      setLoadError('No pudimos cargar las reseñas.')
      setReviews([])
    } else {
      setReviews((data ?? []) as Review[])
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!isReviewsConfigured) return
    void loadReviews()
  }, [loadReviews])

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormMessage('')
    setFormError('')

    if (honeypot.trim()) {
      setName('')
      setBody('')
      setHoneypot('')
      setFormMessage('Gracias. Tu reseña ya está publicada.')
      return
    }

    const trimmedBody = body.trim()
    const trimmedName = name.trim()

    if (trimmedBody.length < BODY_MIN) {
      setFormError('Escribe al menos 2 caracteres.')
      return
    }

    if (!supabase) return

    setSubmitting(true)
    const { error } = await supabase.from('reviews').insert({
      name: trimmedName || null,
      body: trimmedBody,
    })
    setSubmitting(false)

    if (error) {
      setFormError('No pudimos publicar la reseña. Inténtalo de nuevo.')
      return
    }

    setName('')
    setBody('')
    setFormMessage('Gracias. Tu reseña ya está publicada.')
    await loadReviews()
  }

  return (
    <section className="section reviews" id="resenas" aria-labelledby="resenas-title">
      <div className="section__inner">
        <div className="reveal" ref={ref}>
          <p className="section__label">Reseñas</p>
          <h2 className="section__title" id="resenas-title">
            Lo que dicen de nosotros
          </h2>
          <p className="section__intro">
            Cuéntanos cómo te fue. Puedes dejar tu nombre o publicar como anónimo.
          </p>
        </div>

        <div className="reviews-layout">
          <div className="reviews-list" aria-live="polite">
            {!isReviewsConfigured ? (
              <p className="reviews-empty">Las reseñas no están conectadas todavía.</p>
            ) : loading ? (
              <p className="reviews-empty">Cargando reseñas…</p>
            ) : loadError ? (
              <p className="reviews-empty">{loadError}</p>
            ) : reviews.length === 0 ? (
              <p className="reviews-empty">Sé el primero en dejar una reseña.</p>
            ) : (
              <ul className="review-cards">
                {reviews.map((review) => (
                  <li className="review-card" key={review.id}>
                    <div className="review-card__meta">
                      <p className="review-card__name">{displayName(review.name)}</p>
                      <time className="review-card__date" dateTime={review.created_at}>
                        {formatDate(review.created_at)}
                      </time>
                    </div>
                    <p className="review-card__body">{review.body}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <form className="reviews-form" onSubmit={onSubmit}>
            <div className="reviews-honeypot" aria-hidden="true">
              <label htmlFor={`${formId}-website`}>Sitio web</label>
              <input
                id={`${formId}-website`}
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor={`${formId}-name`}>Nombre</label>
              <input
                id={`${formId}-name`}
                name="name"
                type="text"
                autoComplete="name"
                maxLength={NAME_MAX}
                placeholder="Opcional — si lo dejas vacío, publicamos como Anónimo"
                value={name}
                disabled={!isReviewsConfigured || submitting}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor={`${formId}-body`}>Reseña</label>
              <textarea
                id={`${formId}-body`}
                name="body"
                required
                minLength={BODY_MIN}
                maxLength={BODY_MAX}
                rows={5}
                placeholder="¿Cómo te fue con el servicio?"
                value={body}
                disabled={!isReviewsConfigured || submitting}
                onChange={(event) => setBody(event.target.value)}
              />
            </div>

            <button
              className="btn btn--primary btn--block"
              type="submit"
              disabled={!isReviewsConfigured || submitting}
            >
              {submitting ? 'Publicando…' : 'Publicar reseña'}
            </button>

            {formMessage ? <p className="reviews-note reviews-note--ok">{formMessage}</p> : null}
            {formError ? <p className="reviews-note reviews-note--error">{formError}</p> : null}
          </form>
        </div>
      </div>
    </section>
  )
}
