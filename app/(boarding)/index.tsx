import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_CAREGIVERS, CAREGIVER_TYPES } from '@/data/caregivers';
import { useBoardingStore } from '@/store/boardingStore';
import { getBookingStatus, formatDateRange } from '@/lib/boardingStatus';
import { CaregiverCard } from '@/components/CaregiverCard';
import { BookingStatus } from '@/types/boarding';

const STATUS_LABEL: Record<BookingStatus, string> = {
  confirmada: 'Confirmada',
  en_curso: 'En curso',
  completada: 'Completada',
};

const STATUS_COLOR: Record<BookingStatus, string> = {
  confirmada: '#F7931E',
  en_curso: '#1D9E75',
  completada: '#888',
};

export default function BoardingMarketplaceScreen() {
  const [type, setType] = useState<string>('all');
  const bookings = useBoardingStore((s) => s.bookings);

  const caregiverById = useMemo(() => {
    const map: Record<string, (typeof MOCK_CAREGIVERS)[number]> = {};
    MOCK_CAREGIVERS.forEach((c) => { map[c.id] = c; });
    return map;
  }, []);

  const filteredCaregivers = useMemo(
    () => (type === 'all' ? MOCK_CAREGIVERS : MOCK_CAREGIVERS.filter((c) => c.type === type)),
    [type]
  );

  const goToCaregiver = (id: string) => router.push(`/(boarding)/${id}` as any);
  const goToStay = (id: string) => router.push(`/(boarding)/stay/${id}` as any);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe} edges={['top']}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <FlatList
          data={filteredCaregivers}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <>
              <View style={styles.header}>
                <Text style={styles.title}>Alojamiento y cuidado</Text>
                <Text style={styles.subtitle}>Veterinarias, guarderías y cuidadores certificados</Text>
              </View>

              {bookings.length > 0 && (
                <>
                  <Text style={styles.sectionTitle}>Tu estadía</Text>
                  {bookings.map((b) => {
                    const caregiver = caregiverById[b.caregiverId];
                    if (!caregiver) return null;
                    const status = getBookingStatus(b);
                    return (
                      <TouchableOpacity
                        key={b.id}
                        style={styles.stayCard}
                        onPress={() => goToStay(b.id)}
                        activeOpacity={0.8}
                      >
                        <View style={styles.stayBody}>
                          <Text style={styles.stayName}>{caregiver.name}</Text>
                          <Text style={styles.stayDates}>{formatDateRange(b)}</Text>
                        </View>
                        <View style={[styles.statusPill, { backgroundColor: STATUS_COLOR[status] }]}>
                          <Text style={styles.statusPillText}>{STATUS_LABEL[status]}</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#ccc" />
                      </TouchableOpacity>
                    );
                  })}
                </>
              )}

              <Text style={styles.sectionTitle}>Cuidadores</Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={CAREGIVER_TYPES}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.chipRow}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[styles.chip, type === item.id && styles.chipActive]}
                    onPress={() => setType(item.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.chipText, type === item.id && styles.chipTextActive]}>{item.label}</Text>
                  </TouchableOpacity>
                )}
              />
            </>
          }
          renderItem={({ item }) => (
            <View style={styles.caregiverRow}>
              <CaregiverCard caregiver={item} onPress={() => goToCaregiver(item.id)} />
            </View>
          )}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  safe: { flex: 1 },
  backBtn: { marginTop: 8, marginLeft: 20, width: 44, height: 44, justifyContent: 'center' },
  backArrow: { fontSize: 22, color: '#333' },
  list: { paddingBottom: 24 },
  header: { paddingHorizontal: 24, paddingTop: 4, paddingBottom: 8 },
  title: { fontSize: 26, fontWeight: '800', color: '#1B3A6B' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a1a', paddingHorizontal: 20, marginTop: 20, marginBottom: 10 },

  stayCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 20,
    marginBottom: 10,
    backgroundColor: '#EDF4FA',
    borderRadius: 16,
    padding: 14,
  },
  stayBody: { flex: 1 },
  stayName: { fontSize: 15, fontWeight: '700', color: '#1a1a1a' },
  stayDates: { fontSize: 12, color: '#3D8FC4', marginTop: 2, fontWeight: '600' },
  statusPill: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  statusPillText: { fontSize: 11, fontWeight: '700', color: '#fff' },

  chipRow: { paddingHorizontal: 20, gap: 8 },
  chip: { borderWidth: 1.5, borderColor: '#e0e0e0', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
  chipActive: { backgroundColor: '#1B3A6B', borderColor: '#1B3A6B' },
  chipText: { fontSize: 13, color: '#555', fontWeight: '500' },
  chipTextActive: { color: '#fff' },

  caregiverRow: { paddingHorizontal: 20, marginTop: 10 },
});
