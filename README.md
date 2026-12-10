# FP067 · Producto 3 · Interfaz móvil

App móvil en **React Native (Expo)** para consultar los drills de voleibol del equipo VBE Eagles Echternach. Lee los datos del mismo proyecto Firebase que el Producto 2 (colección `drills` de Firestore, solo lectura).

## Pantallas
- **Home**: lista de drills con `SectionList`, agrupada por tipo (Pepper, Ball control…). Cada tarjeta tiene miniatura, número de jugadores, nombre, objetivo, pista y fundamento. Arriba, un buscador y filtros por jugadores, pista y fundamento. Mientras carga se ven tarjetas de relleno; si falla, un botón *Retry*, y en el móvil se recarga deslizando hacia abajo. En pantallas anchas va en dos columnas.
- **Detail**: la imagen con un botón de play que abre el vídeo (y un icono para ampliarla), una ficha rápida (jugadores, pista, material), el objetivo destacado, la descripción, los puntos clave, la secuencia numerada y las variantes plegadas. En el móvil, el botón *Watch video* se queda fijo abajo; en pantallas anchas, dos columnas.
- **Video**: el vídeo MP4 del drill (URL de Firestore, campo `videoUrl`) con `expo-video` y controles propios: Play/Pause grande, −5 s y +5 s, y debajo Restart, Mute y Fullscreen. Se puede tocar el vídeo para pausarlo y la barra de progreso para saltar a un punto.

Navegación con React Navigation (Stack): flecha para volver y botón «Home» en la cabecera. En la web cada pantalla tiene su dirección (`/`, `/drill/<id>`, `/drill/<id>/video`), así que se puede recargar, compartir el enlace y usar el botón Atrás del navegador. Las pantallas de detalle y vídeo reciben solo el `id` y leen el drill de la lista ya cargada (o de Firestore si se abre el enlace directamente).

Iconos: `@expo/vector-icons` (Ionicons, licencia MIT).

## Cómo arrancarlo
```bash
npm install
npm start        # Expo: abrir con Expo Go o pulsar «w» para la web
npm run web      # directamente en el navegador
npm run build    # exporta la versión web a dist/
npm run typecheck
```
En CodeSandbox arranca solo (`.codesandbox/tasks.json`, puerto 8081).

## Por qué Expo y el SDK de JavaScript de Firebase
La consigna cita `@react-native-firebase`, pero esa librería necesita compilar código nativo y no arranca en Expo Go ni en CodeSandbox, donde la entrega tiene que compilar. El SDK de JavaScript de Firebase (`firebase`) hace lo mismo (`initializeApp` y leer la colección) y funciona en las tres plataformas. Como la app solo lee, uso **Firestore Lite** (`firebase/firestore/lite`): las mismas lecturas (`getDocs`, `getDoc`) sin tiempo real ni caché sin conexión, con mucho menos código.

## El reproductor
El elemento multimedia de cada drill es un **vídeo MP4** publicado en Firebase Hosting; su dirección está en el campo `videoUrl`. Cada vídeo es un ciclo completo del drill, sin errores de ejecución, grabado fotograma a fotograma desde el simulador de entrenamientos del equipo. La app lo reproduce con `expo-video`, que funciona en el móvil (Expo Go) y en la web, y lo controla con sus propios botones (sin los controles nativos).

Los drills con `retired: true` siguen en Firestore para la web del P2, pero no salen en la lista.
