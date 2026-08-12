import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { APP_CONFIG } from '@/constants/config';

const RULES = [
  {
    title: 'Sé auténtico.',
    body: 'Usa fotos reales de tu mascota y muestra su verdadera personalidad.',
  },
  {
    title: 'Cuídate.',
    body: 'No compartas información personal demasiado pronto.',
  },
  {
    title: 'Sé respetuoso.',
    body: 'Trata a todos los dueños y mascotas con amabilidad y consideración.',
  },
  {
    title: 'Reporta el mal comportamiento.',
    body: 'Siempre denuncia conductas inapropiadas dentro de la app.',
  },
];

export default function OnboardingWelcome() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.replace('/(auth)/welcome' as any)}>
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Image source={require('@/assets/logo-waggle.png')} style={styles.logo} resizeMode="contain" />

          <Text style={styles.title}>¡Bienvenido a {APP_CONFIG.name}!</Text>
          <Text style={styles.subtitle}>Por favor, sigue estas normas.</Text>

          {RULES.map((r, i) => (
            <View key={i} style={styles.rule}>
              <Text style={styles.ruleTitle}>{r.title}</Text>
              <Text style={styles.ruleBody}>{r.body}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.bottomArea}>
          <TouchableOpacity
            style={styles.btnAccept}
            onPress={() => router.push('/(onboarding)/pet-name' as any)}
            activeOpacity={0.85}
          >
            <Text style={styles.btnAcceptText}>Acepto</Text>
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
  closeIcon: { fontSize: 20, color: '#888' },
  scroll: {
    paddingHorizontal: 28,
    paddingBottom: 16,
  },
  logo: {
    width: 56,
    height: 56,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
    marginBottom: 24,
  },
  rule: {
    marginBottom: 20,
  },
  ruleTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  ruleBody: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
  },
  bottomArea: {
    paddingHorizontal: 28,
    paddingBottom: 28,
    paddingTop: 12,
  },
  btnAccept: {
    backgroundColor: '#1a1a1a',
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnAcceptText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
