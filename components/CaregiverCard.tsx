import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Caregiver } from '@/types/boarding';

interface Props {
  caregiver: Caregiver;
  onPress: () => void;
}

const TYPE_LABELS: Record<Caregiver['type'], string> = {
  veterinaria: 'Veterinaria',
  guarderia: 'Guardería',
  cuidador_certificado: 'Cuidador certificado',
};

export function CaregiverCard({ caregiver, onPress }: Props) {
  const Icon = caregiver.iconSet === 'material' ? MaterialCommunityIcons : Ionicons;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.iconWrap, { backgroundColor: `${caregiver.color}22` }]}>
        <Icon name={caregiver.iconName as never} size={26} color={caregiver.color} />
      </View>

      <View style={styles.body}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>{caregiver.name}</Text>
          {caregiver.verified && <Ionicons name="checkmark-circle" size={14} color="#3D8FC4" />}
        </View>
        <Text style={styles.type}>{TYPE_LABELS[caregiver.type]} · {caregiver.city}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={13} color="#F7931E" />
          <Text style={styles.ratingText}>{caregiver.rating.toFixed(1)}</Text>
          <Text style={styles.reviewText}>({caregiver.reviewCount})</Text>
        </View>
      </View>

      <View style={styles.right}>
        <Text style={styles.price}>${caregiver.pricePerNight}</Text>
        <Text style={styles.priceUnit}>/ noche</Text>
        <Ionicons name="chevron-forward" size={18} color="#ccc" style={styles.chevron} />
      </View>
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
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { fontSize: 15, fontWeight: '700', color: '#1a1a1a', flexShrink: 1 },
  type: { fontSize: 12, color: '#888' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 },
  ratingText: { fontSize: 12, fontWeight: '700', color: '#333' },
  reviewText: { fontSize: 11, color: '#aaa' },
  right: { alignItems: 'flex-end', gap: 0 },
  price: { fontSize: 15, fontWeight: '800', color: '#1B3A6B' },
  priceUnit: { fontSize: 10, color: '#aaa' },
  chevron: { marginTop: 4 },
});
