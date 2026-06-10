import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useOnboardingStore } from '@/store/onboardingStore';

const TOTAL_STEPS = 5;
const STEP = 4;

const GENDERS = [
  { id: 'male',   label: 'Macho', emoji: '♂️' },
  { id: 'female', label: 'Hembra', emoji: '♀️' },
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

export default function PetGenderScreen() {
  const petName = useOnboardingStore((s) => s.petName);
  const setPetGender = useOnboardingStore((s) => s.setPetGender);
  const [selected, setSelected] = useState('');
  const [showInProfile, setShowInProfile] = useState(false);

  const handleNext = () => {
    if (!selected) return;
    setPetGender(selected, showInProfile);
    router.push('/(onboarding)/pet-photos' as any);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <ProgressBar />

        <View style={styles.content}>
          <Text style={styles.title}>¿Cuál es el género{'\n'}de {petName || 'tu mascota'}?</Text>
          <Text style={styles.subtitle}>
            Selecciona la opción que mejor describa a tu mascota.
          </Text>

          <View style={styles.optionsWrap}>
            {GENDERS.map((g) => (
              <TouchableOpacity
                key={g.id}
                style={[styles.option, selected === g.id && styles.optionActive]}
                onPress={() => setSelected(g.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.optionEmoji}>{g.emoji}</Text>
                <Text style={[styles.optionLabel, selected === g.id && styles.optionLabelActive]}>
                  {g.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={styles.checkRow}
            onPress={() => setShowInProfile(!showInProfile)}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, showInProfile && styles.checkboxActive]}>
              {showInProfile && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.checkLabel}>Mostrar género en el perfil</Text>
          </TouchableOpacity>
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
  title: { fontSize: 28, fontWeight: '700', color: '#1a1a1a', lineHeight: 36, marginBottom: 10 },
  subtitle: { fontSize: 14, color: '#666', lineHeight: 20, marginBottom: 28 },
  optionsWrap: { gap: 12, marginBottom: 28 },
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
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  checkbox: {
    width: 22, height: 22, borderWidth: 2,
    borderColor: '#bbb', borderRadius: 4,
    alignItems: 'center', justifyContent: 'center',
  },
  checkboxActive: { borderColor: '#1B3A6B', backgroundColor: '#1B3A6B' },
  checkmark: { color: '#fff', fontSize: 13, fontWeight: '700' },
  checkLabel: { fontSize: 14, color: '#555' },
  bottomArea: { paddingHorizontal: 28, paddingBottom: 28 },
  btnNext: { backgroundColor: '#e0e0e0', borderRadius: 50, paddingVertical: 16, alignItems: 'center' },
  btnNextActive: { backgroundColor: '#1B3A6B' },
  btnNextText: { fontSize: 16, fontWeight: '600', color: '#aaa' },
  btnNextTextActive: { color: '#fff' },
});
