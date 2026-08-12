import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_ADOPTABLE_PETS, MOCK_FOUNDATIONS, ADOPTION_SPECIES } from '@/data/foundations';
import { useAdoptionStore } from '@/store/adoptionStore';
import { weeksCompleted, CHECKIN_TOTAL } from '@/lib/adoptionTracking';
import { AdoptablePetCard } from '@/components/AdoptablePetCard';

export default function AdoptionMarketplaceScreen() {
  const [species, setSpecies] = useState<string>('all');

  const applications = useAdoptionStore((s) => s.applications);
  const trackings = useAdoptionStore((s) => s.trackings);
  const petStatusOverrides = useAdoptionStore((s) => s.petStatusOverrides);

  const foundationById = useMemo(() => {
    const map: Record<string, (typeof MOCK_FOUNDATIONS)[number]> = {};
    MOCK_FOUNDATIONS.forEach((f) => { map[f.id] = f; });
    return map;
  }, []);

  const petById = useMemo(() => {
    const map: Record<string, (typeof MOCK_ADOPTABLE_PETS)[number]> = {};
    MOCK_ADOPTABLE_PETS.forEach((p) => { map[p.id] = p; });
    return map;
  }, []);

  const campaignFoundations = MOCK_FOUNDATIONS.filter((f) => f.hasSterilizationCampaign);

  const filteredPets = useMemo(
    () => (species === 'all' ? MOCK_ADOPTABLE_PETS : MOCK_ADOPTABLE_PETS.filter((p) => p.petType === species)),
    [species]
  );

  const goToPet = (id: string) => router.push(`/(adoption)/${id}` as any);
  const goToTracking = (id: string) => router.push(`/(adoption)/tracking/${id}` as any);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe} edges={['top']}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <FlatList
          data={filteredPets}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <>
              <View style={styles.header}>
                <Text style={styles.title}>Fundaciones y adopción</Text>
                <Text style={styles.subtitle}>Mascotas publicadas por refugios verificados</Text>
              </View>

              {trackings.length > 0 && (
                <>
                  <Text style={styles.sectionTitle}>Tu proceso de adopción</Text>
                  {trackings.map((t) => {
                    const pet = petById[t.petId];
                    if (!pet) return null;
                    const done = weeksCompleted(t);
                    return (
                      <TouchableOpacity
                        key={t.id}
                        style={styles.trackingCard}
                        onPress={() => goToTracking(t.id)}
                        activeOpacity={0.8}
                      >
                        <Image source={pet.photo} style={styles.trackingPhoto} />
                        <View style={styles.trackingBody}>
                          <Text style={styles.trackingName}>{pet.name}</Text>
                          <Text style={styles.trackingStatus}>
                            {t.status === 'completado'
                              ? '¡Adopción completada! 🎉'
                              : `Seguimiento semanal: ${done}/${CHECKIN_TOTAL}`}
                          </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#ccc" />
                      </TouchableOpacity>
                    );
                  })}
                </>
              )}

              {campaignFoundations.length > 0 && (
                <>
                  <Text style={styles.sectionTitle}>Campañas de esterilización</Text>
                  <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    data={campaignFoundations}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.rail}
                    renderItem={({ item }) => (
                      <View style={styles.campaignCard}>
                        <View style={styles.campaignBadge}>
                          <Text style={styles.campaignBadgeText}>Alianza</Text>
                        </View>
                        <Text style={styles.campaignLabel}>{item.campaignLabel}</Text>
                        <Text style={styles.campaignFoundation}>{item.name}</Text>
                      </View>
                    )}
                  />
                </>
              )}

              <Text style={styles.sectionTitle}>En adopción</Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={ADOPTION_SPECIES}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.chipRow}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[styles.chip, species === item.id && styles.chipActive]}
                    onPress={() => setSpecies(item.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.chipText, species === item.id && styles.chipTextActive]}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </>
          }
          renderItem={({ item }) => (
            <AdoptablePetCard
              pet={item}
              foundationName={foundationById[item.foundationId]?.name ?? ''}
              status={petStatusOverrides[item.id] ?? item.status}
              onPress={() => goToPet(item.id)}
            />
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

  trackingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: 20,
    marginBottom: 10,
    backgroundColor: '#EDF4FA',
    borderRadius: 16,
    padding: 12,
  },
  trackingPhoto: { width: 48, height: 48, borderRadius: 24 },
  trackingBody: { flex: 1 },
  trackingName: { fontSize: 15, fontWeight: '700', color: '#1a1a1a' },
  trackingStatus: { fontSize: 12, color: '#3D8FC4', marginTop: 2, fontWeight: '600' },

  rail: { paddingHorizontal: 20, gap: 10 },
  campaignCard: {
    width: 200,
    backgroundColor: '#fff8f0',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F7931E',
    borderStyle: 'dashed',
    padding: 12,
    gap: 4,
  },
  campaignBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F7931E',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  campaignBadgeText: { fontSize: 11, fontWeight: '800', color: '#fff' },
  campaignLabel: { fontSize: 13, fontWeight: '700', color: '#1a1a1a', marginTop: 4 },
  campaignFoundation: { fontSize: 11, color: '#999' },

  chipRow: { paddingHorizontal: 20, gap: 8 },
  chip: { borderWidth: 1.5, borderColor: '#e0e0e0', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
  chipActive: { backgroundColor: '#1B3A6B', borderColor: '#1B3A6B' },
  chipText: { fontSize: 13, color: '#555', fontWeight: '500' },
  chipTextActive: { color: '#fff' },

  gridRow: { gap: 12, paddingHorizontal: 20, marginBottom: 12 },
});
