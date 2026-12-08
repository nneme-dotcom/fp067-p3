// Pantalla del reproductor: abre la animación 3D del drill (su URL viene de Firestore)
// y la controla con 4 botones propios: Play/Pause, Restart, −1 s y +1 s.
// Las animaciones traen un «mando a distancia» (lib/vb-remote.js) que entiende
// 4 órdenes: 'play', 'restart', 'back' y 'forward', y responde si está en marcha.
// - En el móvil la animación va en un WebView y la app llama a VBM.command con injectJavaScript.
// - En la web (navegador, CodeSandbox) no hay WebView: va en un iframe y la app le manda
//   las órdenes con postMessage, porque la animación está en otro dominio (Firebase Hosting).
import { useEffect, useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { colors, fonts } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Player'>;

// Las órdenes que entiende la animación.
type Command = 'play' | 'restart' | 'back' | 'forward' | 'state';

// Añade a la dirección «embed» (modo app: oscuro y sin cabecera) y
// «appcontrols» (oculta los botones de la página, porque usamos los nuestros).
function appUrl(url: string) {
  return url + (url.includes('?') ? '&' : '?') + 'embed&appcontrols';
}

export default function PlayerScreen({ route }: Props) {
  const { drill } = route.params;
  // WebView<object>: los tipos de react-native-webview 14 dan error con TypeScript 6
  // si no se indica este parámetro (sin él, las props quedan como «never»).
  const webview = useRef<WebView<object>>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(true);

  // Solo se puede abrir una dirección completa (https://...).
  const url = drill.animationUrl?.startsWith('http') ? appUrl(drill.animationUrl) : '';

  // Manda una orden a la animación.
  function send(command: Command) {
    if (Platform.OS === 'web') {
      iframe.current?.contentWindow?.postMessage({ vbm: command }, new URL(url).origin);
    } else {
      webview.current?.injectJavaScript(`try { VBM.command('${command}'); } catch (e) {} true;`);
    }
  }

  // Móvil: la animación nos manda su estado en texto JSON.
  function onMessage(event: WebViewMessageEvent) {
    const state = JSON.parse(event.nativeEvent.data);
    setPlaying(state.playing);
  }

  // Web: escuchamos los mensajes del iframe con el estado de la animación.
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    function onWindowMessage(event: MessageEvent) {
      if (event.source === iframe.current?.contentWindow && event.data?.vbm === 'state') {
        setPlaying(event.data.playing);
      }
    }
    window.addEventListener('message', onWindowMessage);
    return () => window.removeEventListener('message', onWindowMessage);
  }, []);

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
          <iframe
            ref={iframe}
            src={url}
            title={drill.name}
            onLoad={() => send('state')}
            style={{ border: 0, width: '100%', height: '100%' }}
          />
        ) : (
          <WebView<object>
            ref={webview}
            source={{ uri: url }}
            style={styles.webview}
            // Al cargar, pide el estado inicial para el texto del primer botón.
            injectedJavaScript="try { VBM.command('state'); } catch (e) {} true;"
            onMessage={onMessage}
          />
        )}
      </View>

      <View style={styles.controls}>
        {/* 1. Reproducir o pausar (si ha terminado, vuelve a empezar) */}
        <ControlButton label={playing ? 'Pause' : 'Play'} onPress={() => send('play')} />
        {/* 2. Volver al principio (y reproducir si estaba en pausa) */}
        <ControlButton label="Restart" onPress={() => send('restart')} />
        {/* 3 y 4. Retroceder o avanzar un segundo (se queda en pausa para ver la jugada) */}
        <ControlButton label="−1 s" onPress={() => send('back')} />
        <ControlButton label="+1 s" onPress={() => send('forward')} />
      </View>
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
