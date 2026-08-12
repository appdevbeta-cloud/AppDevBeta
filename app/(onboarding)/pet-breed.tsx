import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
} from 'react-native';
import { useState, useRef } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useOnboardingStore } from '@/store/onboardingStore';
import { OnboardingProgressBar } from '@/components/OnboardingProgressBar';
import { SelfDeclaredNotice } from '@/components/SelfDeclaredNotice';

const STEP = 4;

export default function PetBreedScreen() {
  const petName = useOnboardingStore((s) => s.petName);
  const setPetBreed = useOnboardingStore((s) => s.setPetBreed);
  const [breed, setBreed] = useState('');
  const inputRef = useRef<TextInput>(null);

  const isValid = breed.trim().length >= 2;

  const handleCheck = () => {
    if (!isValid) return;
    setPetBreed(breed.trim());
    router.push('/(onboarding)/pet-gender' as any);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <OnboardingProgressBar step={STEP} />

        <View style={styles.content}>
          <Text style={styles.title}>¿Cuál es la raza{'\n'}de {petName || 'tu mascota'}?</Text>

          <TextInput
            ref={inputRef}
            style={styles.input}
            placeholder="Ej. Golden Retriever, Mestizo..."
            placeholderTextColor="#bbb"
            value={breed}
            onChangeText={setBreed}
            autoFocus
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="done"
            onSubmitEditing={handleCheck}
          />
          <View style={styles.underline} />

          <SelfDeclaredNotice />
        </View>

        <TouchableOpacity
          style={[styles.fab, isValid && styles.fabActive]}
          onPress={handleCheck}
          disabled={!isValid}
        >
          <Text style={styles.fabIcon}>✓</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  safe: { flex: 1 },
  backBtn: { marginTop: 8, marginLeft: 20, width: 44, height: 44, justifyContent: 'center' },
  backArrow: { fontSize: 22, color: '#333' },
  content: { flex: 1, paddingHorizontal: 28, paddingTop: 8 },
  title: { fontSize: 28, fontWeight: '700', color: '#1a1a1a', lineHeight: 36, marginBottom: 32 },
  input: { fontSize: 20, color: '#1a1a1a', paddingVertical: 8 },
  underline: { height: 1.5, backgroundColor: '#ddd', marginBottom: 12 },
  fab: {
    position: 'absolute',
    right: 28,
    bottom: 40,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  fabActive: { backgroundColor: '#1a1a1a' },
  fabIcon: { fontSize: 22, color: '#fff', fontWeight: '700' },
});
