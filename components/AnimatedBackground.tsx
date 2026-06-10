import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, ViewProps } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// Dos gradientes que se alternan suavemente para dar sensación de movimiento
const GRADIENT_A = {
  colors: ['#F7931E', '#3D8FC4', '#1B3A6B'] as const,
  start: { x: 0.5, y: 0 },
  end:   { x: 0.5, y: 1 },
};

const GRADIENT_B = {
  colors: ['#E8820A', '#2E7AAA', '#0F253E'] as const,
  start: { x: 0.2, y: 0 },
  end:   { x: 0.8, y: 1 },
};

interface Props extends ViewProps {
  children: React.ReactNode;
}

export function AnimatedBackground({ children, style, ...rest }: Props) {
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(fade, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        }),
        Animated.timing(fade, {
          toValue: 0,
          duration: 4000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={[styles.container, style]} {...rest}>
      {/* Gradiente base */}
      <LinearGradient
        colors={GRADIENT_A.colors}
        start={GRADIENT_A.start}
        end={GRADIENT_A.end}
        style={StyleSheet.absoluteFill}
      />
      {/* Gradiente alterno que se desvanece encima */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: fade }]}>
        <LinearGradient
          colors={GRADIENT_B.colors}
          start={GRADIENT_B.start}
          end={GRADIENT_B.end}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
