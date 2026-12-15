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

> [!info] Listo para ensayar
> Sigue lo definido en [[nivel-1]]. Léelo en voz alta y cambia lo que no dirías así. El video es el mismo para todos, así que el nombre nunca se dice: aparece escrito en la pantalla donde dice `{nombre}`.
>
> *Reescrito el 2026-12-15. El prototipo todavía tiene el guion anterior; se cambia cuando se vuelva al código.*

### 1. Bienvenida · `01-bienvenida.mp4`

- Hola. Qué bueno tenerte aquí.
- *(al decir "Hola", aparece escrito en la pantalla: "{nombre}")*
- Cumbre nace de algo que viví: días llenos de ruido y la sensación de no avanzar.
- Aquí vamos a salir de ese bucle, paso a paso.

### 2. Pregunta: cuando algo sale mal · `02-pregunta.mp4`

- Antes de empezar, una pregunta. Aquí no hay respuestas malas.
- Cuando algo te sale mal, ¿qué es lo primero que haces?
- Opciones: *Busco qué o quién lo causó* · *Me culpo y le doy vueltas* · *Pienso qué puedo hacer ahora*

### 3. La historia · `03-historia.mp4`

- Te cuento lo que hacía yo.
- Durante mucho tiempo le eché la culpa de mi vida a la crianza que tuve.
- Un día pensé que quizás hicieron lo que pudieron, con lo que tenían.
- Y entendí algo más: ahora soy adulto. Hacer algo con mi vida me toca a mí.
- Quejarme del pasado no lo iba a cambiar.
- Cuando solté esa culpa, hacerme cargo de mi vida se volvió más fácil.
- Si a ti te hicieron daño, no tienes que justificarlo. Lo que sigue en tu vida puede ser tuyo.

### 4. Primer principio: responsabilidad · `04-responsabilidad.mp4`

- Cuando algo sale mal, casi siempre buscamos a quién culpar: a otra persona, a la situación o a nosotros mismos.
- Pero la culpa se queda mirando lo que ya pasó.
- *(aparece la tarjeta "Principio 1: Responsabilidad")*
- La responsabilidad es otra cosa. No es decir "fue mi culpa".
- Es preguntarse: "¿qué hago yo con esto, de aquí en adelante?".
- El pasado no lo puedes cambiar. En tu presente y en tu futuro sí puedes hacer algo.

### 5. Ejercicio: de la excusa a la acción · `05-ejercicio.mp4`

- Ahora te toca a ti.
- Todos tenemos una excusa que repetimos. ¿Cuál es la tuya?
- *(la persona escribe su excusa; ejemplo en gris: "No tengo tiempo")*
- ¿Qué cosa pequeña, que sí depende de ti, puedes hacer hoy?
- *(la persona escribe su acción; ejemplo en gris: "Apagar el celular 15 minutos")*
- *(la excusa se desvanece y la acción queda iluminada en una tarjeta)*

> [!note] Cómo funciona
> - Son dos respuestas escritas, no botones. El prototipo todavía no permite escribir dentro de la cinemática.
> - Lo que la persona escribe se guarda solo en su navegador. Ver [[privacidad-y-legal]].
> - Si la excusa es en realidad algo grave (una enfermedad, un duelo, violencia), la app no la trata como excusa. Por eso debajo se lee: "Si lo que te frena es algo serio, no es una excusa. Puedes saltar este paso."

### 6. Cierre · `06-cierre.mp4`

- *(al decir "Gracias", aparece escrito en la pantalla: "{nombre}")*
- Gracias. Hoy empezaste a mirar hacia adelante.
- Ya diste el primer paso hacia tu cumbre.

## Pendientes de este archivo

- [x] Decidir cómo se hacen las cinemáticas
- [x] Escribir el guion del nivel 1 (falta ensayarlo en voz alta)
- [x] Decidir las preguntas del nivel 1: *una sola, al principio.*
- [ ] Decidir dónde van las otras dos preguntas: "¿Cómo describirías tus días ahora mismo?" y "¿Cuánto tiempo al día puedes dedicarle a Cumbre?"
- [x] Decidir si el ejercicio de la responsabilidad (cambiar una excusa por una acción pequeña) va dentro del nivel 1 o después: *dentro, justo antes del cierre. Decidido el 2026-12-15.*
- [ ] Decidir si la app le pregunta después a la persona si hizo su acción
- [ ] Grabar los fragmentos del nivel 1
- [ ] Decidir si alguna respuesta cambia el fragmento siguiente

#cumbre #mvp #cinematicas
