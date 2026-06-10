import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRef, useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useOnboardingStore } from '@/store/onboardingStore';

const TOTAL_STEPS = 5;
const STEP = 2;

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

export default function PetBirthdayScreen() {
  const setPetBirthday = useOnboardingStore((s) => s.setPetBirthday);
  const [dd, setDd] = useState('');
  const [mm, setMm] = useState('');
  const [yyyy, setYyyy] = useState('');
  const mmRef = useRef<TextInput>(null);
  const ddRef = useRef<TextInput>(null);
  const yyyyRef = useRef<TextInput>(null);

  const isValid = dd.length === 2 && mm.length === 2 && yyyy.length === 4;

  const handleMm = (t: string) => {
    const v = t.replace(/[^0-9]/g, '').slice(0, 2);
    setMm(v);
    if (v.length === 2) ddRef.current?.focus();
  };

  const handleDd = (t: string) => {
    const v = t.replace(/[^0-9]/g, '').slice(0, 2);
    setDd(v);
    if (v.length === 2) yyyyRef.current?.focus();
  };

  const handleYyyy = (t: string) => {
    const v = t.replace(/[^0-9]/g, '').slice(0, 4);
    setYyyy(v);
  };

  const handleCheck = () => {
    if (!isValid) return;
    setPetBirthday(`${dd}/${mm}/${yyyy}`);
    router.push('/(onboarding)/pet-type' as any);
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
          <Text style={styles.title}>¿Cuándo nació{'\n'}tu mascota?</Text>

          <View style={styles.dateRow}>
            <TextInput
              ref={mmRef}
              style={styles.dateInput}
              placeholder="MM"
              placeholderTextColor="#bbb"
              keyboardType="number-pad"
              maxLength={2}
              value={mm}
              onChangeText={handleMm}
              autoFocus
            />
            <Text style={styles.dateSep}>/</Text>
            <TextInput
              ref={ddRef}
              style={styles.dateInput}
              placeholder="DD"
              placeholderTextColor="#bbb"
              keyboardType="number-pad"
              maxLength={2}
              value={dd}
              onChangeText={handleDd}
            />
            <Text style={styles.dateSep}>/</Text>
            <TextInput
              ref={yyyyRef}
              style={[styles.dateInput, styles.dateInputYear]}
              placeholder="AAAA"
              placeholderTextColor="#bbb"
              keyboardType="number-pad"
              maxLength={4}
              value={yyyy}
              onChangeText={handleYyyy}
            />
          </View>
          <View style={styles.underline} />

          <Text style={styles.hint}>
            El perfil muestra la edad de tu mascota, no la fecha exacta.
          </Text>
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
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dateInput: { fontSize: 22, color: '#1a1a1a', textAlign: 'center', minWidth: 48 },
  dateInputYear: { minWidth: 72 },
  dateSep: { fontSize: 22, color: '#bbb', fontWeight: '300' },
  underline: { height: 1.5, backgroundColor: '#ddd', marginTop: 8, marginBottom: 12 },
  hint: { fontSize: 14, color: '#888', lineHeight: 20 },
  fab: {
    position: 'absolute', right: 28, bottom: 40,
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: '#ccc', alignItems: 'center', justifyContent: 'center',
    elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15, shadowRadius: 4,
  },
  fabActive: { backgroundColor: '#1a1a1a' },
  fabIcon: { fontSize: 22, color: '#fff', fontWeight: '700' },
});
