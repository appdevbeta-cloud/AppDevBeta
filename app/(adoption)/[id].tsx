import { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_ADOPTABLE_PETS, MOCK_FOUNDATIONS } from '@/data/foundations';
import { useAdoptionStore } from '@/store/adoptionStore';

export default function AdoptablePetDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const pet = useMemo(() => MOCK_ADOPTABLE_PETS.find((p) => p.id === id), [id]);
  const foundation = useMemo(
    () => MOCK_FOUNDATIONS.find((f) => f.id === pet?.foundationId),
    [pet]
  );

  const status = useAdoptionStore((s) => (pet ? s.petStatusOverrides[pet.id] ?? pet.status : 'disponible'));
  const tracking = useAdoptionStore((s) => s.trackings.find((t) => t.petId === pet?.id));

  if (!pet) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.emptyText}>Esta mascota ya no está disponible.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const renderCta = () => {
    if (status === 'disponible') {
      return (
        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={() => router.push(`/(adoption)/apply/${pet.id}` as any)}
          activeOpacity={0.85}
        >
          <Text style={styles.btnPrimaryText}>Quiero adoptar a {pet.name}</Text>
        </TouchableOpacity>
      );
    }
    if (status === 'en_proceso') {
      return (
        <View style={styles.infoPanel}>
          <Ionicons name="time-outline" size={18} color="#F7931E" />
          <Text style={styles.infoPanelText}>Tu solicitud está en revisión.</Text>
        </View>
      );
    }
    if (status === 'en_seguimiento' && tracking) {
      return (
        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={() => router.push(`/(adoption)/tracking/${tracking.id}` as any)}
          activeOpacity={0.85}
        >
          <Text style={styles.btnPrimaryText}>Ver seguimiento</Text>
        </TouchableOpacity>
      );
    }
    if (status === 'adoptado' && tracking) {
      return (
        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={() => router.push(`/(adoption)/tracking/${tracking.id}` as any)}
          activeOpacity={0.85}
        >
          <Text style={styles.btnPrimaryText}>¡Adoptada! Ver certificado</Text>
        </TouchableOpacity>
      );
    }
    return null;
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe} edges={['top']}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <Image source={pet.photo} style={styles.photo} resizeMode="cover" />

          <View style={styles.content}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{pet.name}</Text>
              <Text style={styles.age}>· {pet.age} {pet.age === 1 ? 'año' : 'años'}</Text>
            </View>
            <Text style={styles.breed}>{pet.breed} · {pet.gender}</Text>

            {foundation && (
              <View style={styles.foundationRow}>
                <Ionicons name="checkmark-circle" size={16} color="#3D8FC4" />
                <Text style={styles.foundationText}>{foundation.name}, {foundation.city}</Text>
              </View>
            )}

            <Text style={styles.sectionTitle}>Historia</Text>
            <Text style={styles.paragraph}>{pet.historia}</Text>

            <Text style={styles.sectionTitle}>Estado de salud</Text>
            <Text style={styles.paragraph}>{pet.estadoSalud}</Text>

            <Text style={styles.sectionTitle}>Temperamento</Text>
            <View style={styles.tagsRow}>
              {pet.temperamento.map((t) => (
                <View key={t} style={styles.tag}>
                  <Text style={styles.tagText}>{t}</Text>
                </View>
              ))}
            </View>

            <View style={styles.ctaWrap}>{renderCta()}</View>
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
  backBtn: {
    position: 'absolute', top: 8, left: 16, zIndex: 10,
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 4, elevation: 3,
  },
  backArrow: { fontSize: 20, color: '#333' },
  scroll: { paddingBottom: 32 },
  photo: { width: '100%', height: 320 },
  content: { paddingHorizontal: 24, paddingTop: 16 },
  nameRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
  name: { fontSize: 26, fontWeight: '800', color: '#1a1a1a' },
  age: { fontSize: 16, color: '#888' },
  breed: { fontSize: 14, color: '#888', marginTop: 2 },
  foundationRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10 },
  foundationText: { fontSize: 13, fontWeight: '600', color: '#3D8FC4' },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#1a1a1a', marginTop: 20, marginBottom: 6 },
  paragraph: { fontSize: 14, color: '#555', lineHeight: 21 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { backgroundColor: '#EDF4FA', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
  tagText: { fontSize: 12, color: '#3D8FC4', fontWeight: '600' },
  ctaWrap: { marginTop: 28 },
  btnPrimary: { backgroundColor: '#1B3A6B', borderRadius: 50, paddingVertical: 16, alignItems: 'center' },
  btnPrimaryText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  infoPanel: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#fff8f0', borderRadius: 14, padding: 14,
    borderWidth: 1, borderColor: '#F7931E',
  },
  infoPanelText: { fontSize: 13, color: '#a05a00', fontWeight: '600' },
});
