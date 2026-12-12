// Reproduce una cinemática fragmento por fragmento.
// Mientras el guía habla, aparecen los subtítulos y las tarjetas en el segundo que marca el guion.
// Si el fragmento tiene una pregunta, al terminar se muestran las opciones y se espera la respuesta.

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import Guia from './Guia'
import type { Fragmento } from './guion'

export type Respuestas = Record<string, string>

type Props = {
  fragmentos: Fragmento[]
  nombre: string
  alTerminar: (respuestas: Respuestas) => void
  alSalir: () => void
}

export default function Cinematica({ fragmentos, nombre, alTerminar, alSalir }: Props) {
  const [indice, setIndice] = useState(0)
  const [respuestas, setRespuestas] = useState<Respuestas>({})

  function siguiente(nuevas: Respuestas) {
    const todas = { ...respuestas, ...nuevas }
    setRespuestas(todas)
    if (indice + 1 < fragmentos.length) setIndice(indice + 1)
    else alTerminar(todas)
  }

  return (
    <main className="flex h-full flex-col px-6 py-6">
      <header className="flex items-center justify-between">
        <button type="button" onClick={alSalir} className="text-sm text-slate-500 transition hover:text-slate-300">
          Salir
        </button>
        <div className="flex gap-1.5" aria-label={`Parte ${indice + 1} de ${fragmentos.length}`}>
          {fragmentos.map((f, i) => (
            <span
              key={f.id}
              className={'h-1.5 rounded-full transition-all ' + (i === indice ? 'w-6 bg-amber-400' : i < indice ? 'w-1.5 bg-amber-400/60' : 'w-1.5 bg-slate-700')}
            />
          ))}
        </div>
        <span className="w-10" />
      </header>

      <EnCurso key={fragmentos[indice].id} fragmento={fragmentos[indice]} nombre={nombre} alSeguir={siguiente} />
    </main>
  )
}

type PropsEnCurso = {
  fragmento: Fragmento
  nombre: string
  alSeguir: (respuestas: Respuestas) => void
}

// Un solo fragmento. Se monta de nuevo en cada fragmento, así su reloj empieza en cero.
function EnCurso({ fragmento, nombre, alSeguir }: PropsEnCurso) {
  const [segundo, setSegundo] = useState(0)
  const [termino, setTermino] = useState(false)
  const refVideo = useRef<HTMLVideoElement>(null)
  const refAlSeguir = useRef(alSeguir)

  useEffect(() => {
    refAlSeguir.current = alSeguir
  })

  // Reloj del fragmento: con video real sigue el segundo del video; sin video, cuenta el tiempo.
  useEffect(() => {
    const inicio = performance.now()
    let cuadro = 0
    let acabado = false

    function terminar() {
      if (acabado) return
      acabado = true
      if (fragmento.pregunta) setTermino(true)
      else refAlSeguir.current({})
    }

    function avanzar() {
      const video = refVideo.current
      const t = fragmento.video && video ? video.currentTime : (performance.now() - inicio) / 1000
      setSegundo(t)
      const finVideo = fragmento.video && video ? video.ended : false
      if (finVideo || (!fragmento.video && t >= fragmento.duracion)) terminar()
      else cuadro = requestAnimationFrame(avanzar)
    }
    cuadro = requestAnimationFrame(avanzar)

    return () => {
      acabado = true
      cancelAnimationFrame(cuadro)
    }
  }, [fragmento])

  const conNombre = (texto: string) => texto.replaceAll('{nombre}', nombre)
  const subtitulo = [...fragmento.subtitulos].reverse().find((s) => s.t <= segundo)
  const tarjetas = (fragmento.tarjetas ?? []).filter((tarjeta) => tarjeta.t <= segundo)

  return (
    <div className="flex flex-1 flex-col items-center">
      <div className="flex flex-1 flex-col items-center justify-center gap-6">
        <Guia video={fragmento.video} hablando={!termino} refVideo={refVideo} />

        <AnimatePresence>
          {tarjetas.map((tarjeta) => (
            <motion.div
              key={tarjeta.titulo}
              className="rounded-2xl border border-amber-400/40 bg-amber-400/10 px-6 py-3 text-center"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', bounce: 0.4, duration: 0.7 }}
            >
              <p className="text-xs font-semibold tracking-widest text-amber-400 uppercase">{tarjeta.etiqueta}</p>
              <p className="text-xl font-semibold">{tarjeta.titulo}</p>
            </motion.div>
          ))}
        </AnimatePresence>

        <div className="flex min-h-24 max-w-md items-start justify-center text-center">
          <AnimatePresence mode="wait">
            {subtitulo && (
              <motion.p
                key={subtitulo.texto}
                className="text-xl leading-snug font-medium sm:text-2xl"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                {conNombre(subtitulo.texto)}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex min-h-48 w-full max-w-sm flex-col justify-end gap-3">
        {termino && fragmento.pregunta
          ? fragmento.pregunta.opciones.map((opcion, i) => (
              <motion.button
                key={opcion}
                type="button"
                onClick={() => alSeguir({ [fragmento.pregunta!.clave]: opcion })}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-left transition hover:border-amber-400 hover:bg-slate-800"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                {opcion}
              </motion.button>
            ))
          : (
              <button
                type="button"
                onClick={() => (fragmento.pregunta ? setTermino(true) : alSeguir({}))}
                className="self-center text-sm text-slate-600 transition hover:text-slate-400"
              >
                Saltar
              </button>
            )}
      </div>
    </div>
  )
}
