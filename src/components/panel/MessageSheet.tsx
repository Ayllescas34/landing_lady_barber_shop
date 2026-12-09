'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState, useTransition } from 'react'
import { freeSlotsFor, rescheduleAppointment, setAppointmentStatus } from '@/app/(panel)/panel/actions'
import { TIME_OPTIONS, formatDateLong, formatTime12, todayKey } from '@/lib/time'
import { DEFAULT_TEMPLATES, type TemplateKind, fillTemplate, waLink } from '@/lib/whatsapp'
import Sheet from './Sheet'
import type { PanelAppt } from './types'

export type Templates = Record<TemplateKind, string>

const COPY: Record<TemplateKind, { title: string; action?: string; cls?: string; done: string }> = {
  confirm: { title: 'Aceptar cita', action: '✅ Aceptar cita', cls: 'bg-green-600 text-white', done: 'Cita aceptada.' },
  reject: { title: 'Rechazar cita', action: '✕ Rechazar cita', cls: 'bg-red-600 text-white', done: 'Cita rechazada. El horario quedó libre.' },
  reschedule: {
    title: 'Proponer otro horario',
    action: '🕑 Cambiar a este horario',
    cls: 'bg-navy text-white',
    done: 'Horario cambiado. Queda "por confirmar" hasta que el cliente te responda.',
  },
  cancel: { title: 'Cancelar cita', action: '⛔ Cancelar cita', cls: 'bg-red-600 text-white', done: 'Cita cancelada. El horario quedó libre.' },
  reminder: { title: 'Enviar recordatorio', done: '' },
}

const field = 'w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-[17px]'

export function hasPhone(phone: string) {
  return phone.replace(/\D/g, '').length >= 8
}

/**
 * Paso 1: (si aplica) guardar el cambio — aceptar, rechazar, mover…
 * Paso 2: abrir WhatsApp con el mensaje ya escrito (se puede cambiar antes de enviar).
 * Se monta de nuevo cada vez que se abre (key) y recibe una copia fija de la cita, así
 * no se reinicia cuando la lista se actualiza al guardar.
 */
export default function MessageSheet({
  appt: a,
  kind,
  templates,
  businessName,
  onClose,
}: {
  appt: PanelAppt
  kind: TemplateKind | null
  templates: Templates
  businessName: string
  onClose: () => void
}) {
  const router = useRouter()
  const [busy, start] = useTransition()
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [date, setDate] = useState(a.dateKey)
  const [time, setTime] = useState(a.time)
  const [slots, setSlots] = useState<string[] | null>(null)
  const [text, setText] = useState('')

  const copy = kind ? COPY[kind] : null
  const needsAction = Boolean(copy?.action)

  // Mensaje inicial (y cada vez que cambia el día/hora propuestos)
  useEffect(() => {
    if (!kind) return
    setText(
      fillTemplate(templates[kind] || DEFAULT_TEMPLATES[kind], {
        nombre: a.name.trim().split(/\s+/)[0] || a.name,
        fecha: formatDateLong(kind === 'reschedule' ? date : a.dateKey),
        hora: formatTime12(kind === 'reschedule' ? time : a.time),
        servicio: a.service || '',
        negocio: businessName,
        enlace: a.manageUrl,
      }),
    )
    // Solo se reescribe al cambiar el día/hora propuestos: así no se pierde lo que ella editó
    // cuando la lista se actualiza después de guardar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, time])

  // Horarios libres del día elegido (para "otro horario")
  useEffect(() => {
    if (kind !== 'reschedule' || !date) return
    let alive = true
    setSlots(null)
    freeSlotsFor(date, a.duration, a.id).then((s) => alive && setSlots(s))
    return () => {
      alive = false
    }
  }, [kind, date, a.duration, a.id])

  const close = () => {
    if (done) router.refresh()
    onClose()
  }

  const act = () =>
    start(async () => {
      setError(null)
      const r =
        kind === 'confirm'
          ? await setAppointmentStatus(a.id, 'confirmed')
          : kind === 'reject' || kind === 'cancel'
            ? await setAppointmentStatus(a.id, 'cancelled')
            : kind === 'reschedule'
              ? await rescheduleAppointment(a.id, date, time)
              : { ok: true as const }
      if (!r.ok) return setError(r.error)
      setDone(true)
    })

  const phoneOk = hasPhone(a.phone)
  const showSend = !needsAction || done

  return (
    <Sheet open={Boolean(kind)} onClose={close} title={copy ? `${copy.title} · ${a.name}` : ''}>
      {copy && (
        <div className="space-y-4">
          <p className="text-[15px] text-gray-600">
            {a.service || 'Sin servicio'} · {formatDateLong(a.dateKey)} a las {formatTime12(a.time)}
          </p>

          {kind === 'reschedule' && !done && (
            <div className="space-y-3 rounded-2xl bg-paper p-4">
              <div>
                <label className="mb-1 block text-[15px] font-semibold text-gray-700">Nuevo día</label>
                <input type="date" className={field} min={todayKey()} value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div>
                <p className="mb-2 text-[15px] font-semibold text-gray-700">Horarios libres ese día</p>
                {slots === null ? (
                  <p className="text-[15px] text-gray-500">Buscando…</p>
                ) : slots.length === 0 ? (
                  <p className="text-[15px] text-gray-600">
                    Ese día no tiene horarios libres de citas. Puedes elegir una hora abajo o abrir el día en <b>Días</b>.
                  </p>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    {slots.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setTime(s)}
                        className={`rounded-xl py-3 text-[15px] font-bold ${time === s ? 'bg-navy text-white' : 'bg-white text-navy'}`}
                      >
                        {formatTime12(s)}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <label className="mb-1 block text-[15px] font-semibold text-gray-700">O cualquier otra hora</label>
                <select className={field} value={time} onChange={(e) => setTime(e.target.value)}>
                  {TIME_OPTIONS.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {done && <p className="rounded-xl bg-green-50 p-3 text-[16px] font-semibold text-green-800">✅ {copy.done}</p>}

          <div>
            <label className="mb-1 block text-[15px] font-semibold text-gray-700" htmlFor="wa-text">
              {done ? 'Ahora envíale este mensaje (puedes cambiarlo):' : 'Mensaje por WhatsApp (puedes cambiarlo):'}
            </label>
            <textarea id="wa-text" className={`${field} min-h-[150px] leading-snug`} value={text} onChange={(e) => setText(e.target.value)} />
          </div>

          {needsAction && !done && (
            <button type="button" disabled={busy} onClick={act} className={`w-full rounded-2xl p-4 text-[18px] font-bold ${copy.cls}`}>
              {busy ? 'Guardando…' : copy.action}
            </button>
          )}

          {showSend &&
            (phoneOk ? (
              <a
                href={waLink(a.phone, text)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] p-4 text-[18px] font-bold text-white"
              >
                📲 Enviar por WhatsApp
              </a>
            ) : (
              <p className="rounded-xl bg-amber-50 p-3 text-[15px] text-amber-800">
                Este cliente no tiene un número de teléfono válido ({a.phone}). Avísale por otro medio.
              </p>
            ))}

          {done && (
            <button type="button" onClick={close} className="w-full py-2 text-center text-[16px] font-semibold text-gray-500 underline">
              Cerrar sin enviar mensaje
            </button>
          )}

          {error && <p className="font-semibold text-barber">{error}</p>}
        </div>
      )}
    </Sheet>
  )
}
