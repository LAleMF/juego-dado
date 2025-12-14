# Juego de Tablero Web

## Descripción
Este proyecto es un juego de tablero donde un jugador debe llevar a su héroe desde la esquina superior izquierda hasta un cofre en la esquina inferior derecha.  
El jugador avanza lanzando un dado, que determina los movimientos posibles. El sistema guarda el récord de menor cantidad de movimientos en `localStorage`.
Para añadir complejidad, para poder ganar se debe sacar el número exacto en el dado (no se puede pasar).

## Funcionalidades
- Ingreso de nombre de jugador con validación (mínimo 4 letras y sin números).  
- Botón "Luchar" para iniciar la partida.  
- Creación dinámica de tablero 10x10.  
- Lógica de movimientos según el resultado del dado (horizontal o vertical).  
- Animación del dado al tirar.  
- Registro de récord en `localStorage` y mensaje si se supera.

## Tecnologías
- HTML, CSS, JavaScript.  
- LocalStorage para guardar récords.

## Cómo ejecutar el proyecto
1. Clonar o descargar el repositorio.  
2. Abrir `index.html` en un navegador web.  
3. Ingresar un nombre válido y presionar "Luchar".  
4. Usar los botones de tablero y el botón "Tirar" para jugar.  
5. Al ganar, se mostrará la cantidad de movimientos y si se ha superado el récord.

## Notas
- El récord se guarda en el navegador local. Para reiniciarlo, borrar los datos del sitio o usar otro navegador.  
- El juego funciona mejor en pantallas de tamaño mediano a grande debido al tamaño de la tabla.
