// Punto de entrada: carga las fuentes y monta la navegación (Stack de 3 pantallas).
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme, LinkingOptions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts } from 'expo-font';
// Importo cada fuente por su ruta: así solo entran en la app los dos pesos de Inter que uso,
// y no los 18 del paquete.
import { BebasNeue_400Regular } from '@expo-google-fonts/bebas-neue/400Regular';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import Ionicons from '@expo/vector-icons/Ionicons';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import PlayerScreen from './src/screens/PlayerScreen';
import { RootStackParamList } from './src/navigation/types';
import { feedback } from './src/components/feedback';
import { colors, fonts } from './src/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Direcciones de cada pantalla en la web: / (lista), /drill/<id> (detalle) y /drill/<id>/video.
// Con initialRouteName, si se abre directamente un drill, debajo queda la lista para poder volver.
const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [],
  config: {
    initialRouteName: 'Home',
    screens: { Home: '', Detail: 'drill/:id', Player: 'drill/:id/video' },
  },
};

export default function App() {
  // Las fuentes de la app y la de los iconos, antes de pintar nada.
  const [fontsLoaded] = useFonts({ BebasNeue_400Regular, Inter_400Regular, Inter_700Bold, ...Ionicons.font });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator color={colors.lime} />
      </View>
    );
  }

  return (
    <NavigationContainer
      theme={DarkTheme}
      linking={linking}
      // Título de la pestaña del navegador: el nombre del drill y el del club.
      documentTitle={{ formatter: (options) => (options?.title ? `${options.title} · VBE Eagles` : 'VBE Eagles Drills') }}
    >
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={({ navigation }) => ({
          // Cabecera negra con el título y la flecha en lima.
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.lime,
          headerTitleStyle: { fontFamily: fonts.title, fontSize: 24 },
          headerShadowVisible: false,
          animation: 'slide_from_right',
          // Botón «Home» a la derecha para volver al inicio desde cualquier pantalla.
          headerRight: () => (
            <Pressable
              onPress={() => navigation.popToTop()}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Home"
              style={(state) => [{ flexDirection: 'row', alignItems: 'center', gap: 6, marginRight: 8, padding: 4, borderRadius: 6 }, feedback(state)]}
            >
              <Ionicons name="home-outline" size={18} color={colors.lime} />
              <Text style={{ color: colors.lime, fontFamily: fonts.bold, fontSize: 15 }}>Home</Text>
            </Pressable>
          ),
        })}
      >
        {/* headerTitle es el título de la cabecera; title (el nombre del drill, lo pone cada pantalla)
            es el de la pestaña del navegador */}
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerTitle: 'VBE Eagles', headerRight: undefined }} />
        <Stack.Screen name="Detail" component={DetailScreen} options={{ headerTitle: 'Drill' }} />
        <Stack.Screen name="Player" component={PlayerScreen} options={{ headerTitle: 'Video' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
