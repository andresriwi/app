// Cómo se describe una cinemática: una lista de fragmentos cortos.
// Ver md/Archivos/cinematicas.md.

export type Subtitulo = {
  /** Segundo del fragmento en que aparece el texto. */
  t: number
  texto: string
}

export type Tarjeta = {
  /** Segundo del fragmento en que aparece la tarjeta. */
  t: number
  etiqueta: string
  titulo: string
}

export type Pregunta = {
  /** Nombre con que se guarda la respuesta en el progreso. */
  clave: string
  opciones: string[]
}

export type Fragmento = {
  id: string
  /**
   * Archivo de video dentro de web/public (por ejemplo "/videos/nivel-1/01-bienvenida.mp4").
   * Si no hay video, se muestra el video provisional durante `duracion` segundos.
   */
  video?: string
  /** Duración en segundos del video provisional. Con video real se usa lo que dure el archivo. */
  duracion: number
  subtitulos: Subtitulo[]
  tarjetas?: Tarjeta[]
  /** Si existe, al terminar el fragmento la persona responde antes de seguir. */
  pregunta?: Pregunta
}
