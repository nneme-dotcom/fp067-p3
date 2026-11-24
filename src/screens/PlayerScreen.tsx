// Pantalla del reproductor multimedia.
// Esqueleto: el vídeo y sus controles van en el hito v3.3-media.
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { colors, fonts } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Player'>;

export default function PlayerScreen({ route }: Props) {
  const { drill } = route.params;

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{drill.name}</Text>
      <Text style={styles.muted}>{drill.video ? drill.video : 'This drill has no video yet.'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12, backgroundColor: colors.background },
  title: { fontFamily: fonts.title, fontSize: 32, color: colors.lime },
  muted: { fontFamily: fonts.text, color: colors.muted },
});
