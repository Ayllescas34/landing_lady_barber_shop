import { redirect } from 'next/navigation'

// El manual vive dentro de la app "Mi agenda" (mismo estilo y se abre sin salir de la app).
export default function ManualRedirect() {
  redirect('/panel/manual')
}
