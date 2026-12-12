// Paso 1 de la hoja de ruta: lo primero que ve la persona es una pantalla que le pide su nombre.

import { motion } from 'motion/react'
import { useState, type FormEvent } from 'react'

type Props = {
  alContinuar: (nombre: string) => void
}

export default function PantallaNombre({ alContinuar }: Props) {
  const [nombre, setNombre] = useState('')
  const nombreLimpio = nombre.trim()

  function enviar(evento: FormEvent) {
    evento.preventDefault()
    if (nombreLimpio) alContinuar(nombreLimpio)
  }

  return (
    <main className="flex min-h-full items-center justify-center px-6">
      <motion.form
        onSubmit={enviar}
        className="flex w-full max-w-sm flex-col items-center gap-8 text-center"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium tracking-[0.3em] text-amber-400 uppercase">Cumbre</p>
          <h1 className="text-3xl font-semibold">¿Cómo te llamas?</h1>
        </div>

        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Tu nombre"
          aria-label="Tu nombre"
          autoFocus
          maxLength={40}
          autoComplete="given-name"
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-center text-lg outline-none transition placeholder:text-slate-500 focus:border-amber-400"
        />

        <button
          type="submit"
          disabled={!nombreLimpio}
          className="w-full rounded-xl bg-amber-400 px-4 py-3 text-lg font-semibold text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-30"
        >
          Continuar
        </button>
      </motion.form>
    </main>
  )
}
