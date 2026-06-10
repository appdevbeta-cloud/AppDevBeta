import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useOnboardingStore } from '@/store/onboardingStore';

const TOTAL_STEPS = 5;
const STEP = 5;
const PHOTO_SLOTS = 6;

function ProgressBar() {
  return (
    <View style={pb.wrap}>
      {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
        <View key={i} style={[pb.segment, i < STEP ? pb.active : pb.inactive]} />
      ))}
    </View>
  );
}

const pb = StyleSheet.create({
  wrap: { flexDirection: 'row', gap: 4, paddingHorizontal: 28, marginBottom: 24 },
  segment: { flex: 1, height: 3, borderRadius: 2 },
  active: { backgroundColor: '#F7931E' },
  inactive: { backgroundColor: '#e0e0e0' },
});

export default function PetPhotosScreen() {
  const petName = useOnboardingStore((s) => s.petName);
  const [photos, setPhotos] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const handleAddPhoto = (index: number) => {
    // TODO: integrar expo-image-picker cuando esté instalado
    const mockUri = `photo_${index}_${Date.now()}`;
    const next = [...photos];
    if (next.length <= index) {
      next.push(mockUri);
    } else {
      next[index] = mockUri;
    }
    setPhotos(next);
  };

  const handleFinish = () => {
    if (photos.length === 0) return;
    setSaving(true);
    // TODO: guardar en Supabase
    setTimeout(() => {
      setSaving(false);
      router.replace('/(tabs)/match' as any);
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <ProgressBar />

        <View style={styles.content}>
          <Text style={styles.title}>
            Agrega fotos{'\n'}de {petName || 'tu mascota'}
          </Text>
          <Text style={styles.subtitle}>Mínimo 1 foto. Elige las mejores.</Text>

          <View style={styles.grid}>
            {Array.from({ length: PHOTO_SLOTS }).map((_, i) => {
              const hasPhoto = !!photos[i];
              return (
                <TouchableOpacity
                  key={i}
                  style={[styles.slot, hasPhoto && styles.slotFilled, i === 0 && styles.slotMain]}
                  onPress={() => handleAddPhoto(i)}
                  activeOpacity={0.7}
                >
                  {hasPhoto ? (
                    <Text style={styles.slotCheck}>✓</Text>
                  ) : (
                    <Text style={styles.slotPlus}>+</Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.hint}>
            📷 La integración con la galería se activa al instalar expo-image-picker.
          </Text>
        </View>

        <View style={styles.bottomArea}>
          <TouchableOpacity
            style={[styles.btnNext, photos.length > 0 && styles.btnNextActive]}
            onPress={handleFinish}
            disabled={photos.length === 0 || saving}
            activeOpacity={0.85}
          >
            {saving
              ? <ActivityIndicator color="#fff" />
              : <Text style={[styles.btnNextText, photos.length > 0 && styles.btnNextTextActive]}>
                  Finalizar
                </Text>
            }
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  safe: { flex: 1 },
  backBtn: { marginTop: 8, marginLeft: 20, width: 44, height: 44, justifyContent: 'center' },
  backArrow: { fontSize: 22, color: '#333' },
  content: { flex: 1, paddingHorizontal: 28, paddingTop: 8 },
  title: { fontSize: 28, fontWeight: '700', color: '#1a1a1a', lineHeight: 36, marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#888', marginBottom: 24 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  slot: {
    width: '30%',
    aspectRatio: 1,
    borderWidth: 1.5,
    borderColor: '#ddd',
    borderRadius: 12,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fafafa',
  },
  slotMain: {
    width: '63%',
    aspectRatio: 1,
  },
  slotFilled: {
    borderColor: '#1B3A6B',
    borderStyle: 'solid',
    backgroundColor: '#f0f4ff',
  },
  slotPlus: { fontSize: 28, color: '#bbb', fontWeight: '300' },
  slotCheck: { fontSize: 28, color: '#1B3A6B', fontWeight: '700' },
  hint: { fontSize: 12, color: '#bbb', marginTop: 16, lineHeight: 18 },
  bottomArea: { paddingHorizontal: 28, paddingBottom: 28 },
  btnNext: { backgroundColor: '#e0e0e0', borderRadius: 50, paddingVertical: 16, alignItems: 'center' },
  btnNextActive: { backgroundColor: '#1B3A6B' },
  btnNextText: { fontSize: 16, fontWeight: '600', color: '#aaa' },
  btnNextTextActive: { color: '#fff' },
});
