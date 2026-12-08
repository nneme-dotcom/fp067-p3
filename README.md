# FP067 · Producto 3 · Interfaz móvil

App móvil en **React Native (Expo)** para consultar los drills de voleibol del equipo VBE Eagles Echternach. Lee los datos del mismo proyecto Firebase que el Producto 2 (colección `drills` de Firestore, solo lectura).

## Pantallas
- **Home**: título y lista de drills con `FlatList` (nombre, objetivo, jugadoras, espacio y grupo).
- **Detail**: todos los campos del drill (también fundamento, puntos clave y material) y la imagen, que se amplía a pantalla completa al tocarla.
- **Video**: el vídeo MP4 del drill (URL de Firestore, campo `videoUrl`) con `expo-video` y 6 botones propios: Play/Pause, Restart, −5 s, +5 s, Mute y Fullscreen.

Navegación con React Navigation (Stack): flecha para volver y botón «Home» en la cabecera.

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
La consigna cita `@react-native-firebase`, pero esa librería necesita compilar código nativo y no arranca en Expo Go ni en CodeSandbox, donde la entrega tiene que compilar. El SDK de JavaScript de Firebase (`firebase`) hace lo mismo (`initializeApp` y leer la colección) y funciona en las tres plataformas.

## El reproductor
El elemento multimedia de cada drill es un **vídeo MP4** publicado en Firebase Hosting; su dirección está en el campo `videoUrl`. Cada vídeo es un ciclo completo del drill, sin errores de ejecución, grabado fotograma a fotograma desde el simulador de entrenamientos del equipo. La app lo reproduce con `expo-video`, que funciona en el móvil (Expo Go) y en la web, y lo controla con sus propios botones (sin los controles nativos).

Los drills con `retired: true` siguen en Firestore para la web del P2, pero no salen en la lista.
