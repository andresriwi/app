// La cara del guía: el video del creador dentro de un círculo que se funde con el fondo.
// Sin controles ni marco, para que no parezca un reproductor.
// Si el fragmento todavía no tiene video, se muestra un video provisional animado.

import { motion } from 'motion/react'
import type { Ref } from 'react'

type Props = {
  video?: string
  hablando: boolean
  refVideo?: Ref<HTMLVideoElement>
}

// Bordes difuminados: el centro se ve completo y el borde se desvanece en el fondo.
const DIFUMINADO = 'radial-gradient(circle, #000 58%, transparent 71%)'

export default function Guia({ video, hablando, refVideo }: Props) {
  return (
    <div className="relative flex size-56 items-center justify-center sm:size-64">
      {/* Halo que late mientras el guía habla */}
      <motion.div
        className="absolute inset-4 rounded-full bg-amber-400/20 blur-2xl"
        animate={hablando ? { scale: [1, 1.12, 1], opacity: [0.5, 0.9, 0.5] } : { scale: 1, opacity: 0.3 }}
        transition={hablando ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.6 }}
      />

      <div className="relative size-full" style={{ maskImage: DIFUMINADO, WebkitMaskImage: DIFUMINADO }}>
        {video ? (
          <video
            ref={refVideo}
            src={video}
            autoPlay
            playsInline
            className="size-full object-cover"
          />
        ) : (
          <VideoProvisional hablando={hablando} />
        )}
      </div>
    </div>
  )
}

function VideoProvisional({ hablando }: { hablando: boolean }) {
  return (
    <div className="relative flex size-full items-end justify-center bg-radial from-slate-700 to-slate-900">
      {/* Silueta de cabeza y hombros */}
      <svg viewBox="0 0 100 100" className="size-[78%] text-slate-500" aria-hidden>
        <circle cx="50" cy="38" r="17" fill="currentColor" />
        <path d="M18 100 C18 72 32 62 50 62 C68 62 82 72 82 100 Z" fill="currentColor" />
      </svg>

      {/* Barras de voz */}
      <div className="absolute bottom-[30%] flex h-5 items-end gap-1">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.span
            key={i}
            className="w-1 rounded-full bg-amber-300"
            animate={hablando ? { height: [4, 18, 7, 14, 4] } : { height: 3 }}
            transition={hablando ? { duration: 0.9, repeat: Infinity, delay: i * 0.12 } : { duration: 0.3 }}
          />
        ))}
      </div>

      <span className="absolute top-[22%] text-[10px] font-medium tracking-widest text-slate-400 uppercase">
        Video provisional
      </span>
    </div>
  )
}
