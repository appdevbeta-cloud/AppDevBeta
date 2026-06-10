import { View, Text, TouchableOpacity, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CaptchaScreen() {
  const [verifying, setVerifying] = useState(false);

  const handleVerify = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      router.replace('/(onboarding)/welcome' as any);
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Image
            source={require('@/assets/logo-waggle.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>¡Verifiquemos{'\n'}que eres humano!</Text>
          <Text style={styles.subtitle}>
            Solo necesitamos confirmar que no eres un robot antes de continuar.
          </Text>

          <TouchableOpacity
            style={[styles.captchaBox, verifying && styles.captchaBoxActive]}
            onPress={handleVerify}
            disabled={verifying}
            activeOpacity={0.8}
          >
            {verifying ? (
              <ActivityIndicator color="#3D8FC4" />
            ) : (
              <>
                <View style={styles.checkbox} />
                <Text style={styles.captchaText}>No soy un robot</Text>
                <Image
                  source={require('@/assets/logo-waggle.png')}
                  style={styles.captchaLogo}
                  resizeMode="contain"
                />
              </>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  safe: { flex: 1 },
  backBtn: {
    marginTop: 8,
    marginLeft: 20,
    width: 44,
    height: 44,
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 26,
    color: '#333',
    fontWeight: '300',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 20,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
    textAlign: 'center',
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 15,
    color: '#888',
    textAlign: 'center',
    lineHeight: 22,
  },
  captchaBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#ddd',
    borderRadius: 4,
    paddingVertical: 16,
    paddingHorizontal: 20,
    width: '100%',
    gap: 14,
    marginTop: 12,
    backgroundColor: '#f9f9f9',
    minHeight: 60,
    justifyContent: 'center',
  },
  captchaBoxActive: {
    borderColor: '#3D8FC4',
    backgroundColor: '#f0f7ff',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#aaa',
    borderRadius: 3,
  },
  captchaText: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  captchaLogo: {
    width: 32,
    height: 32,
    opacity: 0.4,
  },
});
