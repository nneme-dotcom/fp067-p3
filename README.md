# FP067 · Producto 3 · Interfaz móvil

App móvil en **React Native (Expo)** para consultar los drills de voleibol del equipo VBE Eagles Echternach. Lee los datos del mismo proyecto Firebase que el Producto 2 (colección `drills` de Firestore, solo lectura).

## Pantallas
- **Home**: título y lista de drills con `FlatList` (nombre, objetivo, jugadoras, espacio y grupo).
- **Detail**: todos los campos del drill y la imagen, que se amplía a pantalla completa al tocarla.
- **Animation**: la animación 3D del drill (URL de Firestore) en un `WebView`, con 4 botones propios: Play/Pause, Restart, −1 s y +1 s.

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
El elemento multimedia de cada drill es su animación 3D, publicada en Firebase Hosting; su dirección está en el campo `animationUrl`. Cada animación trae un pequeño «mando a distancia» (`lib/vb-remote.js`) que entiende 4 órdenes. En el móvil se abre en un `WebView` (`react-native-webview`) y los botones llaman al mando con `injectJavaScript`. En la versión web no hay `WebView`: va en un `iframe` y los mismos botones le mandan las órdenes con `postMessage`.
