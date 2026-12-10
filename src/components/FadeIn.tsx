// Hace aparecer su contenido con un fundido y un pequeño desplazamiento hacia arriba.
// `delay` (en ms) sirve para que las tarjetas de la lista salgan una detrás de otra.
// Uso la API Animated que viene con React Native (sin librerías extra).
import { ReactNode, useEffect, useRef } from 'react';
import { Animated, StyleProp, ViewStyle } from 'react-native';

type Props = { children: ReactNode; delay?: number; style?: StyleProp<ViewStyle> };

export default function FadeIn({ children, delay = 0, style }: Props) {
  // 0 = invisible y algo más abajo; 1 = en su sitio.
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, { toValue: 1, duration: 260, delay, useNativeDriver: false }).start();
  }, [progress, delay]);

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [8, 0] });
  return <Animated.View style={[style, { opacity: progress, transform: [{ translateY }] }]}>{children}</Animated.View>;
}
