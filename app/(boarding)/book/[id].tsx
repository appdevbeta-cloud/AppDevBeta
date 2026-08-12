import { useMemo, useRef, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator, FlatList,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_CAREGIVERS } from '@/data/caregivers';
import { MOCK_STORES } from '@/data/stores';
import { useBoardingStore } from '@/store/boardingStore';
import { useOnboardingStore } from '@/store/onboardingStore';
import { getRecommendedProducts } from '@/lib/storeRecommendations';
import { ProductCard } from '@/components/ProductCard';

function startOfDay(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

export default function BoardingBookScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const caregiver = MOCK_CAREGIVERS.find((c) => c.id === id);

  const createBooking = useBoardingStore((s) => s.createBooking);
  const petType = useOnboardingStore((s) => s.petType);
  const petBreed = useOnboardingStore((s) => s.petBreed);
  const petBirthday = useOnboardingStore((s) => s.petBirthday);

  const [dd, setDd] = useState('');
  const [mm, setMm] = useState('');
  const [yyyy, setYyyy] = useState('');
  const [nights, setNights] = useState(1);
  const [verifying, setVerifying] = useState(false);
  const ddRef = useRef<TextInput>(null);
  const yyyyRef = useRef<TextInput>(null);

  const recommended = useMemo(
    () => getRecommendedProducts({ petType, petBreed, petBirthday }, undefined, 4),
    [petType, petBreed, petBirthday]
  );
  const storeById = useMemo(() => {
    const map: Record<string, (typeof MOCK_STORES)[number]> = {};
    MOCK_STORES.forEach((s) => { map[s.id] = s; });
    return map;
  }, []);

  if (!caregiver) return null;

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
  const handleYyyy = (t: string) => setYyyy(t.replace(/[^0-9]/g, '').slice(0, 4));

  const parsedDate = dd.length === 2 && mm.length === 2 && yyyy.length === 4
    ? new Date(Number(yyyy), Number(mm) - 1, Number(dd))
    : null;

  const isRealDate = !!parsedDate
    && parsedDate.getDate() === Number(dd)
    && parsedDate.getMonth() === Number(mm) - 1
    && parsedDate.getFullYear() === Number(yyyy);

  const isFutureOrToday = !!parsedDate && startOfDay(parsedDate) >= startOfDay(new Date());
  const isDateValid = isRealDate && isFutureOrToday;

  const total = nights * caregiver.pricePerNight;

  const handlePay = () => {
    if (!isDateValid || !parsedDate) return;
    setVerifying(true);
    setTimeout(() => {
      const booking = createBooking(caregiver.id, parsedDate.getTime(), nights);
      setVerifying(false);
      router.replace(`/(boarding)/stay/${booking.id}` as any);
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>

            <Text style={styles.title}>Reservar con {caregiver.name}</Text>
            <Text style={styles.subtitle}>${caregiver.pricePerNight} por noche</Text>

            <Text style={styles.label}>Fecha de inicio</Text>
            <View style={styles.dateRow}>
              <TextInput
                style={styles.dateInput} placeholder="DD" placeholderTextColor="#bbb"
                keyboardType="number-pad" maxLength={2} value={dd} onChangeText={handleDd}
              />
              <Text style={styles.dateSep}>/</Text>
              <TextInput
                ref={ddRef} style={styles.dateInput} placeholder="MM" placeholderTextColor="#bbb"
                keyboardType="number-pad" maxLength={2} value={mm} onChangeText={handleMm}
              />
              <Text style={styles.dateSep}>/</Text>
              <TextInput
                ref={yyyyRef} style={[styles.dateInput, styles.dateInputYear]} placeholder="AAAA" placeholderTextColor="#bbb"
                keyboardType="number-pad" maxLength={4} value={yyyy} onChangeText={handleYyyy}
              />
            </View>
            <View style={styles.underline} />
            {dd.length === 2 && mm.length === 2 && yyyy.length === 4 && !isDateValid && (
              <Text style={styles.dateHint}>La fecha debe ser válida y ser hoy o en el futuro.</Text>
            )}

            <Text style={styles.label}>Noches</Text>
            <View style={styles.stepperRow}>
              <TouchableOpacity
                style={styles.stepperBtn}
                onPress={() => setNights((n) => Math.max(1, n - 1))}
                disabled={nights <= 1}
              >
                <Ionicons name="remove" size={20} color={nights <= 1 ? '#ccc' : '#1B3A6B'} />
              </TouchableOpacity>
              <Text style={styles.stepperValue}>{nights}</Text>
              <TouchableOpacity
                style={styles.stepperBtn}
                onPress={() => setNights((n) => Math.min(30, n + 1))}
                disabled={nights >= 30}
              >
                <Ionicons name="add" size={20} color={nights >= 30 ? '#ccc' : '#1B3A6B'} />
              </TouchableOpacity>
            </View>

            {recommended.length > 0 && (
              <>
                <Text style={styles.label}>Kit de viaje recomendado</Text>
                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  data={recommended}
                  keyExtractor={(item) => item.id}
                  contentContainerStyle={styles.rail}
                  renderItem={({ item }) => (
                    <ProductCard product={item} storeName={storeById[item.storeId]?.name ?? ''} />
                  )}
                />
              </>
            )}

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${total}</Text>
            </View>

            <TouchableOpacity
              style={[styles.btnPay, isDateValid && styles.btnPayActive]}
              onPress={handlePay}
              disabled={!isDateValid || verifying}
              activeOpacity={0.85}
            >
              {verifying
                ? <ActivityIndicator color="#fff" />
                : <Text style={[styles.btnPayText, isDateValid && styles.btnPayTextActive]}>Pagar y confirmar</Text>
              }
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  safe: { flex: 1 },
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 28, paddingBottom: 40 },
  backBtn: { marginTop: 8, marginBottom: 8, width: 44, height: 44, justifyContent: 'center' },
  backArrow: { fontSize: 22, color: '#333' },
  title: { fontSize: 24, fontWeight: '800', color: '#1a1a1a', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#888', marginBottom: 24 },
  label: { fontSize: 13, fontWeight: '700', color: '#333', marginTop: 20, marginBottom: 10 },

  dateRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dateInput: { fontSize: 20, color: '#1a1a1a', textAlign: 'center', minWidth: 48 },
  dateInputYear: { minWidth: 72 },
  dateSep: { fontSize: 20, color: '#bbb', fontWeight: '300' },
  underline: { height: 1.5, backgroundColor: '#ddd', marginTop: 8 },
  dateHint: { fontSize: 12, color: '#F7931E', marginTop: 8 },

  stepperRow: { flexDirection: 'row', alignItems: 'center', gap: 20 },
  stepperBtn: {
    width: 40, height: 40, borderRadius: 20, borderWidth: 1.5, borderColor: '#e0e0e0',
    alignItems: 'center', justifyContent: 'center',
  },
  stepperValue: { fontSize: 20, fontWeight: '700', color: '#1a1a1a', minWidth: 24, textAlign: 'center' },

  rail: { gap: 10, paddingBottom: 4 },

  totalRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginTop: 28, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#eee',
  },
  totalLabel: { fontSize: 15, color: '#666', fontWeight: '600' },
  totalValue: { fontSize: 22, fontWeight: '800', color: '#1B3A6B' },

  btnPay: { backgroundColor: '#e0e0e0', borderRadius: 50, paddingVertical: 16, alignItems: 'center', marginTop: 20 },
  btnPayActive: { backgroundColor: '#1B3A6B' },
  btnPayText: { fontSize: 16, fontWeight: '700', color: '#aaa' },
  btnPayTextActive: { color: '#fff' },
});
