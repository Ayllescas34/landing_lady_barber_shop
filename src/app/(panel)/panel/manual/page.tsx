import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Manual de uso · Mi agenda',
  description: 'Cómo usar la app “Mi agenda” y el panel de la página, paso a paso.',
  robots: { index: false, follow: false },
}

const TOC = [
  ['inicio', 'Cómo está armado todo'],
  ['instalar', '1. Instalar la app en el teléfono'],
  ['avisos', '2. Activar los avisos de reservas'],
  ['nueva', '3. Llegó una reserva nueva'],
  ['citas', '4. Manejar las citas del día'],
  ['agregar', '5. Agregar una cita a mano'],
  ['dias', '6. Días y horarios de citas'],
  ['pausar', '7. Pausar las reservas'],
  ['fotos', '8. Subir fotos'],
  ['precios', '9. Cambiar precios'],
  ['mensajes', '10. Mensajes de la página'],
  ['cliente', '11. Lo que ve el cliente'],
  ['computadora', '12. Panel en la computadora'],
  ['problemas', '13. Problemas y preguntas'],
] as const

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm">
      <h2 className="text-lg font-bold text-navy">{title}</h2>
      <div className="mt-3 space-y-4 text-[16px] leading-relaxed text-ink/85">{children}</div>
    </section>
  )
}

function Steps({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-[14px] font-bold text-white">
            {i + 1}
          </span>
          <span className="min-w-0 pt-0.5">{item}</span>
        </li>
      ))}
    </ol>
  )
}

function Tip({ children, tone = 'info' }: { children: React.ReactNode; tone?: 'info' | 'warn' }) {
  return (
    <p className={`rounded-xl p-3 text-[15px] ${tone === 'warn' ? 'bg-amber-100 text-amber-900' : 'bg-paper text-ink/80'}`}>
      {children}
    </p>
  )
}

function Btn({ children, cls = 'bg-gray-100 text-navy' }: { children: React.ReactNode; cls?: string }) {
  return <span className={`inline-block whitespace-nowrap rounded-lg px-2 py-0.5 text-[15px] font-bold ${cls}`}>{children}</span>
}

const green = 'bg-green-600 text-white'
const red = 'bg-red-50 text-red-700'
const wa = 'bg-[#25D366] text-white'

export default function ManualPage() {
  return (
    <div className="min-h-screen pb-12">
      <header className="sticky top-0 z-30 bg-navy text-paper shadow" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3">
          <Link href="/panel?tab=mas" className="rounded-full bg-white/10 p-2" aria-label="Volver a la app">
            <ChevronLeft size={24} />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-lg uppercase leading-tight tracking-wide">Manual de uso</p>
            <p className="truncate text-sm text-paper/70">Mi agenda · paso a paso</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/panel-icons/icon-192.png" alt="" className="h-10 w-10 rounded-full bg-white" />
        </div>
      </header>

      <main className="mx-auto max-w-2xl space-y-4 px-4 pt-4">
          <nav className="rounded-2xl bg-white p-4 shadow-sm" aria-label="Contenido" id="contenido">
            <p className="mb-3 text-lg font-bold text-navy">📖 ¿Qué necesitas hacer?</p>
            <ul className="space-y-1.5">
              {TOC.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="flex items-center justify-between rounded-xl bg-paper px-4 py-3 text-[16px] font-semibold text-navy">
                    {label}
                    <span className="text-gray-400">›</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <Section id="inicio" title="Cómo está armado todo">
            <p>Hay dos lugares para manejar la barbería:</p>
            <ul className="space-y-3">
              <li>
                📱 <b>La app “Mi agenda”</b> (en el teléfono): para el día a día. Ahí llegan las reservas, se aceptan o
                rechazan, se abren o cierran días, se suben fotos y se cambian precios.
              </li>
              <li>
                💻 <b>El panel en la computadora</b> (<b>/admin</b>): para cosas que se cambian pocas veces, como los
                textos de la página, los servicios, el equipo, el catálogo y los mensajes de WhatsApp ya escritos.
              </li>
            </ul>
            <Tip>
              Las dos usan el <b>mismo correo y contraseña</b>. Lo que cambias en una se ve al instante en la otra y en
              la página web.
            </Tip>
          </Section>

          <Section id="instalar" title="1. Instalar la app en el teléfono">
            <p className="font-semibold">En iPhone (Safari):</p>
            <Steps
              items={[
                <>Abre <b>Safari</b> y entra a la página, agregando <b>/panel</b> al final de la dirección.</>,
                <>Inicia sesión con tu correo y contraseña.</>,
                <>Toca el botón <b>Compartir</b> (el cuadrito con una flecha hacia arriba).</>,
                <>Elige <b>“Agregar a pantalla de inicio”</b> y luego <b>Agregar</b>.</>,
                <>Desde ahora abre siempre la app desde el ícono <b>“Mi agenda”</b> de tu pantalla de inicio.</>,
              ]}
            />
            <p className="font-semibold">En Android (Chrome):</p>
            <Steps
              items={[
                <>Abre <b>Chrome</b> y entra a la página con <b>/panel</b> al final.</>,
                <>Inicia sesión.</>,
                <>Toca <Btn cls={green}>Instalar la app</Btn> (o el menú ⋮ → <b>Instalar app</b>).</>,
                <>Abre <b>“Mi agenda”</b> desde el ícono que apareció.</>,
              ]}
            />
            <Tip>
              Abajo de la app hay 5 botones: <b>Citas</b>, <b>Días</b>, <b>Fotos</b>, <b>Precios</b> y <b>Más</b>.
            </Tip>
          </Section>

          <Section id="avisos" title="2. Activar los avisos de reservas">
            <p>Para que el teléfono suene cada vez que alguien reserva:</p>
            <Steps
              items={[
                <>Abre la app <b>Mi agenda</b> (desde el ícono, no desde el navegador).</>,
                <>Ve a <b>Más</b> y toca <Btn cls={green}>Activar avisos</Btn>.</>,
                <>Cuando el teléfono pregunte, toca <b>Permitir</b>.</>,
                <>Toca <b>“Enviarme un aviso de prueba”</b>. Si te llega, ya está listo.</>,
              ]}
            />
            <Tip tone="warn">
              En iPhone los avisos solo funcionan si la app está agregada a la pantalla de inicio (paso 1). Cada teléfono
              que quiera recibir avisos debe activarlos una vez.
            </Tip>
          </Section>

          <Section id="nueva" title="3. Llegó una reserva nueva">
            <p>
              Te llega el aviso <b>“💈 ¡Nueva reserva!”</b> con el nombre, el día y la hora. Tócalo y se abre la app en{' '}
              <b>Citas</b>, donde la reserva aparece arriba en <b>“🔔 Nuevas, por confirmar”</b>.
            </p>
            <p>Cada reserva nueva tiene tres botones:</p>

            <div className="space-y-4 rounded-2xl border border-gray-200 p-4">
              <p>
                <Btn cls={green}>✓ Aceptar</Btn> — el horario te queda bien.
              </p>
              <Steps
                items={[
                  <>Se abre una ventana con el mensaje para el cliente <b>ya escrito</b>.</>,
                  <>Si quieres, cámbialo: toca el texto y escribe lo que quieras.</>,
                  <>Toca <Btn cls={green}>✅ Aceptar cita</Btn>. La cita pasa a <b>Confirmada</b>.</>,
                  <>Toca <Btn cls={wa}>📲 Enviar por WhatsApp</Btn>. Se abre WhatsApp con el mensaje; solo toca <b>Enviar</b>.</>,
                ]}
              />
            </div>

            <div className="space-y-4 rounded-2xl border border-gray-200 p-4">
              <p>
                <Btn>🕑 Otro horario</Btn> — no puedes a esa hora, pero quieres ofrecer otra.
              </p>
              <Steps
                items={[
                  <>Elige el <b>nuevo día</b>. Aparecen los horarios libres de ese día.</>,
                  <>Toca la hora que quieres ofrecer (o elige <b>“cualquier otra hora”</b> en la lista).</>,
                  <>El mensaje se actualiza solo con el nuevo día y hora. Cámbialo si quieres.</>,
                  <>Toca <Btn cls="bg-navy text-white">🕑 Cambiar a este horario</Btn>. La cita se mueve y queda <b>Por confirmar</b>.</>,
                  <>Toca <Btn cls={wa}>📲 Enviar por WhatsApp</Btn>.</>,
                  <>Cuando el cliente te responda que sí, entra a la cita y toca <Btn cls={green}>✓ Aceptar</Btn>.</>,
                ]}
              />
            </div>

            <div className="space-y-4 rounded-2xl border border-gray-200 p-4">
              <p>
                <Btn cls={red}>✕ Rechazar</Btn> — no puedes atenderle.
              </p>
              <Steps
                items={[
                  <>Revisa o cambia el mensaje.</>,
                  <>Toca <Btn cls="bg-red-600 text-white">✕ Rechazar cita</Btn>. El horario queda libre para otra persona.</>,
                  <>Toca <Btn cls={wa}>📲 Enviar por WhatsApp</Btn> para avisarle.</>,
                ]}
              />
            </div>

            <Tip>
              Si no quieres mandar mensaje, después de guardar toca <b>“Cerrar sin enviar mensaje”</b>. Los textos que
              salen ya escritos se cambian desde la computadora (ver sección 12).
            </Tip>
          </Section>

          <Section id="citas" title="4. Manejar las citas del día">
            <p>
              En <b>Citas</b> ves cuántas citas hay hoy, cuántas faltan por confirmar y la lista ordenada por día. Cada
              cita confirmada tiene:
            </p>
            <ul className="space-y-2">
              <li>
                <Btn>✂️ Ya vino</Btn> — cuando el cliente ya fue atendido.
              </li>
              <li>
                <Btn cls={wa}>WhatsApp</Btn> — abre un <b>recordatorio</b> ya escrito para enviarle (útil el día anterior).
              </li>
              <li>
                <Btn>⋯</Btn> — más opciones: <b>Llamar</b>, <b>Cambiar día u hora</b>, <b>No vino</b> y{' '}
                <b>Cancelar cita</b> (también con mensaje de WhatsApp listo).
              </li>
            </ul>
            <p>
              Al final de la lista está <b>“Ver atendidas y canceladas”</b> por si necesitas revisar o volver a activar
              alguna.
            </p>
            <Tip>Las citas canceladas o rechazadas liberan su horario: otra persona ya puede reservarlo en la página.</Tip>
          </Section>

          <Section id="agregar" title="5. Agregar una cita a mano">
            <p>Para citas que te piden por WhatsApp, llamada o en persona:</p>
            <Steps
              items={[
                <>En <b>Citas</b>, toca el botón rojo <Btn cls="bg-barber text-white">+ Agregar cita</Btn>.</>,
                <>Escribe el nombre y el teléfono del cliente.</>,
                <>Elige el día, la hora y el servicio.</>,
                <>Elige cómo reservó (WhatsApp, en persona u otro).</>,
                <>Toca <b>Guardar cita</b>. Queda confirmada y esa hora ya no se puede reservar en la página.</>,
              ]}
            />
          </Section>

          <Section id="dias" title="6. Días y horarios de citas">
            <p>
              Las citas son <b>normalmente solo los martes</b>. Los demás días se atiende sin cita. En la pestaña{' '}
              <b>Días</b> ves el calendario del mes con colores:
            </p>
            <ul className="space-y-2 text-[16px]">
              <li>🟩 <b>Verde</b>: se puede reservar (los martes).</li>
              <li>⬜ <b>Gris</b>: sin citas. Tócalo si quieres abrirlo.</li>
              <li>🟦 <b>Turquesa</b>: día abierto especial u horario cambiado solo ese día.</li>
              <li>🟥 <b>Rojo</b>: lo cerraste tú (feriado, vacaciones…).</li>
              <li>El numerito en la esquina es la cantidad de citas de ese día (naranja = hay por confirmar).</li>
            </ul>

            <p className="font-semibold">Abrir otro día para citas (por ejemplo, este viernes):</p>
            <Steps
              items={[
                <>En <b>Días</b>, toca el viernes (está gris).</>,
                <>Elige <b>Desde</b> y <b>Hasta</b> qué hora quieres recibir citas.</>,
                <>Toca <Btn cls={green}>✅ Abrir este día para citas</Btn>. Se pone turquesa y ya aparece en la página.</>,
              ]}
            />

            <p className="font-semibold">Abrir más temprano o cerrar más tarde un día:</p>
            <Steps
              items={[
                <>Toca el día (por ejemplo, un martes).</>,
                <>Toca <b>“🕑 Cambiar el horario solo de este día”</b>.</>,
                <>Elige la nueva hora de inicio y de fin y toca <b>Guardar horario</b>.</>,
                <>
                  Para regresar al horario de siempre, toca el día otra vez → <b>“↺ Volver al horario normal”</b>.
                </>,
              ]}
            />

            <p className="font-semibold">Cerrar un día o irte de vacaciones:</p>
            <Steps
              items={[
                <>Toca el día.</>,
                <>Escribe el motivo si quieres (ej. “Feriado”).</>,
                <>Para varios días, marca <b>“Cerrar varios días (vacaciones)”</b> y elige hasta qué día.</>,
                <>Toca <Btn cls="bg-red-600 text-white">⛔ Cerrar este día</Btn>.</>,
                <>Para abrirlo de nuevo, tócalo otra vez → <b>“Abrir de nuevo este día”</b>.</>,
              ]}
            />
            <Tip tone="warn">
              Cerrar un día <b>no cancela</b> las citas que ya tenía: la app te avisa para que les escribas por WhatsApp.
            </Tip>
            <Tip>
              ¿Quieres que otro día tenga citas <b>todas las semanas</b> (no solo una vez)? Eso se cambia desde la
              computadora en <b>Horario y reglas de citas → Horario semanal de citas</b>.
            </Tip>
          </Section>

          <Section id="pausar" title="7. Pausar las reservas">
            <p>Si por un tiempo no quieres recibir reservas en línea (por ejemplo, agenda llena):</p>
            <Steps
              items={[
                <>Ve a <b>Más</b>.</>,
                <>En <b>Reservas en la página</b>, toca <b>⏸️ Pausar reservas</b>.</>,
                <>Para volver a recibir, toca <b>▶️ Activar reservas</b>.</>,
              ]}
            />
            <Tip>Mientras están pausadas, la página solo muestra el botón de WhatsApp para pedir cita.</Tip>
          </Section>

          <Section id="fotos" title="8. Subir fotos">
            <Steps
              items={[
                <>Ve a <b>Fotos</b>.</>,
                <>Elige qué tipo de foto es (corte, barba, local…).</>,
                <>Toca <Btn cls="bg-barber text-white">📷 Subir fotos</Btn>: toma una foto o elige varias de tu galería.</>,
                <>Espera a que terminen de subir. Ya aparecen en la página.</>,
              ]}
            />
            <p>
              Toca una foto ya subida para <b>mostrarla u ocultarla en la página de inicio</b> o para <b>borrarla</b>.
            </p>
          </Section>

          <Section id="precios" title="9. Cambiar precios">
            <Steps
              items={[
                <>Ve a <b>Precios</b>.</>,
                <>Toca el precio del servicio y escribe el nuevo.</>,
                <>Toca <b>Guardar</b>. La página se actualiza al momento.</>,
              ]}
            />
            <p>
              Si ya no ofreces un servicio, quítale la marca de <b>Visible</b> y guarda: no se borra, solo deja de verse
              y de poder reservarse.
            </p>
          </Section>

          <Section id="mensajes" title="10. Mensajes de la página">
            <p>
              Cuando alguien escribe desde el formulario de contacto o pregunta por un producto, aparece en{' '}
              <b>Más → Mensajes</b>. Desde ahí puedes responderle por WhatsApp con un toque y marcarlo como atendido.
            </p>
          </Section>

          <Section id="cliente" title="11. Lo que ve el cliente">
            <Steps
              items={[
                <>Entra a la página y toca <b>Reservar cita</b>.</>,
                <>Elige el servicio, el día (solo salen los días abiertos) y una hora libre.</>,
                <>Escribe su nombre y teléfono (el correo es opcional) y envía.</>,
                <>Ve el mensaje “¡Cita solicitada!”. Su cita queda <b>por confirmar</b> y a ti te llega el aviso.</>,
                <>Recibe tu WhatsApp cuando la aceptas, rechazas o le ofreces otro horario.</>,
              ]}
            />
            <Tip>
              El mensaje de “cita confirmada” incluye un <b>enlace</b> donde el cliente puede ver su cita y{' '}
              <b>cancelarla</b> si no puede llegar. Si cancela, el horario se libera y te llega el aviso{' '}
              <b>“❌ Cita cancelada por el cliente”</b>.
            </Tip>
          </Section>

          <Section id="computadora" title="12. Panel en la computadora">
            <p>
              Entra a la página agregando <b>/admin</b> al final y usa el mismo correo y contraseña. En el menú de la
              izquierda está todo:
            </p>
            <ul className="space-y-3">
              <li>
                📅 <b>Calendario</b>: las citas del mes. Toca un día para ver sus citas, abrirlo o cerrarlo.
              </li>
              <li>
                📅 <b>Citas</b>: la lista completa con buscador (por nombre, teléfono o código).
              </li>
              <li>
                📅 <b>Horario y reglas de citas</b>:
                <ul className="mt-2 list-disc space-y-1 pl-6 text-[16px]">
                  <li><b>Horario semanal de citas</b>: qué días hay citas cada semana (normalmente solo martes).</li>
                  <li><b>Mensajes de WhatsApp para clientes</b>: los textos que salen ya escritos al aceptar, rechazar, etc.</li>
                  <li>Almuerzo, cada cuánto hay horarios, clientes a la vez, anticipación mínima y hasta cuántos días adelante se puede reservar.</li>
                  <li>El aviso que se ve al reservar y el mensaje de “¡Gracias!”.</li>
                </ul>
              </li>
              <li>
                📅 <b>Días abiertos / cerrados</b>: los días que abriste o cerraste desde la app.
              </li>
              <li>
                <b>Textos, contacto y horario</b>: portada, “Nosotros”, WhatsApp, Instagram, dirección, Waze y el horario
                de atención que se muestra en la página.
              </li>
              <li>
                <b>Servicios y precios</b>: nombre, precio, duración (cuánto tiempo bloquea en la agenda) y descripción.
              </li>
              <li>
                <b>Equipo</b>, <b>Catálogo de productos</b>, <b>Galería de fotos</b> y <b>Reseñas</b>.
              </li>
              <li>
                <b>Usuarios del panel</b>: quién puede entrar a la app y al panel.
              </li>
            </ul>
            <p className="font-semibold">Cambiar los mensajes de WhatsApp ya escritos:</p>
            <Steps
              items={[
                <>Entra a <b>Horario y reglas de citas</b>.</>,
                <>Baja hasta <b>Mensajes de WhatsApp para clientes</b>.</>,
                <>
                  Cambia el texto que quieras. Puedes usar estas palabras entre llaves y se reemplazan solas:{' '}
                  <b>{'{nombre}'}</b>, <b>{'{fecha}'}</b>, <b>{'{hora}'}</b>, <b>{'{servicio}'}</b>, <b>{'{negocio}'}</b> y{' '}
                  <b>{'{enlace}'}</b> (el enlace para ver o cancelar la cita).
                </>,
                <>Toca <b>Guardar</b>.</>,
              ]}
            />
          </Section>

          <Section id="problemas" title="13. Problemas y preguntas">
            {[
              [
                'No me llegan los avisos de reservas',
                <>
                  Abre la app <b>Mi agenda</b> desde el ícono (eso la vuelve a registrar). Ve a <b>Más</b>: si dice
                  “Activar avisos”, tócalo y permite. Luego envía un aviso de prueba. Si aún no llega, revisa en los
                  ajustes del teléfono que las notificaciones de “Mi agenda” (o de Chrome) estén activadas.
                </>,
              ],
              [
                'Toqué Enviar por WhatsApp y no se abrió',
                <>
                  Revisa que el cliente haya escrito bien su número. Si no tiene 8 dígitos, la app te lo avisa. Puedes
                  llamarle con <b>⋯ → Llamar</b>.
                </>,
              ],
              [
                'Un cliente no encuentra horarios para reservar',
                <>
                  Revisa en <b>Días</b> que haya días verdes, que las reservas no estén pausadas (<b>Más</b>) y que el
                  día no esté lleno.
                </>,
              ],
              [
                'Aceptó una cita por error',
                <>
                  Toca <b>⋯</b> en la cita → <b>Cancelar cita</b>, o <b>Cambiar día u hora</b> si solo hay que moverla.
                </>,
              ],
              [
                'Me cerró la sesión',
                <>Vuelve a escribir tu correo y contraseña. Si olvidaste la contraseña, pídela a quien administra la página.</>,
              ],
            ].map(([q, a], i) => (
              <details key={i} className="group rounded-xl bg-paper p-4">
                <summary className="cursor-pointer list-none font-semibold text-navy">
                  <span className="mr-2 inline-block transition group-open:rotate-90">›</span>
                  {q}
                </summary>
                <p className="mt-2 text-[16px]">{a}</p>
              </details>
            ))}
          </Section>

          <div className="grid grid-cols-2 gap-3 pb-4">
            <a href="#contenido" className="rounded-2xl bg-white p-4 text-center text-[16px] font-bold text-navy shadow-sm">
              ↑ Volver arriba
            </a>
            <Link href="/panel" className="rounded-2xl bg-barber p-4 text-center text-[16px] font-bold text-white">
              Ir a mi agenda
            </Link>
          </div>
      </main>
    </div>
  )
}
