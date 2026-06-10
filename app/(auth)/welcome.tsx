import { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedBackground } from '@/components/AnimatedBackground';

export default function WelcomeScreen() {
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -10,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <AnimatedBackground>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safe}>
        <View style={styles.logoArea}>
          <Animated.Image
            source={require('@/assets/logo-waggle.png')}
            style={[styles.logo, { transform: [{ translateY: floatAnim }] }]}
            resizeMode="contain"
          />
        </View>

        <View style={styles.bottom}>
          <Text style={styles.terms}>
            Al tocar “Crear cuenta” o Iniciar sesión”, aceptas nuestros Términos. Conoce cómo procesamos tus datos en nuestra{' '}
            <Text style={styles.termsLink}>Política de privacidad </Text> y{' '}
            <Text style={styles.termsLink}>Política de cookies.</Text>
          </Text>

          <TouchableOpacity
            style={styles.btnOutline}
            onPress={() => router.push('/(auth)/login' as any)}
            activeOpacity={0.85}
          >
            <Text style={styles.btnOutlineText}>Iniciar sesión</Text>
          </TouchableOpacity>


          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={() => router.push('/(auth)/register' as any)}
            activeOpacity={0.85}
          >
            <Text style={styles.btnPrimaryText}>Crear cuenta</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/(auth)/forgot-password' as any)}
            style={styles.problemsWrap}
          >
            <Text style={styles.problemsText}>¿Problemas para iniciar sesión?</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </AnimatedBackground>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    justifyContent: 'space-between',
  },
  logoArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 240,
    height: 160,
  },
  bottom: {
    paddingHorizontal: 32,
    paddingBottom: 28,
    gap: 12,
  },
  terms: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 4,
  },
  termsLink: {
    fontWeight: '700',
    color: '#fff',
    textDecorationLine: 'underline',
  },
  btnPrimary: {
    backgroundColor: '#fff',
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnPrimaryText: {
    color: '#1B3A6B',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  btnOutline: {
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnOutlineText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  problemsWrap: {
    alignItems: 'center',
    paddingVertical: 6,
  },
  problemsText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
});
