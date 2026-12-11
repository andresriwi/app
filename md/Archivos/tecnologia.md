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
> Casi todo el código lo escribirá la IA, así que se eligió lo que ella domina mejor y lo que sirve para cinemáticas e interacción. Parte del [[alcance-mvp]] y de la [[hoja-de-ruta]].
 
## Decisión
 
- **Tipo:** app web (navegador, computador y celular)
- **Base:** React + Vite + TypeScript
- **Estilos:** Tailwind CSS
- **Animaciones y cinemáticas:** Framer Motion
- **Progreso del usuario:** guardado en el navegador, sin servidor ni base de datos en el MVP
 
## Dónde se aplica
 
- **Mapa de niveles:** el desplazamiento de la pantalla y el enfoque en el primer nivel, descritos en [[hoja-de-ruta]], se animan con Framer Motion.
- **Cinemáticas:** se apoyan en Framer Motion. Si serán animación en código o video sigue por decidir.
 
## Fuera por ahora
 
- Next.js
- Motores de juegos como Phaser
- Base de datos con servidor
 
## Consecuencias
 
- Si la persona borra los datos del navegador o cambia de dispositivo, pierde su avance.
- Se resuelve cuando se decidan las cuentas de usuario, hoy en "Por decidir" en [[alcance-mvp]].
 
## Pendientes de este archivo
 
- [ ] Decidir cómo se hacen las cinemáticas (animación en código o video)
 
#cumbre #mvp #tecnologia
 