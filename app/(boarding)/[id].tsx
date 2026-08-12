import { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { MOCK_CAREGIVERS } from '@/data/caregivers';

const TYPE_LABELS: Record<string, string> = {
  veterinaria: 'Veterinaria',
  guarderia: 'Guardería',
  cuidador_certificado: 'Cuidador certificado',
};

export default function CaregiverDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const caregiver = useMemo(() => MOCK_CAREGIVERS.find((c) => c.id === id), [id]);

  if (!caregiver) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.emptyText}>Este cuidador ya no está disponible.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const Icon = caregiver.iconSet === 'material' ? MaterialCommunityIcons : Ionicons;

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe} edges={['top']}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <View style={styles.header}>
            <View style={[styles.iconWrap, { backgroundColor: `${caregiver.color}22` }]}>
              <Icon name={caregiver.iconName as never} size={32} color={caregiver.color} />
            </View>
            <Text style={styles.name}>{caregiver.name}</Text>
            <Text style={styles.type}>{TYPE_LABELS[caregiver.type]} · {caregiver.city}</Text>

            {caregiver.verified && (
              <View style={styles.verifiedRow}>
                <Ionicons name="checkmark-circle" size={16} color="#3D8FC4" />
                <Text style={styles.verifiedText}>Verificado por Waggle</Text>
              </View>
            )}

            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color="#F7931E" />
              <Text style={styles.ratingText}>{caregiver.rating.toFixed(1)}</Text>
              <Text style={styles.reviewText}>({caregiver.reviewCount} reseñas)</Text>
            </View>

            <View style={styles.availabilityBadge}>
              <Ionicons name="calendar-outline" size={13} color="#1D9E75" />
              <Text style={styles.availabilityText}>{caregiver.availabilityLabel}</Text>
            </View>

            <Text style={styles.description}>{caregiver.description}</Text>
          </View>

          <Text style={styles.sectionTitle}>Reseñas</Text>
          <View style={styles.reviewList}>
            {caregiver.reviews.map((r) => (
              <View key={r.id} style={styles.reviewItem}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewAuthor}>{r.authorName}</Text>
                  <View style={styles.reviewStars}>
                    <Ionicons name="star" size={12} color="#F7931E" />
                    <Text style={styles.reviewRating}>{r.rating.toFixed(1)}</Text>
                  </View>
                </View>
                <Text style={styles.reviewComment}>{r.comment}</Text>
              </View>
            ))}
          </View>

          <View style={styles.ctaWrap}>
            <View style={styles.priceRow}>
              <Text style={styles.price}>${caregiver.pricePerNight}</Text>
              <Text style={styles.priceUnit}>/ noche</Text>
            </View>
            <TouchableOpacity
              style={styles.btnPrimary}
              onPress={() => router.push(`/(boarding)/book/${caregiver.id}` as any)}
              activeOpacity={0.85}
            >
              <Text style={styles.btnPrimaryText}>Reservar estadía</Text>
            </TouchableOpacity>
          </View>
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
  scroll: { paddingBottom: 40 },
  header: { alignItems: 'center', paddingHorizontal: 28, gap: 4 },
  iconWrap: { width: 72, height: 72, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  name: { fontSize: 22, fontWeight: '800', color: '#1a1a1a', textAlign: 'center' },
  type: { fontSize: 13, color: '#888' },
  verifiedRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 8 },
  verifiedText: { fontSize: 12, fontWeight: '600', color: '#3D8FC4' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 },
  ratingText: { fontSize: 13, fontWeight: '700', color: '#333' },
  reviewText: { fontSize: 12, color: '#aaa' },
  availabilityBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: '#E1F5EE', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5, marginTop: 10,
  },
  availabilityText: { fontSize: 12, fontWeight: '600', color: '#1D9E75' },
  description: { fontSize: 13, color: '#666', textAlign: 'center', lineHeight: 19, marginTop: 14 },

  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#1a1a1a', paddingHorizontal: 28, marginTop: 24, marginBottom: 10 },
  reviewList: { paddingHorizontal: 28, gap: 12 },
  reviewItem: { backgroundColor: '#f9f9f9', borderRadius: 14, padding: 12 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  reviewAuthor: { fontSize: 13, fontWeight: '700', color: '#1a1a1a' },
  reviewStars: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  reviewRating: { fontSize: 12, fontWeight: '700', color: '#333' },
  reviewComment: { fontSize: 13, color: '#666', marginTop: 4, lineHeight: 18 },

  ctaWrap: {
    marginHorizontal: 28, marginTop: 28, backgroundColor: '#fff',
    borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 16,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16,
  },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  price: { fontSize: 22, fontWeight: '800', color: '#1B3A6B' },
  priceUnit: { fontSize: 12, color: '#888' },
  btnPrimary: { flex: 1, backgroundColor: '#1B3A6B', borderRadius: 50, paddingVertical: 15, alignItems: 'center' },
  btnPrimaryText: { color: '#fff', fontSize: 14, fontWeight: '700' },
});
