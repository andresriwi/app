// Paso 2 de la hoja de ruta: el mapa de niveles.
// 1. Primero se ve el mapa completo, con todos los niveles bloqueados menos el primero.
// 2. Luego la pantalla baja y se enfoca en el nivel 1.
// 3. El nivel 1 queda seleccionado automáticamente; al elegirlo empieza la formación inicial.

import { motion, useAnimate, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { TOTAL_NIVELES } from '../niveles'

type Props = {
  nombre: string
  completados: number[]
  alElegirNivel: (nivel: number) => void
}

// Medidas del mapa, en píxeles.
const ANCHO = 320
const NODO = 72 // diámetro de cada nivel
const SEPARACION = 130 // distancia vertical entre niveles
const ESPACIO_CUMBRE = 170 // espacio arriba para la cumbre
const ESPACIO_ABAJO = 120
const ALTO = ESPACIO_CUMBRE + (TOTAL_NIVELES - 1) * SEPARACION + NODO + ESPACIO_ABAJO

// Posición del centro de cada nivel dentro del mapa. El 1 queda abajo y el último arriba.
// El camino serpentea a los lados, pero empieza en el centro: así el nivel 1 queda centrado en la pantalla.
function posicion(nivel: number) {
  const x = ANCHO / 2 + Math.sin((nivel - 1) * 0.9) * 70
  const y = ESPACIO_CUMBRE + (TOTAL_NIVELES - nivel) * SEPARACION + NODO / 2
  return { x, y }
}

const niveles = Array.from({ length: TOTAL_NIVELES }, (_, i) => TOTAL_NIVELES - i)

const camino = niveles
  .map((nivel, i) => {
    const { x, y } = posicion(nivel)
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
  })
  .join(' ')

export default function MapaNiveles({ nombre, completados, alElegirNivel }: Props) {
  const nivel1Completado = completados.includes(1)
  const [mapa, animar] = useAnimate<HTMLDivElement>()
  const [recorridoTerminado, setRecorridoTerminado] = useState(false)
  // Si la persona pidió reducir animaciones en su sistema, el mapa aparece ya enfocado.
  const sinAnimaciones = useReducedMotion()
  const enfocado = recorridoTerminado || !!sinAnimaciones

  useEffect(() => {
    const altoPantalla = window.innerHeight

    // Vista completa: el mapa se encoge para caber entero en la pantalla.
    const escalaCompleta = Math.min(1, (altoPantalla * 0.92) / ALTO)
    const yCompleta = (altoPantalla - ALTO * escalaCompleta) / 2

    // Vista enfocada: tamaño normal, con el nivel 1 un poco por debajo del centro.
    const yEnfocada = altoPantalla * 0.58 - posicion(1).y

    if (sinAnimaciones) {
      animar(mapa.current, { scale: 1, y: yEnfocada, opacity: 1 }, { duration: 0 })
      return
    }

    let cancelado = false
    async function recorrido() {
      await animar(mapa.current, { scale: escalaCompleta, y: yCompleta, opacity: 0 }, { duration: 0 })
      await animar(mapa.current, { opacity: 1 }, { duration: 0.8 })
      await animar(mapa.current, { scale: 1, y: yEnfocada }, { duration: 1.8, delay: 1.2, ease: [0.65, 0, 0.35, 1] })
      if (!cancelado) setRecorridoTerminado(true)
    }
    recorrido()
    return () => {
      cancelado = true
    }
  }, [animar, mapa, sinAnimaciones])

  return (
    <main className="relative h-full overflow-hidden">
      <div
        ref={mapa}
        className="absolute left-1/2 top-0 origin-top"
        style={{ width: ANCHO, height: ALTO, marginLeft: -ANCHO / 2, opacity: 0 }}
      >
        <Cumbre />

        <svg className="absolute inset-0" width={ANCHO} height={ALTO} aria-hidden>
          <path d={camino} fill="none" stroke="#334155" strokeWidth={6} strokeDasharray="2 14" strokeLinecap="round" />
        </svg>

        {niveles.map((nivel) => {
          const { x, y } = posicion(nivel)
          const disponible = nivel === 1
          return (
            <button
              key={nivel}
              type="button"
              disabled={!disponible || !enfocado}
              onClick={() => alElegirNivel(nivel)}
              aria-label={disponible ? `Nivel ${nivel}` : `Nivel ${nivel} (bloqueado)`}
              className={
                'absolute flex items-center justify-center rounded-full text-2xl font-bold transition ' +
                (disponible
                  ? 'bg-amber-400 text-slate-950 shadow-[0_6px_0_#b45309] enabled:hover:bg-amber-300 enabled:cursor-pointer'
                  : 'bg-slate-800 text-slate-500 shadow-[0_6px_0_#0f172a]')
              }
              style={{ left: x - NODO / 2, top: y - NODO / 2, width: NODO, height: NODO }}
            >
              {disponible ? nivel : <Candado />}
              {disponible && enfocado && (
                <motion.span
                  className="absolute -inset-2 rounded-full border-4 border-amber-400"
                  animate={{ scale: [1, 1.25], opacity: [0.8, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                />
              )}
            </button>
          )
        })}
      </div>

      {enfocado && (
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-0 bg-linear-to-b from-slate-950 from-60% to-transparent px-6 pt-10 pb-16 text-center"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-2xl font-semibold">Hola, {nombre}</h1>
          <p className="mt-1 text-slate-400">Tu camino a la cumbre empieza aquí.</p>
        </motion.div>
      )}

      {enfocado && (
        <motion.div
          className="absolute inset-x-0 bottom-10 flex justify-center px-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <button
            type="button"
            onClick={() => alElegirNivel(1)}
            className="w-full max-w-sm rounded-xl bg-amber-400 px-4 py-3 text-lg font-semibold text-slate-950 transition hover:bg-amber-300"
          >
            {nivel1Completado ? 'Repetir el nivel 1' : 'Empezar el nivel 1'}
          </button>
        </motion.div>
      )}
    </main>
  )
}

function Cumbre() {
  return (
    <div className="absolute inset-x-0 top-6 flex flex-col items-center gap-2 text-slate-500">
      <svg width="96" height="64" viewBox="0 0 96 64" aria-hidden>
        <path d="M4 60 L38 10 L54 32 L62 22 L92 60 Z" fill="#1e293b" />
        <path d="M38 10 L30 22 L38 19 L45 24 Z" fill="#e2e8f0" />
        <path d="M38 10 V0 M38 0 L50 4 L38 8" stroke="#fbbf24" strokeWidth="2.5" fill="#fbbf24" />
      </svg>
      <span className="text-sm font-medium tracking-[0.3em] uppercase">Cumbre</span>
    </div>
  )
}

function Candado() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}
