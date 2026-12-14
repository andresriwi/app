---
tags:
  - cumbre
  - mvp
  - tecnologia
aliases:
  - Tecnología de Cumbre
creado: 2026-12-10
estado: decidido
---
 
# Cumbre: tecnología
 
> [!info] Decisión tomada
> Casi todo el código lo escribirá la IA, así que se eligió lo que ella domina mejor y lo que sirve para cinemáticas e interacción. Parte del [[alcance-mvp]] y de la [[recorrido-del-usuario]].
 
## Decisión
 
- **Tipo:** app web (navegador, computador y celular)
- **Base:** React + Vite + TypeScript
- **Estilos:** Tailwind CSS
- **Animaciones y cinemáticas:** Framer Motion
- **Progreso del usuario:** guardado en el navegador, sin servidor ni base de datos en el MVP
 
## Dónde se aplica
 
- **Mapa de niveles:** el desplazamiento de la pantalla y el enfoque en el primer nivel, descritos en [[recorrido-del-usuario]], se animan con Framer Motion.
- **Cinemáticas:** son videos del creador (archivos `.mp4`) mostrados sin controles, dentro de un círculo que se funde con la página. Framer Motion anima lo que aparece alrededor (subtítulos, tarjetas), sincronizado con el segundo del video. Detalle en [[cinematicas]].
 
## Fuera por ahora
 
- Next.js
- Motores de juegos como Phaser
- Base de datos con servidor
 
## Consecuencias
 
- Si la persona borra los datos del navegador o cambia de dispositivo, pierde su avance.
- Se resuelve cuando se decidan las cuentas de usuario, hoy en "Por decidir" en [[alcance-mvp]].
 
## Pendientes de este archivo
 
- [x] Decidir cómo se hacen las cinemáticas: video. Ver [[cinematicas]]
- [ ] Decidir dónde se alojan los videos cuando la app esté publicada (en el MVP van dentro del proyecto)
- [ ] Elegir la plataforma de pagos para cobrar la mensualidad, y cómo se maneja la prueba gratis. Ver [[modelo-de-negocio]]
 
#cumbre #mvp #tecnologia
 