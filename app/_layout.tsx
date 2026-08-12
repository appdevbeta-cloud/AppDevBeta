import { useEffect } from 'react';
import { Platform, View, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useAuthStore } from '@/store/authStore';

export default function RootLayout() {
  const initialize = useAuthStore((s) => s.initialize);

  useEffect(() => {
    initialize();
  }, []);

  return (
    <View style={styles.backdrop}>
      <View style={styles.frame}>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(onboarding)" />
          <Stack.Screen name="hub" />
          <Stack.Screen name="(store)" />
          <Stack.Screen name="(adoption)" />
          <Stack.Screen name="(boarding)" />
          <Stack.Screen name="(tabs)" />
        </Stack>
      </View>
    </View>
  );
}

// En web de escritorio, el layout se estiraba a todo el ancho de la ventana
// (sin esto, las grillas de cards/fotos se ven gigantes). Se simula un
// "marco de teléfono" centrado; en nativo no cambia nada.
const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    ...(Platform.OS === 'web' ? { alignItems: 'center' as const, backgroundColor: '#dfe3e8' } : {}),
  },
  frame: {
    flex: 1,
    width: '100%',
    ...(Platform.OS === 'web' ? { maxWidth: 480 } : {}),
  },
});
