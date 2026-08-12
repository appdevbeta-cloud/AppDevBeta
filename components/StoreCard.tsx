import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { AffiliateStore } from '@/types/store';

interface Props {
  store: AffiliateStore;
  onPress: () => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  alimento: 'Alimento',
  accesorios: 'Accesorios',
  veterinaria: 'Veterinaria',
  higiene: 'Higiene',
};

export function StoreCard({ store, onPress }: Props) {
  const Icon = store.iconSet === 'material' ? MaterialCommunityIcons : Ionicons;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.iconWrap, { backgroundColor: `${store.color}22` }]}>
        <Icon name={store.iconName as never} size={26} color={store.color} />
      </View>

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>{store.name}</Text>
        <Text style={styles.category}>{CATEGORY_LABELS[store.category]}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={13} color="#F7931E" />
          <Text style={styles.ratingText}>{store.rating.toFixed(1)}</Text>
          <Text style={styles.reviewText}>({store.reviewCount})</Text>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color="#ccc" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { flex: 1, gap: 2 },
  name: { fontSize: 15, fontWeight: '700', color: '#1a1a1a' },
  category: { fontSize: 12, color: '#888' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 },
  ratingText: { fontSize: 12, fontWeight: '700', color: '#333' },
  reviewText: { fontSize: 11, color: '#aaa' },
});
