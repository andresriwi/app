---
tags:
  - cumbre
  - mvp
  - cinematicas
aliases:
  - Cinemáticas de Cumbre
creado: 2026-12-11
estado: borrador
---

# Cumbre: cinemáticas

> [!info] Decisión tomada, guion en borrador
> Cómo son las cinemáticas de la formación inicial. Parte de [[recorrido-del-usuario]] (paso 3) y de [[tecnologia]].

## Decisión

- Las cinemáticas son **videos de la cara del creador**, no animaciones dibujadas.
- El video **no se ve como un reproductor** (nada de ventana tipo YouTube, ni barra, ni botones). Es un acompañamiento: la cara aparece dentro de un círculo cuyos bordes se funden con el fondo de la app.
- Alrededor del video hay **animaciones sincronizadas** con lo que se dice: subtítulos, tarjetas con cada principio y elementos de la app que se iluminan.
- Se graba en **fragmentos cortos** (15 a 40 segundos), uno por idea o pregunta:
  - Si algo sale mal, se repite solo ese fragmento.
  - Entre fragmentos la app hace preguntas y la persona responde con botones (la calibración).
  - Más adelante, según la respuesta, se puede mostrar un fragmento u otro.
- Mientras no estén grabados, la app usa un **video provisional**: un círculo animado con los subtítulos del guion.

## Cómo grabar

- **Fondo:** liso y oscuro, para que se funda con la app.
- **Luz:** de frente (por ejemplo, mirando hacia una ventana). Evitar luz detrás.
- **Formato:** vertical o cuadrado, con la cara centrada y algo de espacio arriba.
- **Audio:** un micrófono de solapa mejora mucho el resultado.
- **Archivos:** formato `.mp4`, un archivo por fragmento, con el nombre que indica el guion. Van en `web/public/videos/nivel-1/`.

## Guion del nivel 1

> [!warning] Borrador provisional
> Textos de prueba escritos para el prototipo. Reemplazarlos por lo que realmente se quiere decir. `{nombre}` se cambia por el nombre de la persona.

### 1. Bienvenida · `01-bienvenida.mp4`

- Hola, {nombre}. Qué bueno tenerte aquí.
- Cumbre nace de algo que viví: días llenos de ruido y la sensación de no avanzar.
- Aquí vamos a salir de ese bucle, paso a paso.

### 2. Primer principio: metas escritas · `02-metas-escritas.mp4`

- El primer principio es simple:
- *(aparece la tarjeta "Principio 1: Metas escritas")*
- una meta que no está escrita es solo un deseo.
- Cuando la escribes, se vuelve algo que puedes mirar y revisar cada día.

### 3. Pregunta: cómo son tus días · `03-pregunta-dias.mp4`

- Antes de seguir, quiero conocerte.
- ¿Cómo describirías tus días ahora mismo?
- Opciones: *Caóticos, sin rumbo* · *Ocupados, pero sin avanzar en lo que importa* · *Bastante ordenados; quiero ir más allá*

### 4. Pregunta: metas escritas · `04-pregunta-metas.mp4`

- ¿Tienes alguna meta escrita hoy?
- Opciones: *No, ninguna* · *Sí, pero casi nunca las reviso* · *Sí, y las reviso seguido*

### 5. Pregunta: tiempo diario · `05-pregunta-tiempo.mp4`

- ¿Cuánto tiempo al día puedes dedicarle a Cumbre?
- Opciones: *5 minutos* · *15 minutos* · *30 minutos o más*

### 6. Cierre · `06-cierre.mp4`

- Gracias, {nombre}. Con esto voy a ajustar Cumbre a ti.
- Ya diste el primer paso hacia tu cumbre.

## Pendientes de este archivo

- [x] Decidir cómo se hacen las cinemáticas
- [ ] Escribir el guion real del nivel 1
- [ ] Decidir las preguntas reales de la calibración
- [ ] Grabar los fragmentos del nivel 1
- [ ] Decidir si alguna respuesta cambia el fragmento siguiente

#cumbre #mvp #cinematicas
