// Punto de entrada: carga las fuentes y monta la navegación (Stack de 3 pantallas).
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts, BebasNeue_400Regular } from '@expo-google-fonts/bebas-neue';
import { Inter_400Regular, Inter_700Bold } from '@expo-google-fonts/inter';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import PlayerScreen from './src/screens/PlayerScreen';
import { RootStackParamList } from './src/navigation/types';
import { colors, fonts } from './src/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [fontsLoaded] = useFonts({ BebasNeue_400Regular, Inter_400Regular, Inter_700Bold });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator color={colors.lime} />
      </View>
    );
  }

  return (
    <NavigationContainer theme={DarkTheme}>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={({ navigation }) => ({
          // Cabecera con colores propios: fondo negro, título y flecha en lima.
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.lime,
          headerTitleStyle: { fontFamily: fonts.title, fontSize: 24 },
          // Botón «Home» a la derecha para volver al inicio desde cualquier pantalla.
          headerRight: () => (
            <Pressable onPress={() => navigation.popToTop()} hitSlop={10} accessibilityRole="button" style={{ marginRight: 8 }}>
              <Text style={{ color: colors.lime, fontFamily: fonts.bold }}>Home</Text>
            </Pressable>
          ),
        })}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'VBE Eagles', headerRight: undefined }} />
        <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Drill' }} />
        <Stack.Screen name="Player" component={PlayerScreen} options={{ title: 'Video' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
