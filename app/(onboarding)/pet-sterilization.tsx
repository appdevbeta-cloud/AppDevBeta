import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useOnboardingStore } from '@/store/onboardingStore';
import { OnboardingProgressBar } from '@/components/OnboardingProgressBar';
import { SelfDeclaredNotice } from '@/components/SelfDeclaredNotice';

const STEP = 6;

const OPTIONS = [
  { id: 'yes', label: 'Esterilizado/a', emoji: '✅' },
  { id: 'no', label: 'No esterilizado/a', emoji: '❌' },
];

export default function PetSterilizationScreen() {
  const petName = useOnboardingStore((s) => s.petName);
  const setSterilization = useOnboardingStore((s) => s.setSterilization);
  const [selected, setSelected] = useState('');

  const handleNext = () => {
    if (!selected) return;
    setSterilization(selected === 'yes');
    router.push('/(onboarding)/pet-pedigree' as any);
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
          <Text style={styles.title}>¿Cuál es el estado de{'\n'}esterilización de {petName || 'tu mascota'}?</Text>

          <View style={styles.optionsWrap}>
            {OPTIONS.map((o) => (
              <TouchableOpacity
                key={o.id}
                style={[styles.option, selected === o.id && styles.optionActive]}
                onPress={() => setSelected(o.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.optionEmoji}>{o.emoji}</Text>
                <Text style={[styles.optionLabel, selected === o.id && styles.optionLabelActive]}>
                  {o.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <SelfDeclaredNotice />
        </View>

        <View style={styles.bottomArea}>
          <TouchableOpacity
            style={[styles.btnNext, selected && styles.btnNextActive]}
            onPress={handleNext}
            disabled={!selected}
            activeOpacity={0.85}
          >
            <Text style={[styles.btnNextText, selected && styles.btnNextTextActive]}>Siguiente</Text>
          </TouchableOpacity>
        </View>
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
  title: { fontSize: 28, fontWeight: '700', color: '#1a1a1a', lineHeight: 36, marginBottom: 20 },
  optionsWrap: { gap: 12 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 18,
    gap: 14,
  },
  optionActive: { borderColor: '#1B3A6B', backgroundColor: '#f0f4ff' },
  optionEmoji: { fontSize: 22 },
  optionLabel: { fontSize: 16, color: '#333', fontWeight: '500' },
  optionLabelActive: { color: '#1B3A6B', fontWeight: '700' },
  bottomArea: { paddingHorizontal: 28, paddingBottom: 28 },
  btnNext: { backgroundColor: '#e0e0e0', borderRadius: 50, paddingVertical: 16, alignItems: 'center' },
  btnNextActive: { backgroundColor: '#1B3A6B' },
  btnNextText: { fontSize: 16, fontWeight: '600', color: '#aaa' },
  btnNextTextActive: { color: '#fff' },
});
