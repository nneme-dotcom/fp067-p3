// Pantalla del reproductor: el vídeo MP4 del drill (su URL viene de Firestore, campo videoUrl)
// con 6 botones propios: Play/Pause, Restart, −5 s, +5 s, Mute y Fullscreen.
// Uso expo-video: funciona igual en el móvil (Expo Go) y en la web (CodeSandbox), donde es una etiqueta <video>.
import { useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { colors, fonts, MAX_WIDTH } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Player'>;

// Segundos que avanzan o retroceden los botones −5 s y +5 s.
const STEP = 5;

// Alto que dejo libre para la cabecera, el título, el tiempo y los botones,
// así el vídeo y los controles caben juntos en la pantalla (también en un portátil).
const RESERVED_HEIGHT = 300;

// Pasa segundos a «m:ss» (por ejemplo 65 → «1:05»).
function clock(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export default function PlayerScreen({ route }: Props) {
  const { drill } = route.params;
  const view = useRef<VideoView>(null);

  // Ancho del vídeo: el de la pantalla menos los márgenes, sin pasar del máximo
  // y sin que su alto (16:9) empuje los botones fuera de la pantalla.
  const { width, height } = useWindowDimensions();
  const videoWidth = Math.min(width - 32, MAX_WIDTH, Math.max(240, ((height - RESERVED_HEIGHT) * 16) / 9));

  // El reproductor: se crea con la URL del vídeo y avisa del tiempo cada cuarto de segundo.
  const player = useVideoPlayer(drill.videoUrl ?? null, (p) => {
    p.loop = false;
    p.timeUpdateEventInterval = 0.25;
  });

  // Estado del reproductor que se ve en los botones: si está en marcha, si está en silencio y el tiempo.
  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });
  const { muted } = useEvent(player, 'mutedChange', { muted: player.muted });
  const { currentTime } = useEvent(player, 'timeUpdate', {
    currentTime: player.currentTime,
    currentLiveTimestamp: null,
    currentOffsetFromLive: null,
    bufferedPosition: 0,
  });

  // Reproducir o pausar. Si el vídeo ha terminado, vuelve a empezar.
  function togglePlay() {
    if (isPlaying) {
      player.pause();
      return;
    }
    if (player.duration > 0 && player.currentTime >= player.duration - 0.1) player.currentTime = 0;
    player.play();
  }

  // Volver al principio y reproducir.
  function restart() {
    player.currentTime = 0;
    player.play();
  }

  if (!drill.videoUrl) {
    return (
      <View style={[styles.screen, styles.content]}>
        <Text style={styles.title}>{drill.name}</Text>
        <Text style={styles.muted}>This drill has no video yet.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={[styles.title, { width: videoWidth }]}>{drill.name}</Text>

      <View style={[styles.player, { width: videoWidth }]}>
        <VideoView
          ref={view}
          player={player}
          style={styles.video}
          contentFit="contain"
          nativeControls={false}
          fullscreenOptions={{ enable: true }}
        />
      </View>

      <Text style={styles.time}>
        {clock(currentTime)} / {clock(player.duration || 0)}
      </Text>

      <View style={styles.controls}>
        {/* 1. Reproducir o pausar */}
        <ControlButton label={isPlaying ? 'Pause' : 'Play'} onPress={togglePlay} />
        {/* 2. Volver al principio */}
        <ControlButton label="Restart" onPress={restart} />
        {/* 3 y 4. Retroceder o avanzar 5 segundos */}
        <ControlButton label={`−${STEP} s`} onPress={() => player.seekBy(-STEP)} />
        <ControlButton label={`+${STEP} s`} onPress={() => player.seekBy(STEP)} />
        {/* 5. Silencio (los vídeos de los drills no tienen sonido, pero el control funciona con cualquier vídeo) */}
        <ControlButton label={muted ? 'Unmute' : 'Mute'} onPress={() => (player.muted = !muted)} />
        {/* 6. Pantalla completa */}
        <ControlButton label="Fullscreen" onPress={() => view.current?.enterFullscreen()} />
      </View>
    </ScrollView>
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
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, gap: 12, alignItems: 'center' },
  title: { fontFamily: fonts.title, fontSize: 32, color: colors.lime },
  muted: { fontFamily: fonts.text, color: colors.muted },
  player: { aspectRatio: 16 / 9, borderRadius: 8, overflow: 'hidden', backgroundColor: colors.surfaceAlt },
  video: { width: '100%', height: '100%' },
  time: { fontFamily: fonts.bold, color: colors.text, textAlign: 'center' },
  controls: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', maxWidth: MAX_WIDTH },
  control: { backgroundColor: colors.lime, borderRadius: 8, paddingVertical: 12, paddingHorizontal: 14, minWidth: 64, alignItems: 'center' },
  controlText: { fontFamily: fonts.bold, color: colors.onLime },
});
