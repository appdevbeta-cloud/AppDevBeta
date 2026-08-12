import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AdoptablePet, AdoptionPetStatus } from '@/types/adoption';

interface Props {
  pet: AdoptablePet;
  foundationName: string;
  status: AdoptionPetStatus;
  onPress: () => void;
}

const STATUS_LABEL: Record<AdoptionPetStatus, string> = {
  disponible: 'Disponible',
  en_proceso: 'En revisión',
  en_seguimiento: 'En seguimiento',
  adoptado: 'Adoptada',
};

const STATUS_COLOR: Record<AdoptionPetStatus, string> = {
  disponible: '#1D9E75',
  en_proceso: '#F7931E',
  en_seguimiento: '#3D8FC4',
  adoptado: '#1B3A6B',
};

export function AdoptablePetCard({ pet, foundationName, status, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Image source={pet.photo} style={styles.photo} resizeMode="cover" />

      <View style={[styles.statusPill, { backgroundColor: STATUS_COLOR[status] }]}>
        <Text style={styles.statusText}>{STATUS_LABEL[status]}</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>{pet.name}, {pet.age}</Text>
        <Text style={styles.breed} numberOfLines={1}>{pet.breed}</Text>

        <View style={styles.foundationRow}>
          <Ionicons name="checkmark-circle" size={12} color="#3D8FC4" />
          <Text style={styles.foundationText} numberOfLines={1}>{foundationName}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#eee',
  },
  photo: {
    width: '100%',
    height: 130,
  },
  statusPill: {
    position: 'absolute',
    top: 8,
    left: 8,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  statusText: { fontSize: 10, fontWeight: '700', color: '#fff' },
  body: { padding: 10, gap: 2 },
  name: { fontSize: 14, fontWeight: '700', color: '#1a1a1a' },
  breed: { fontSize: 12, color: '#888' },
  foundationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  foundationText: { fontSize: 11, color: '#3D8FC4', fontWeight: '600', flexShrink: 1 },
});
