import { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { MOCK_STORES, MOCK_PRODUCTS, MOCK_COUPONS } from '@/data/stores';
import { ProductCard } from '@/components/ProductCard';
import { CouponCard } from '@/components/CouponCard';

const CATEGORY_LABELS: Record<string, string> = {
  alimento: 'Alimento',
  accesorios: 'Accesorios',
  veterinaria: 'Veterinaria',
  higiene: 'Higiene',
};

export default function StoreDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const store = useMemo(() => MOCK_STORES.find((s) => s.id === id), [id]);
  const products = useMemo(() => MOCK_PRODUCTS.filter((p) => p.storeId === id), [id]);
  const coupons = useMemo(() => MOCK_COUPONS.filter((c) => c.storeId === id), [id]);

  if (!store) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.emptyText}>Esta tienda ya no existe.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const Icon = store.iconSet === 'material' ? MaterialCommunityIcons : Ionicons;

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe} edges={['top']}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <View style={styles.header}>
            <View style={[styles.iconWrap, { backgroundColor: `${store.color}22` }]}>
              <Icon name={store.iconName as never} size={32} color={store.color} />
            </View>
            <Text style={styles.name}>{store.name}</Text>
            <Text style={styles.category}>{CATEGORY_LABELS[store.category]}</Text>

            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color="#F7931E" />
              <Text style={styles.ratingText}>{store.rating.toFixed(1)}</Text>
              <Text style={styles.reviewText}>({store.reviewCount} reseñas)</Text>
            </View>

            {store.tagline && (
              <View style={styles.taglineBadge}>
                <Text style={styles.taglineText}>{store.tagline}</Text>
              </View>
            )}

            <Text style={styles.description}>{store.description}</Text>
          </View>

          {products.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Productos</Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={products}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.rail}
                renderItem={({ item }) => <ProductCard product={item} storeName={store.name} />}
              />
            </>
          )}

          {coupons.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Cupones de {store.name}</Text>
              <View style={styles.couponList}>
                {coupons.map((c) => (
                  <CouponCard key={c.id} coupon={c} storeName={store.name} compact />
                ))}
              </View>
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  safe: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 14, color: '#888' },
  backBtn: { marginTop: 8, marginLeft: 20, width: 44, height: 44, justifyContent: 'center' },
  backArrow: { fontSize: 22, color: '#333' },
  scroll: { paddingBottom: 32 },
  header: { alignItems: 'center', paddingHorizontal: 28, paddingTop: 4, gap: 4 },
  iconWrap: {
    width: 72, height: 72, borderRadius: 20,
    alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  name: { fontSize: 22, fontWeight: '800', color: '#1a1a1a', textAlign: 'center' },
  category: { fontSize: 13, color: '#888' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  ratingText: { fontSize: 13, fontWeight: '700', color: '#333' },
  reviewText: { fontSize: 12, color: '#aaa' },
  taglineBadge: {
    backgroundColor: '#EDF4FA', borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 4, marginTop: 8,
  },
  taglineText: { fontSize: 12, fontWeight: '600', color: '#3D8FC4' },
  description: { fontSize: 13, color: '#666', textAlign: 'center', lineHeight: 19, marginTop: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a1a', paddingHorizontal: 20, marginTop: 24, marginBottom: 10 },
  rail: { paddingHorizontal: 20, gap: 10 },
  couponList: { paddingHorizontal: 20, gap: 10 },
});
