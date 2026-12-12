import { useState } from 'react'
import MapaNiveles from './pantallas/MapaNiveles'
import PantallaNombre from './pantallas/PantallaNombre'
import { cargarProgreso, guardarProgreso, type Progreso } from './progreso'

export default function App() {
  const [progreso, setProgreso] = useState<Progreso>(cargarProgreso)
  const [nivelElegido, setNivelElegido] = useState<number | null>(null)

  function actualizar(cambios: Partial<Progreso>) {
    const nuevo = { ...progreso, ...cambios }
    setProgreso(nuevo)
    guardarProgreso(nuevo)
  }

  // Paso 1: pedir el nombre.
  if (!progreso.nombre) {
    return <PantallaNombre alContinuar={(nombre) => actualizar({ nombre })} />
  }

  // Paso 3 (nivel 1: cinemática y calibración): se construye cuando esté descrita la primera cinemática.
  if (nivelElegido !== null) {
    return (
      <main className="flex h-full flex-col items-center justify-center gap-6 px-6 text-center">
        <h1 className="text-3xl font-semibold">Nivel {nivelElegido}</h1>
        <p className="max-w-sm text-slate-400">Aquí empezará la formación inicial: la cinemática y la calibración.</p>
        <button
          type="button"
          onClick={() => setNivelElegido(null)}
          className="rounded-xl border border-slate-700 px-5 py-2 text-slate-300 transition hover:border-slate-500"
        >
          Volver al mapa
        </button>
      </main>
    )
  }

  // Paso 2: el mapa de niveles.
  return <MapaNiveles nombre={progreso.nombre} alElegirNivel={setNivelElegido} />
}
