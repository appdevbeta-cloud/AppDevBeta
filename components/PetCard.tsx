import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { PetProfile } from '@/types/pet';

interface Props {
  pet: PetProfile;
}

export function PetCard({ pet }: Props) {
  return (
    <View style={styles.card}>
      <View>
        <Image source={pet.photo} style={styles.photo} resizeMode="cover" />
        {pet.available && (
          <View style={styles.statusPill}>
            <Text style={styles.statusPillText}>Disponible</Text>
          </View>
        )}
      </View>

      <View style={styles.body}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>{pet.name}, {pet.age}</Text>
          {pet.verified && <Ionicons name="checkmark-circle" size={14} color="#3D8FC4" />}
        </View>
        <Text style={styles.breed} numberOfLines={1}>{pet.breed}</Text>

        <View style={styles.metaRow}>
          <Ionicons name="location-outline" size={12} color="#888" />
          <Text style={styles.metaText}>{pet.distanceKm} km</Text>
        </View>

        <View style={styles.badgeRow}>
          {pet.sterilized && (
            <MaterialCommunityIcons name="shield-check-outline" size={14} color="#1D9E75" />
          )}
          {pet.hasPedigree && (
            <MaterialCommunityIcons name="certificate-outline" size={14} color="#F7931E" />
          )}
        </View>
      </View>
    </View>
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
    backgroundColor: '#1D9E75',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  statusPillText: { fontSize: 10, fontWeight: '700', color: '#fff' },
  body: {
    padding: 10,
    gap: 2,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
    flexShrink: 1,
  },
  breed: {
    fontSize: 12,
    color: '#888',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 4,
  },
  metaText: {
    fontSize: 11,
    color: '#888',
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 6,
  },
});
