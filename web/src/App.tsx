import { motion } from 'motion/react'
import { useState } from 'react'
import Cinematica from './formacion/Cinematica'
import { NIVEL_1 } from './formacion/nivel1'
import MapaNiveles from './pantallas/MapaNiveles'
import PantallaNombre from './pantallas/PantallaNombre'
import { cargarProgreso, guardarProgreso, type Progreso } from './progreso'

export default function App() {
  const [progreso, setProgreso] = useState<Progreso>(cargarProgreso)
  const [nivelElegido, setNivelElegido] = useState<number | null>(null)
  const [nivelRecienCompletado, setNivelRecienCompletado] = useState<number | null>(null)

  function actualizar(cambios: Partial<Progreso>) {
    const nuevo = { ...progreso, ...cambios }
    setProgreso(nuevo)
    guardarProgreso(nuevo)
  }

  // Paso 1: pedir el nombre.
  if (!progreso.nombre) {
    return <PantallaNombre alContinuar={(nombre) => actualizar({ nombre })} />
  }

  // Al terminar un nivel.
  if (nivelRecienCompletado !== null) {
    return (
      <main className="flex h-full flex-col items-center justify-center gap-6 px-6 text-center">
        <motion.div
          className="flex size-24 items-center justify-center rounded-full bg-amber-400 text-5xl font-bold text-slate-950"
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', bounce: 0.5, duration: 0.8 }}
        >
          ✓
        </motion.div>
        <h1 className="text-3xl font-semibold">¡Nivel {nivelRecienCompletado} completado!</h1>
        <button
          type="button"
          onClick={() => setNivelRecienCompletado(null)}
          className="rounded-xl bg-amber-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-300"
        >
          Volver al mapa
        </button>
      </main>
    )
  }

  // Paso 3: el nivel 1 (cinemática y calibración). Ver md/Archivos/cinematicas.md.
  if (nivelElegido === 1) {
    return (
      <Cinematica
        fragmentos={NIVEL_1}
        nombre={progreso.nombre}
        alSalir={() => setNivelElegido(null)}
        alTerminar={(respuestas) => {
          actualizar({
            calibracion: { ...progreso.calibracion, ...respuestas },
            nivelesCompletados: [...new Set([...progreso.nivelesCompletados, 1])],
          })
          setNivelElegido(null)
          setNivelRecienCompletado(1)
        }}
      />
    )
  }

  // Paso 2: el mapa de niveles.
  return (
    <MapaNiveles
      nombre={progreso.nombre}
      completados={progreso.nivelesCompletados}
      alElegirNivel={setNivelElegido}
    />
  )
}
