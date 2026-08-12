import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useOnboardingStore } from '@/store/onboardingStore';
import { MOCK_STORES, MOCK_COUPONS, STORE_CATEGORIES } from '@/data/stores';
import { getRecommendedProducts } from '@/lib/storeRecommendations';
import { StoreCard } from '@/components/StoreCard';
import { ProductCard } from '@/components/ProductCard';
import { CouponCard } from '@/components/CouponCard';

export default function StoreMarketplaceScreen() {
  const petName = useOnboardingStore((s) => s.petName);
  const petType = useOnboardingStore((s) => s.petType);
  const petBreed = useOnboardingStore((s) => s.petBreed);
  const petBirthday = useOnboardingStore((s) => s.petBirthday);

  const [category, setCategory] = useState<string>('all');

  const storeById = useMemo(() => {
    const map: Record<string, (typeof MOCK_STORES)[number]> = {};
    MOCK_STORES.forEach((s) => { map[s.id] = s; });
    return map;
  }, []);

  const recommended = useMemo(
    () => getRecommendedProducts({ petType, petBreed, petBirthday }),
    [petType, petBreed, petBirthday]
  );

  const filteredStores = useMemo(
    () => (category === 'all' ? MOCK_STORES : MOCK_STORES.filter((s) => s.category === category)),
    [category]
  );

  const goToStore = (id: string) => router.push(`/(store)/${id}` as any);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe} edges={['top']}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <FlatList
          data={filteredStores}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <>
              <View style={styles.header}>
                <Text style={styles.title}>Tiendas afiliadas</Text>
                <Text style={styles.subtitle}>Catálogo curado para ti y tu mascota</Text>
              </View>

              <Text style={styles.sectionTitle}>
                Recomendado para {petName || 'tu mascota'}
              </Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={recommended}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.rail}
                renderItem={({ item }) => (
                  <ProductCard
                    product={item}
                    storeName={storeById[item.storeId]?.name ?? ''}
                    onPress={() => goToStore(item.storeId)}
                  />
                )}
              />

              <Text style={styles.sectionTitle}>Cupones exclusivos</Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={MOCK_COUPONS}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.rail}
                renderItem={({ item }) => (
                  <CouponCard coupon={item} storeName={storeById[item.storeId]?.name ?? ''} />
                )}
              />

              <Text style={styles.sectionTitle}>Tiendas</Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={STORE_CATEGORIES}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.chipRow}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[styles.chip, category === item.id && styles.chipActive]}
                    onPress={() => setCategory(item.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.chipText, category === item.id && styles.chipTextActive]}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </>
          }
          renderItem={({ item }) => (
            <View style={styles.storeRow}>
              <StoreCard store={item} onPress={() => goToStore(item.id)} />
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
  header: { paddingHorizontal: 24, paddingTop: 4, paddingBottom: 12 },
  title: { fontSize: 26, fontWeight: '800', color: '#1B3A6B' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a1a', paddingHorizontal: 20, marginTop: 18, marginBottom: 10 },
  rail: { paddingHorizontal: 20, gap: 10 },
  chipRow: { paddingHorizontal: 20, gap: 8 },
  chip: {
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipActive: { backgroundColor: '#1B3A6B', borderColor: '#1B3A6B' },
  chipText: { fontSize: 13, color: '#555', fontWeight: '500' },
  chipTextActive: { color: '#fff' },
  storeRow: { paddingHorizontal: 20, marginTop: 10 },
});
