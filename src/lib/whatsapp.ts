// Mensajes de WhatsApp para clientes. La administradora los envía a mano desde la app:
// se abren ya escritos en WhatsApp y los puede cambiar antes de enviarlos.

export type TemplateKind = 'confirm' | 'reject' | 'reschedule' | 'reminder' | 'cancel'

export const DEFAULT_TEMPLATES: Record<TemplateKind, string> = {
  confirm:
    'Hola {nombre} 👋, te confirmamos tu cita en {negocio} el {fecha} a las {hora} ({servicio}). ¡Te esperamos! 💈\n\nSi no puedes llegar, puedes cancelar aquí: {enlace}',
  reject:
    'Hola {nombre} 👋, gracias por reservar en {negocio}. Lamentablemente no tenemos espacio el {fecha} a las {hora}. ¿Te gustaría otro día u horario? Con gusto te ayudamos.',
  reschedule:
    'Hola {nombre} 👋, el horario que pediste ya no está disponible. ¿Te queda bien el {fecha} a las {hora} ({servicio})? Respóndenos para confirmarte. 💈',
  reminder:
    'Hola {nombre} 👋, te recordamos tu cita en {negocio} el {fecha} a las {hora} ({servicio}). ¡Te esperamos! 💈',
  cancel:
    'Hola {nombre} 👋, lamentamos avisarte que tuvimos que cancelar tu cita del {fecha} a las {hora} en {negocio}. ¿Te gustaría reservar otro día? Con gusto te ayudamos.',
}

export type TemplateVars = {
  nombre: string
  fecha: string
  hora: string
  servicio: string
  negocio: string
  enlace: string
}

/** Rellena {nombre}, {fecha}… Las variables vacías se quitan sin dejar huecos raros. */
export function fillTemplate(text: string, vars: TemplateVars) {
  return text
    .replace(/\{(nombre|fecha|hora|servicio|negocio|enlace)\}/g, (_, k: keyof TemplateVars) => vars[k] || '')
    .replace(/ \(\)/g, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/** Enlace de WhatsApp a un cliente (número de Guatemala si tiene 8 dígitos). */
export function waLink(phone: string, text: string) {
  let d = phone.replace(/\D/g, '')
  if (d.length === 8) d = `502${d}`
  return `https://wa.me/${d}?text=${encodeURIComponent(text)}`
}
