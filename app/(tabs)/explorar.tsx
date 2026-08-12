import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_PETS, BREEDS } from '@/data/pets';
import { PetCard } from '@/components/PetCard';

const DISTANCE_OPTIONS = [
  { label: '5 km', value: 5 },
  { label: '10 km', value: 10 },
  { label: '25 km', value: 25 },
  { label: '50 km', value: 50 },
  { label: 'Todas', value: Infinity },
];

export default function ExplorarScreen() {
  const [breed, setBreed] = useState<string>('all');
  const [distance, setDistance] = useState<number>(Infinity);
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const filtered = useMemo(() => {
    return MOCK_PETS.filter((p) => {
      if (breed !== 'all' && p.breed !== breed) return false;
      if (p.distanceKm > distance) return false;
      if (onlyAvailable && !p.available) return false;
      return true;
    });
  }, [breed, distance, onlyAvailable]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Explorar</Text>
        <Text style={styles.subtitle}>{filtered.length} mascotas encontradas</Text>
      </View>

      <View style={styles.filters}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
          data={[{ id: 'all', label: 'Todas las razas' }, ...BREEDS.map((b) => ({ id: b, label: b }))]}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.chip, breed === item.id && styles.chipActive]}
              onPress={() => setBreed(item.id)}
              activeOpacity={0.7}
            >
              <Text style={[styles.chipText, breed === item.id && styles.chipTextActive]}>{item.label}</Text>
            </TouchableOpacity>
          )}
        />

        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
          data={DISTANCE_OPTIONS}
          keyExtractor={(item) => item.label}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.chip, distance === item.value && styles.chipActive]}
              onPress={() => setDistance(item.value)}
              activeOpacity={0.7}
            >
              <Text style={[styles.chipText, distance === item.value && styles.chipTextActive]}>{item.label}</Text>
            </TouchableOpacity>
          )}
        />

        <TouchableOpacity
          style={[styles.chip, styles.availChip, onlyAvailable && styles.chipActive]}
          onPress={() => setOnlyAvailable((v) => !v)}
          activeOpacity={0.7}
        >
          <Ionicons name="checkmark-circle" size={14} color={onlyAvailable ? '#fff' : '#888'} />
          <Text style={[styles.chipText, onlyAvailable && styles.chipTextActive]}>Disponible ahora</Text>
        </TouchableOpacity>
      </View>

      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="compass-outline" size={60} color="#ddd" />
          <Text style={styles.emptyTitle}>Sin resultados</Text>
          <Text style={styles.emptySub}>Prueba con otros filtros</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.grid}
          renderItem={({ item }) => <PetCard pet={item} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: { paddingHorizontal: 16, paddingTop: 4, paddingBottom: 8 },
  title: { fontSize: 22, fontWeight: '700', color: '#1a1a1a' },
  subtitle: { fontSize: 13, color: '#888', marginTop: 2 },
  filters: { gap: 8, paddingBottom: 8 },
  chipRow: { paddingHorizontal: 16, gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipActive: {
    backgroundColor: '#1B3A6B',
    borderColor: '#1B3A6B',
  },
  chipText: { fontSize: 13, color: '#555', fontWeight: '500' },
  chipTextActive: { color: '#fff' },
  availChip: { marginHorizontal: 16, alignSelf: 'flex-start' },
  grid: { paddingHorizontal: 16, paddingBottom: 24, gap: 12 },
  gridRow: { gap: 12 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 32 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#1a1a1a' },
  emptySub: { fontSize: 13, color: '#aaa' },
});
