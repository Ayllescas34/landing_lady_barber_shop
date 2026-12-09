import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "booking_settings" ALTER COLUMN "weekly_monday_open" SET DEFAULT false;
  ALTER TABLE "booking_settings" ALTER COLUMN "weekly_wednesday_open" SET DEFAULT false;
  ALTER TABLE "booking_settings" ALTER COLUMN "weekly_thursday_open" SET DEFAULT false;
  ALTER TABLE "booking_settings" ALTER COLUMN "weekly_friday_open" SET DEFAULT false;
  ALTER TABLE "booking_settings" ALTER COLUMN "weekly_saturday_open" SET DEFAULT false;
  ALTER TABLE "booking_settings" ADD COLUMN "whatsapp_templates_confirm" varchar DEFAULT 'Hola {nombre} 👋, te confirmamos tu cita en {negocio} el {fecha} a las {hora} ({servicio}). ¡Te esperamos! 💈
  
  Si no puedes llegar, puedes cancelar aquí: {enlace}';
  ALTER TABLE "booking_settings" ADD COLUMN "whatsapp_templates_reject" varchar DEFAULT 'Hola {nombre} 👋, gracias por reservar en {negocio}. Lamentablemente no tenemos espacio el {fecha} a las {hora}. ¿Te gustaría otro día u horario? Con gusto te ayudamos.';
  ALTER TABLE "booking_settings" ADD COLUMN "whatsapp_templates_reschedule" varchar DEFAULT 'Hola {nombre} 👋, el horario que pediste ya no está disponible. ¿Te queda bien el {fecha} a las {hora} ({servicio})? Respóndenos para confirmarte. 💈';
  ALTER TABLE "booking_settings" ADD COLUMN "whatsapp_templates_reminder" varchar DEFAULT 'Hola {nombre} 👋, te recordamos tu cita en {negocio} el {fecha} a las {hora} ({servicio}). ¡Te esperamos! 💈';
  ALTER TABLE "booking_settings" ADD COLUMN "whatsapp_templates_cancel" varchar DEFAULT 'Hola {nombre} 👋, lamentamos avisarte que tuvimos que cancelar tu cita del {fecha} a las {hora} en {negocio}. ¿Te gustaría reservar otro día? Con gusto te ayudamos.';`)
  // Citas normalmente solo los martes. Solo se cambia si el horario sigue igual al
  // inicial (lunes a sábado); si la administradora ya lo ajustó, se respeta.
  await db.execute(sql`
  UPDATE "booking_settings" SET
    "weekly_monday_open" = false,
    "weekly_wednesday_open" = false,
    "weekly_thursday_open" = false,
    "weekly_friday_open" = false,
    "weekly_saturday_open" = false,
    "weekly_tuesday_open" = true
  WHERE "weekly_monday_open" = true AND "weekly_tuesday_open" = true AND "weekly_wednesday_open" = true
    AND "weekly_thursday_open" = true AND "weekly_friday_open" = true AND "weekly_saturday_open" = true;`)

}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "booking_settings" ALTER COLUMN "weekly_monday_open" SET DEFAULT true;
  ALTER TABLE "booking_settings" ALTER COLUMN "weekly_wednesday_open" SET DEFAULT true;
  ALTER TABLE "booking_settings" ALTER COLUMN "weekly_thursday_open" SET DEFAULT true;
  ALTER TABLE "booking_settings" ALTER COLUMN "weekly_friday_open" SET DEFAULT true;
  ALTER TABLE "booking_settings" ALTER COLUMN "weekly_saturday_open" SET DEFAULT true;
  ALTER TABLE "booking_settings" DROP COLUMN "whatsapp_templates_confirm";
  ALTER TABLE "booking_settings" DROP COLUMN "whatsapp_templates_reject";
  ALTER TABLE "booking_settings" DROP COLUMN "whatsapp_templates_reschedule";
  ALTER TABLE "booking_settings" DROP COLUMN "whatsapp_templates_reminder";
  ALTER TABLE "booking_settings" DROP COLUMN "whatsapp_templates_cancel";`)
}
