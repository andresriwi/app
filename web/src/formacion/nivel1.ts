// Guion del nivel 1: cinemática inicial y calibración.
// BORRADOR PROVISIONAL: los textos vienen de md/Archivos/cinematicas.md y se reemplazan por los reales.
// Cuando estén grabados los videos, se pone la ruta de cada uno en `video`.

import type { Fragmento } from './guion'

export const NIVEL_1: Fragmento[] = [
  {
    id: 'bienvenida',
    // video: '/videos/nivel-1/01-bienvenida.mp4',
    duracion: 11,
    subtitulos: [
      { t: 0, texto: 'Hola, {nombre}. Qué bueno tenerte aquí.' },
      { t: 3, texto: 'Cumbre nace de algo que viví: días llenos de ruido y la sensación de no avanzar.' },
      { t: 8, texto: 'Aquí vamos a salir de ese bucle, paso a paso.' },
    ],
  },
  {
    id: 'metas-escritas',
    // video: '/videos/nivel-1/02-metas-escritas.mp4',
    duracion: 11,
    subtitulos: [
      { t: 0, texto: 'El primer principio es simple:' },
      { t: 2.5, texto: 'una meta que no está escrita es solo un deseo.' },
      { t: 6.5, texto: 'Cuando la escribes, se vuelve algo que puedes mirar y revisar cada día.' },
    ],
    tarjetas: [{ t: 2, etiqueta: 'Principio 1', titulo: 'Metas escritas' }],
  },
  {
    id: 'pregunta-dias',
    // video: '/videos/nivel-1/03-pregunta-dias.mp4',
    duracion: 5,
    subtitulos: [
      { t: 0, texto: 'Antes de seguir, quiero conocerte.' },
      { t: 2, texto: '¿Cómo describirías tus días ahora mismo?' },
    ],
    pregunta: {
      clave: 'dias',
      opciones: ['Caóticos, sin rumbo', 'Ocupados, pero sin avanzar en lo que importa', 'Bastante ordenados; quiero ir más allá'],
    },
  },
  {
    id: 'pregunta-metas',
    // video: '/videos/nivel-1/04-pregunta-metas.mp4',
    duracion: 3,
    subtitulos: [{ t: 0, texto: '¿Tienes alguna meta escrita hoy?' }],
    pregunta: {
      clave: 'metasEscritas',
      opciones: ['No, ninguna', 'Sí, pero casi nunca las reviso', 'Sí, y las reviso seguido'],
    },
  },
  {
    id: 'pregunta-tiempo',
    // video: '/videos/nivel-1/05-pregunta-tiempo.mp4',
    duracion: 3,
    subtitulos: [{ t: 0, texto: '¿Cuánto tiempo al día puedes dedicarle a Cumbre?' }],
    pregunta: {
      clave: 'tiempoDiario',
      opciones: ['5 minutos', '15 minutos', '30 minutos o más'],
    },
  },
  {
    id: 'cierre',
    // video: '/videos/nivel-1/06-cierre.mp4',
    duracion: 7,
    subtitulos: [
      { t: 0, texto: 'Gracias, {nombre}. Con esto voy a ajustar Cumbre a ti.' },
      { t: 3.5, texto: 'Ya diste el primer paso hacia tu cumbre.' },
    ],
  },
]
