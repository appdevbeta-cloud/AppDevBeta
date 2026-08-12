import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AffiliateProduct } from '@/types/store';

interface Props {
  product: AffiliateProduct;
  storeName: string;
  onPress?: () => void;
}

export function ProductCard({ product, storeName, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.iconWrap}>
        <MaterialCommunityIcons name={product.iconName as never} size={28} color="#3D8FC4" />
      </View>
      <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
      <Text style={styles.store} numberOfLines={1}>{storeName}</Text>
      <Text style={styles.price}>${product.price}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 128,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    gap: 4,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#EDF4FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  name: { fontSize: 12.5, fontWeight: '700', color: '#1a1a1a', lineHeight: 16, minHeight: 32 },
  store: { fontSize: 11, color: '#999' },
  price: { fontSize: 13, fontWeight: '700', color: '#1B3A6B', marginTop: 2 },
});
