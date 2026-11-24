# FP067 · Producto 3 · Interfaz móvil

App móvil en **React Native (Expo)** para consultar los drills de voleibol del equipo VBE Eagles Echternach. Lee los datos del mismo proyecto Firebase que el Producto 2 (colección `drills` de Firestore).

## Pantallas
- **Home**: título y lista de drills con `FlatList`.
- **Detail**: datos del drill.
- **Player**: reproductor del vídeo del drill.

Navegación con React Navigation (Stack): flecha para volver y botón «Home» en la cabecera.

## Cómo arrancarlo
```bash
npm install
npm start        # Expo: abrir con Expo Go o pulsar «w» para la web
npm run web      # directamente en el navegador
npm run build    # exporta la versión web a dist/
```

## Por qué Expo y el SDK de JavaScript de Firebase
La consigna cita `@react-native-firebase`, pero esa librería necesita compilar código nativo y no arranca en Expo Go ni en CodeSandbox, donde la entrega tiene que compilar. El SDK de JavaScript de Firebase (`firebase`) hace lo mismo (`initializeApp` y leer la colección) y funciona en las tres plataformas.
