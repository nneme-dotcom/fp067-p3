// Pantalla de detalle de un drill: muestra todos los campos que vienen de Firestore.
// La imagen se amplía a pantalla completa al tocarla (un Modal).
import { useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { colors, fonts, MAX_WIDTH } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: Props) {
  const { drill } = route.params;
  // true cuando la imagen está ampliada.
  const [zoomed, setZoomed] = useState(false);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{drill.name}</Text>

      {/* Datos cortos en etiquetas */}
      <View style={styles.tags}>
        <Text style={styles.tag}>{drill.players} players</Text>
        <Text style={styles.tag}>{drill.space}</Text>
        {drill.group ? <Text style={styles.tag}>{drill.group}</Text> : null}
        {drill.focus ? <Text style={styles.tag}>Focus: {drill.focus}</Text> : null}
      </View>

      {/* Imagen: al tocarla se abre en grande */}
      {drill.image ? (
        <Pressable onPress={() => setZoomed(true)} accessibilityRole="imagebutton" accessibilityLabel="Enlarge image">
          <Image source={{ uri: drill.image }} style={styles.image} resizeMode="cover" />
          <Text style={styles.hint}>Tap the image to enlarge it</Text>
        </Pressable>
      ) : (
        <Text style={styles.hint}>This drill has no image yet.</Text>
      )}

      <Pressable style={styles.button} onPress={() => navigation.navigate('Player', { drill })} accessibilityRole="button">
        <Text style={styles.buttonText}>Watch video</Text>
      </Pressable>

      <Field label="Objective" text={drill.objective} />
      <Field label="Description" text={drill.description} />
      <Field label="Key points" text={drill.cues} bulleted />
      <Field label="Equipment" text={drill.equipment} />
      <Field label="Fixed roles" text={drill.fixedRoles} />
      <Field label="Rotating players" text={drill.rotating} />
      <Field label="Sequence" text={drill.sequence} numbered />
      <Field label="Rotation" text={drill.rotation} />
      <Field label="Variants and progressions" text={drill.progressions} />

      {/* Imagen a pantalla completa. Se cierra tocando en cualquier sitio. */}
      <Modal visible={zoomed} transparent animationType="fade" onRequestClose={() => setZoomed(false)}>
        <Pressable style={styles.modal} onPress={() => setZoomed(false)} accessibilityRole="button" accessibilityLabel="Close image">
          {drill.image ? (
            <Image source={{ uri: drill.image }} style={styles.fullImage} resizeMode="contain" />
          ) : null}
          <Text style={styles.close}>Tap to close</Text>
        </Pressable>
      </Modal>
    </ScrollView>
  );
}

type FieldProps = { label: string; text?: string; numbered?: boolean; bulleted?: boolean };

// Un campo con su título. Si el texto tiene varias líneas, se muestra una por párrafo
// (numeradas en la secuencia y con viñeta en los puntos clave). Si el campo está vacío, no se pinta nada.
function Field({ label, text, numbered, bulleted }: FieldProps) {
  if (!text) return null;
  const lines = text.split('\n').filter((line) => line.trim() !== '');

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {lines.map((line, i) => (
        <Text key={i} style={styles.text}>
          {numbered ? `${i + 1}. ` : bulleted ? '• ' : ''}
          {line}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background },
  content: { padding: 16, gap: 16, width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },
  title: { fontFamily: fonts.title, fontSize: 32, color: colors.lime },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.text,
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  image: { width: '100%', aspectRatio: 16 / 9, borderRadius: 8, backgroundColor: colors.surfaceAlt },
  hint: { fontFamily: fonts.text, fontSize: 13, color: colors.muted, marginTop: 6 },
  button: { backgroundColor: colors.lime, borderRadius: 8, padding: 14, alignItems: 'center' },
  buttonText: { fontFamily: fonts.bold, color: colors.onLime },
  field: { gap: 6 },
  label: { fontFamily: fonts.title, fontSize: 22, color: colors.lime },
  text: { fontFamily: fonts.text, color: colors.text, lineHeight: 22 },
  modal: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.95)', alignItems: 'center', justifyContent: 'center', padding: 8 },
  fullImage: { width: '100%', height: '85%' },
  close: { fontFamily: fonts.bold, color: colors.lime, marginTop: 12 },
});
