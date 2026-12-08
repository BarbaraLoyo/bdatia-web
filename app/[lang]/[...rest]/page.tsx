import { notFound } from 'next/navigation'

/** Cualquier ruta que no existe muestra la página 404 en el idioma correspondiente. */
export default function CatchAll() {
  notFound()
}
