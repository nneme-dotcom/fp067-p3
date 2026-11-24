// Pantalla de detalle de un drill.
// Esqueleto: de momento muestra el nombre y el botón del reproductor.
// Los campos completos y la imagen ampliable van en el hito v3.2-detalle.
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { colors, fonts } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: Props) {
  const { drill } = route.params;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{drill.name}</Text>
      <Text style={styles.text}>{drill.objective}</Text>
      <Pressable style={styles.button} onPress={() => navigation.navigate('Player', { drill })}>
        <Text style={styles.buttonText}>Watch video</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background },
  content: { padding: 16, gap: 12 },
  title: { fontFamily: fonts.title, fontSize: 32, color: colors.lime },
  text: { fontFamily: fonts.text, color: colors.text, lineHeight: 22 },
  button: { backgroundColor: colors.lime, borderRadius: 8, padding: 14, alignItems: 'center' },
  buttonText: { fontFamily: fonts.bold, color: colors.onLime },
});
