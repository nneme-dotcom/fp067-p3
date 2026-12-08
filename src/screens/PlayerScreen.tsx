// Pantalla del reproductor: abre la animación 3D del drill (su URL viene de Firestore)
// y la controla con 4 botones propios: Play/Pause, Restart, −1 s y +1 s.
// En el móvil la animación va dentro de un WebView y los botones le mandan órdenes
// con injectJavaScript. En la versión web (navegador, CodeSandbox) el WebView no existe,
// así que se usa un iframe con los controles que trae la propia animación.
import { useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { colors, fonts } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Player'>;

// La animación va dentro de una función cerrada, así que desde fuera solo se llega
// a su botón de play (#play) y a VBM.hooks, que la propia animación publica
// con seek (ir a un segundo), pause y t (segundo actual).
const PLAY_BUTTON = "document.getElementById('play')";

// Después de cada orden, la animación nos dice si está en marcha
// para que el primer botón muestre «Play» o «Pause».
const REPORT = `window.ReactNativeWebView.postMessage(${PLAY_BUTTON}.getAttribute('aria-label') === 'Pause' ? 'playing' : 'paused');`;

// Se ejecuta al cargar la página: oculta sus propios controles (usamos los nuestros)
// y nos dice el estado inicial.
const ON_LOAD = `
  try {
    var style = document.createElement('style');
    style.textContent = '.controls { display: none !important; }';
    document.head.appendChild(style);
    ${REPORT}
  } catch (e) {}
  true;
`;

// Añade «embed» a la dirección: la animación se muestra en modo app (oscuro y sin cabecera).
function embedUrl(url: string) {
  return url + (url.includes('?') ? '&' : '?') + 'embed';
}

export default function PlayerScreen({ route }: Props) {
  const { drill } = route.params;
  // WebView<object>: los tipos de react-native-webview 14 dan error con TypeScript 6
  // si no se indica este parámetro (sin él, las props quedan como «never»).
  const webview = useRef<WebView<object>>(null);
  const [playing, setPlaying] = useState(true);

  // Solo se puede abrir una dirección completa (https://...).
  const url = drill.animationUrl?.startsWith('http') ? embedUrl(drill.animationUrl) : '';

  // Manda una orden a la animación (código que se ejecuta dentro de la página).
  function send(command: string) {
    webview.current?.injectJavaScript(`try { ${command} ${REPORT} } catch (e) {} true;`);
  }

  // Lee el estado que nos manda la animación.
  function onMessage(event: WebViewMessageEvent) {
    setPlaying(event.nativeEvent.data === 'playing');
  }

  if (!url) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>{drill.name}</Text>
        <Text style={styles.muted}>This drill has no animation yet.</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{drill.name}</Text>

      <View style={styles.player}>
        {Platform.OS === 'web' ? (
          <iframe src={url} title={drill.name} style={{ border: 0, width: '100%', height: '100%' }} />
        ) : (
          <WebView<object>
            ref={webview}
            source={{ uri: url }}
            style={styles.webview}
            injectedJavaScript={ON_LOAD}
            onMessage={onMessage}
          />
        )}
      </View>

      {Platform.OS === 'web' ? (
        <Text style={styles.muted}>
          In the browser, use the controls inside the animation. The app buttons work on the phone (Expo Go).
        </Text>
      ) : (
        <View style={styles.controls}>
          {/* 1. Reproducir o pausar (si ha terminado, vuelve a empezar) */}
          <ControlButton label={playing ? 'Pause' : 'Play'} onPress={() => send(`${PLAY_BUTTON}.click();`)} />
          {/* 2. Volver al principio (y reproducir si estaba en pausa) */}
          <ControlButton
            label="Restart"
            onPress={() =>
              send(`VBM.hooks.seek(0); if (${PLAY_BUTTON}.getAttribute('aria-label') === 'Play') ${PLAY_BUTTON}.click();`)
            }
          />
          {/* 3 y 4. Retroceder o avanzar un segundo (se queda en pausa para ver la jugada) */}
          <ControlButton label="−1 s" onPress={() => send('VBM.hooks.pause(); VBM.hooks.seek(VBM.hooks.t - 1);')} />
          <ControlButton label="+1 s" onPress={() => send('VBM.hooks.pause(); VBM.hooks.seek(VBM.hooks.t + 1);')} />
        </View>
      )}
    </View>
  );
}

type ControlButtonProps = { label: string; onPress: () => void };

// Botón de la barra de controles.
function ControlButton({ label, onPress }: ControlButtonProps) {
  return (
    <Pressable style={styles.control} onPress={onPress} accessibilityRole="button" accessibilityLabel={label}>
      <Text style={styles.controlText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12, backgroundColor: colors.background },
  title: { fontFamily: fonts.title, fontSize: 32, color: colors.lime },
  muted: { fontFamily: fonts.text, color: colors.muted },
  player: { flex: 1, borderRadius: 8, overflow: 'hidden', backgroundColor: colors.surfaceAlt },
  webview: { flex: 1, backgroundColor: colors.surfaceAlt },
  controls: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  control: { backgroundColor: colors.lime, borderRadius: 8, paddingVertical: 12, paddingHorizontal: 14, minWidth: 64, alignItems: 'center' },
  controlText: { fontFamily: fonts.bold, color: colors.onLime },
});
