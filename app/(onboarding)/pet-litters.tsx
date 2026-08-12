import { View, Text, TextInput, TouchableOpacity, StyleSheet, Keyboard } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useOnboardingStore } from '@/store/onboardingStore';
import { OnboardingProgressBar } from '@/components/OnboardingProgressBar';
import { SelfDeclaredNotice } from '@/components/SelfDeclaredNotice';

const STEP = 8;

const OPTIONS = [
  { id: 'yes', label: 'Sí' },
  { id: 'no', label: 'No' },
];

export default function PetLittersScreen() {
  const petName = useOnboardingStore((s) => s.petName);
  const setPreviousLitters = useOnboardingStore((s) => s.setPreviousLitters);
  const [selected, setSelected] = useState('');
  const [count, setCount] = useState('');

  const isValid = selected === 'no' || (selected === 'yes' && count.length > 0);

  const handleCount = (t: string) => {
    const v = t.replace(/[^0-9]/g, '').slice(0, 2);
    setCount(v);
    if (v.length === 2) Keyboard.dismiss();
  };

  const handleNext = () => {
    if (!isValid) return;
    setPreviousLitters(selected === 'yes', selected === 'yes' ? Number(count) : 0);
    router.push('/(onboarding)/pet-photos' as any);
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
          <Text style={styles.title}>¿{petName || 'Tu mascota'} ha tenido{'\n'}camadas previas?</Text>

          <View style={styles.optionsWrap}>
            {OPTIONS.map((o) => (
              <TouchableOpacity
                key={o.id}
                style={[styles.option, selected === o.id && styles.optionActive]}
                onPress={() => { setSelected(o.id); if (o.id === 'no') setCount(''); }}
                activeOpacity={0.7}
              >
                <Text style={[styles.optionLabel, selected === o.id && styles.optionLabelActive]}>
                  {o.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {selected === 'yes' && (
            <View style={styles.detailWrap}>
              <TextInput
                style={styles.input}
                placeholder="¿Cuántas?"
                placeholderTextColor="#bbb"
                keyboardType="number-pad"
                value={count}
                onChangeText={handleCount}
                autoFocus
              />
              <View style={styles.underline} />
            </View>
          )}

          <SelfDeclaredNotice />
        </View>

        <View style={styles.bottomArea}>
          <TouchableOpacity
            style={[styles.btnNext, isValid && styles.btnNextActive]}
            onPress={handleNext}
            disabled={!isValid}
            activeOpacity={0.85}
          >
            <Text style={[styles.btnNextText, isValid && styles.btnNextTextActive]}>Siguiente</Text>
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
  optionsWrap: { flexDirection: 'row', gap: 12 },
  option: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    paddingVertical: 16,
  },
  optionActive: { borderColor: '#1B3A6B', backgroundColor: '#f0f4ff' },
  optionLabel: { fontSize: 16, color: '#333', fontWeight: '500' },
  optionLabelActive: { color: '#1B3A6B', fontWeight: '700' },
  detailWrap: { marginTop: 24 },
  input: { fontSize: 16, color: '#1a1a1a', paddingVertical: 8 },
  underline: { height: 1.5, backgroundColor: '#ddd', marginTop: 4 },
  bottomArea: { paddingHorizontal: 28, paddingBottom: 28 },
  btnNext: { backgroundColor: '#e0e0e0', borderRadius: 50, paddingVertical: 16, alignItems: 'center' },
  btnNextActive: { backgroundColor: '#1B3A6B' },
  btnNextText: { fontSize: 16, fontWeight: '600', color: '#aaa' },
  btnNextTextActive: { color: '#fff' },
});
