// Pantalla de inicio: título y la lista de drills leída de Firebase.
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { Drill } from '../models/drill';
import { getDrills } from '../services/drills';
import { colors, fonts } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [drills, setDrills] = useState<Drill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Se ejecuta una vez al abrir la pantalla (como componentDidMount).
  useEffect(() => {
    getDrills()
      .then(setDrills)
      .catch(() => setError('Could not load the drills.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.lime} size="large" />
      </View>
    );
  }

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.content}
      data={drills}
      keyExtractor={(drill) => drill.id}
      ListHeaderComponent={<Text style={styles.title}>Volleyball drills</Text>}
      ListEmptyComponent={<Text style={styles.muted}>{error || 'No drills yet.'}</Text>}
      renderItem={({ item }) => (
        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate('Detail', { drill: item })}
        >
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.muted}>
            {item.players} players · {item.space}
          </Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  list: { backgroundColor: colors.background },
  content: { padding: 16, gap: 12 },
  title: { fontFamily: fonts.title, fontSize: 40, color: colors.lime },
  card: {
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
  },
  name: { fontFamily: fonts.bold, fontSize: 16, color: colors.text, marginBottom: 4 },
  muted: { fontFamily: fonts.text, color: colors.muted },
});
