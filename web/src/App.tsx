import { useState } from 'react'
import PantallaNombre from './pantallas/PantallaNombre'
import { cargarProgreso, guardarProgreso, type Progreso } from './progreso'

export default function App() {
  const [progreso, setProgreso] = useState<Progreso>(cargarProgreso)

  function actualizar(cambios: Partial<Progreso>) {
    const nuevo = { ...progreso, ...cambios }
    setProgreso(nuevo)
    guardarProgreso(nuevo)
  }

  if (!progreso.nombre) {
    return <PantallaNombre alContinuar={(nombre) => actualizar({ nombre })} />
  }

  // Paso 2 (mapa de niveles): se construye en la siguiente sesión.
  return (
    <main className="flex min-h-full flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-3xl font-semibold">Hola, {progreso.nombre}</h1>
      <p className="text-slate-400">Aquí aparecerá el mapa de niveles.</p>
    </main>
  )
}
