---
tags:
  - cumbre
  - privacidad
  - legal
aliases:
  - Privacidad y legal
creado: 2026-12-13
estado: borrador
---

# Cumbre: privacidad y legal

> [!info] Borrador v0
> Qué datos guarda Cumbre, cómo se protegen y qué avisos necesita la app para poder cobrar y publicarse. Parte de la [[vision]] y del [[modelo-de-negocio]].

> [!warning] Esto no es asesoría legal
> Es una lista para organizarse. Antes de cobrar o publicar, conviene que un abogado revise los textos legales, según el país donde se venda la app.

## Qué datos guarda Cumbre hoy

Según [[tecnologia]], en el prototipo:

- **El nombre** de la persona.
- **Su avance** en los niveles.
- **Sus respuestas** a las preguntas de la calibración.
- Todo se guarda **en el navegador de la persona**, sin servidor ni base de datos. Cumbre no recibe esos datos.

## Qué datos podría guardar más adelante

- **La excusa y la acción** que la persona escribe en el ejercicio del nivel 1 (ver [[cinematicas]]). Es texto libre, así que puede contener algo muy personal.
- *(lo demás, por decidir, según las funcionalidades de [[funcionalidades]])*

> [!note] Datos sensibles
> Las metas, los hábitos y, sobre todo, lo que la persona cuente sobre sus emociones, su salud o su pareja son datos muy personales. Si algún día salen del navegador (por ejemplo, con cuentas de usuario), hay que protegerlos con especial cuidado.

## Lo que ya está decidido en otras notas

- **Derechos de autor:** las ideas del seminario se dicen con palabras propias, y no se usa el nombre "Fénix" ni el nombre o la imagen de Brian Tracy para promocionar. Ver [[inspiracion]].
- **Sin consejos médicos:** Cumbre no da consejos de salud concretos ni culpa a nadie de su enfermedad. Ver [[evidencia-cientifica]] y [[metodo-de-cumbre]].
- **Seguridad en temas delicados:** en pareja y familia, la seguridad de la persona va primero. Ver [[evidencia-cientifica]].
- **Promesa honesta:** se habla de mejorar las "chances", no de éxito garantizado. Ver [[metodo-de-cumbre]].

## Documentos que suele necesitar una app de pago

- [ ] **Política de privacidad:** qué datos se guardan, para qué y cómo borrarlos.
- [ ] **Términos y condiciones:** las reglas de uso, la prueba gratis, la mensualidad, cómo cancelar y las devoluciones.
- [ ] **Aviso de bienestar:** Cumbre no reemplaza a un psicólogo ni a un médico, y dónde pedir ayuda en una crisis.

## Preguntas para empezar

- [x] ¿En qué país o países se va a vender Cumbre primero?
	En mi ciudad, Medellín, trataré de venderlo a las personas en la calle.
- [ ] ¿Desde qué edad se puede usar?
	Es una buena pregunta, supongo que desde cualquier edad pero habrá que asesorarse bien sobre el uso de menores de edad.
- [x] ¿La persona va a contarle a la app cosas sobre sus emociones o su salud?
	Bueno, pues en ese caso si se pone algún modelo de lenguaje que sea capaz de hablar con el usuario hay que tomar esto con cuidado.

## Colombia: leyes a tener en cuenta

Como Cumbre se vende primero en Medellín, aplican las leyes de Colombia. Esto es para orientarse; hay que confirmarlo con un abogado.

- **Protección de datos personales (Ley 1581 de 2012, "habeas data"):** la persona tiene que autorizar que se guarden sus datos, saber para qué se usan y poder pedir que se borren. Los datos de **salud y emociones** son "datos sensibles" y piden una autorización especial.
- **Menores de edad (Decreto 1377 de 2013):** sus datos solo se pueden guardar si respetan sus derechos y con la autorización de sus padres o representantes.
- **Protección al consumidor (Ley 1480 de 2011):** la publicidad no puede prometer lo que la app no cumple, y en ventas a distancia (como por internet) la persona suele tener derecho a arrepentirse de la compra en los primeros días.

## Si Cumbre tuviera un asistente que conversa

> [!note] Descartado por ahora
> El asistente con modelo de lenguaje quedó fuera por ahora (ver [[alcance-mvp]]). Esto queda como referencia por si la idea vuelve.

Un modelo de lenguaje que hable con la persona cambiaría mucho esta nota:

- Lo que la persona escriba saldría de su navegador hacia el servicio del modelo de lenguaje. Habría que avisarle y pedirle permiso.
- Si habla de sus emociones o su salud, son datos sensibles (ver arriba).
- El asistente tendría que seguir las mismas reglas que la app: sin consejos médicos y, si detecta una crisis, mostrar dónde pedir ayuda.


#cumbre #privacidad #legal
