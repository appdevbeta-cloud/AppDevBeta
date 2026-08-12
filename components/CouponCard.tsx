import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Coupon } from '@/types/store';

interface Props {
  coupon: Coupon;
  storeName: string;
  compact?: boolean;
}

export function CouponCard({ coupon, storeName, compact }: Props) {
  const handleCopy = () => {
    Alert.alert('Código copiado', `${coupon.code} se copió al portapapeles.`);
  };

  return (
    <View style={[styles.card, compact && styles.cardCompact]}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{coupon.discountLabel}</Text>
      </View>
      <Text style={styles.title} numberOfLines={1}>{coupon.title}</Text>
      <Text style={styles.store} numberOfLines={1}>{storeName}</Text>
      {!compact && <Text style={styles.description}>{coupon.description}</Text>}

      <TouchableOpacity style={styles.copyBtn} onPress={handleCopy} activeOpacity={0.8}>
        <Text style={styles.copyCode}>{coupon.code}</Text>
        <Ionicons name="copy-outline" size={14} color="#F7931E" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 180,
    backgroundColor: '#fff8f0',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F7931E',
    borderStyle: 'dashed',
    gap: 4,
  },
  cardCompact: { width: '100%' },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F7931E',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginBottom: 4,
  },
  badgeText: { fontSize: 12, fontWeight: '800', color: '#fff' },
  title: { fontSize: 13, fontWeight: '700', color: '#1a1a1a' },
  store: { fontSize: 11, color: '#999' },
  description: { fontSize: 11, color: '#888', lineHeight: 15, marginTop: 2 },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F7931E',
    paddingVertical: 6,
    marginTop: 6,
  },
  copyCode: { fontSize: 12, fontWeight: '700', color: '#F7931E', letterSpacing: 0.5 },
});
