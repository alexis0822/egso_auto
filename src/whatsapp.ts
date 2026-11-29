export const WHATSAPP_PHONE = '17874330378'
export const INSTAGRAM_URL = 'https://www.instagram.com/e.g.s.o_detailing/'

export type QuoteFields = {
  vehicle: string
  service: string
  town: string
}

export function buildQuoteMessage({ vehicle, service, town }: QuoteFields): string {
  const lines = [
    '¡Hola! Me interesa una cotización de E.G.S.O. Auto Wash & Detailing.',
  ]

  if (vehicle.trim()) {
    lines.push(`Vehículo: ${vehicle.trim()}`)
  }
  if (service.trim()) {
    lines.push(`Servicio: ${service.trim()}`)
  }
  if (town.trim()) {
    lines.push(`Pueblo: ${town.trim()}`)
  }

  lines.push('¿Me pueden orientar con disponibilidad y precio?')

  return lines.join('\n')
}

export function buildWhatsAppUrl(fields: QuoteFields): string {
  const text = encodeURIComponent(buildQuoteMessage(fields))
  return `https://wa.me/${WHATSAPP_PHONE}?text=${text}`
}

export function buildDirectWhatsAppUrl(): string {
  return `https://wa.me/${WHATSAPP_PHONE}`
}
