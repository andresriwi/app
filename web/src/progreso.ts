// Progreso de la persona, guardado en el navegador (localStorage).
// Ver md/Archivos/tecnologia.md: en el MVP no hay servidor ni base de datos.

const CLAVE = 'cumbre:progreso'

export type Progreso = {
  nombre: string | null
  /** Respuestas de la calibración del nivel 1, para personalizar la app. */
  calibracion: Record<string, string>
  nivelesCompletados: number[]
}

const PROGRESO_INICIAL: Progreso = { nombre: null, calibracion: {}, nivelesCompletados: [] }

export function cargarProgreso(): Progreso {
  try {
    const guardado = localStorage.getItem(CLAVE)
    if (!guardado) return PROGRESO_INICIAL
    return { ...PROGRESO_INICIAL, ...JSON.parse(guardado) }
  } catch {
    return PROGRESO_INICIAL
  }
}

export function guardarProgreso(progreso: Progreso): void {
  localStorage.setItem(CLAVE, JSON.stringify(progreso))
}
