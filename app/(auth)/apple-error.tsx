import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AppleErrorScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Image
            source={require('@/assets/logo-waggle.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>Apple ID{'\n'}no encontrado</Text>
          <Text style={styles.subtitle}>
            No pudimos encontrar una cuenta vinculada a ese Apple ID.
          </Text>
        </View>

        <View style={styles.bottomArea}>
          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={() => router.replace('/(auth)/register' as any)}
            activeOpacity={0.85}
          >
            <Text style={styles.btnPrimaryText}>Crear una cuenta nueva</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  safe: { flex: 1 },
  closeBtn: {
    marginTop: 8,
    marginLeft: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 20,
    color: '#888',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    gap: 16,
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
  bottomArea: {
    paddingHorizontal: 28,
    paddingBottom: 28,
  },
  btnPrimary: {
    backgroundColor: '#1a1a1a',
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnPrimaryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
