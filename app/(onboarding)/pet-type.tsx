import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useOnboardingStore } from '@/store/onboardingStore';

const TOTAL_STEPS = 5;
const STEP = 3;

const PET_TYPES = [
  { id: 'dog',    label: 'Perro',   emoji: '🐕' },
  { id: 'cat',    label: 'Gato',    emoji: '🐈' },
  { id: 'rabbit', label: 'Conejo',  emoji: '🐇' },
  { id: 'bird',   label: 'Ave',     emoji: '🦜' },
  { id: 'other',  label: 'Otro',    emoji: '🐾' },
];

function ProgressBar() {
  return (
    <View style={pb.wrap}>
      {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
        <View key={i} style={[pb.segment, i < STEP ? pb.active : pb.inactive]} />
      ))}
    </View>
  );
}

const pb = StyleSheet.create({
  wrap: { flexDirection: 'row', gap: 4, paddingHorizontal: 28, marginBottom: 24 },
  segment: { flex: 1, height: 3, borderRadius: 2 },
  active: { backgroundColor: '#F7931E' },
  inactive: { backgroundColor: '#e0e0e0' },
});

export default function PetTypeScreen() {
  const setPetType = useOnboardingStore((s) => s.setPetType);
  const [selected, setSelected] = useState('');

  const handleNext = () => {
    if (!selected) return;
    setPetType(selected);
    router.push('/(onboarding)/pet-gender' as any);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <ProgressBar />

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>¿Qué tipo de{'\n'}mascota tienes?</Text>

          {PET_TYPES.map((pt) => (
            <TouchableOpacity
              key={pt.id}
              style={[styles.option, selected === pt.id && styles.optionActive]}
              onPress={() => setSelected(pt.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.optionEmoji}>{pt.emoji}</Text>
              <Text style={[styles.optionLabel, selected === pt.id && styles.optionLabelActive]}>
                {pt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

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
  content: { paddingHorizontal: 28, paddingTop: 8, paddingBottom: 16, gap: 12 },
  title: { fontSize: 28, fontWeight: '700', color: '#1a1a1a', lineHeight: 36, marginBottom: 20 },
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
  optionActive: {
    borderColor: '#1B3A6B',
    backgroundColor: '#f0f4ff',
  },
  optionEmoji: { fontSize: 24 },
  optionLabel: { fontSize: 16, color: '#333', fontWeight: '500' },
  optionLabelActive: { color: '#1B3A6B', fontWeight: '700' },
  bottomArea: { paddingHorizontal: 28, paddingBottom: 28 },
  btnNext: {
    backgroundColor: '#e0e0e0',
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnNextActive: { backgroundColor: '#1B3A6B' },
  btnNextText: { fontSize: 16, fontWeight: '600', color: '#aaa' },
  btnNextTextActive: { color: '#fff' },
});
