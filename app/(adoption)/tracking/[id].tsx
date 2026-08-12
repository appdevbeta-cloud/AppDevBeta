import { useMemo, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView, Share, Image, Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_ADOPTABLE_PETS, MOCK_FOUNDATIONS } from '@/data/foundations';
import { useAdoptionStore } from '@/store/adoptionStore';
import { CHECKIN_TOTAL, canCheckInNow, getNextCheckInDueAt } from '@/lib/adoptionTracking';
import { OnboardingProgressBar } from '@/components/OnboardingProgressBar';

function formatExplicitDate(ms: number): string {
  return new Date(ms).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
}

function formatRelative(ms: number): string {
  const diffDays = Math.round((ms - Date.now()) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'hoy';
  if (diffDays > 0) return `en ${diffDays} día${diffDays === 1 ? '' : 's'}`;
  return `hace ${Math.abs(diffDays)} día${Math.abs(diffDays) === 1 ? '' : 's'}`;
}

export default function AdoptionTrackingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const tracking = useAdoptionStore((s) => s.trackings.find((t) => t.id === id));
  const submitCheckIn = useAdoptionStore((s) => s.submitCheckIn);
  const [note, setNote] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const pet = useMemo(() => MOCK_ADOPTABLE_PETS.find((p) => p.id === tracking?.petId), [tracking]);
  const foundation = useMemo(
    () => MOCK_FOUNDATIONS.find((f) => f.id === tracking?.foundationId),
    [tracking]
  );

  if (!tracking || !pet) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.emptyText}>Este seguimiento ya no existe.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const completed = tracking.status === 'completado';
  const dueAt = getNextCheckInDueAt(tracking);
  const canCheckIn = canCheckInNow(tracking);

  const canSubmit = note.trim().length > 0 && !!photoUri;

  const handleTakePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permiso necesario', 'Waggle necesita acceso a tu cámara para tomar la foto del seguimiento.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.6, allowsEditing: true });
    if (!result.canceled && result.assets?.[0]) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (!canSubmit || !photoUri) return;
    submitCheckIn(tracking.id, note.trim(), { uri: photoUri });
    setNote('');
    setPhotoUri(null);
  };

  const handleShare = () => {
    Share.share({
      message: `¡${pet.name} encontró su hogar para siempre gracias a Waggle! 🐾 Completamos ${CHECKIN_TOTAL} semanas de seguimiento junto a ${foundation?.name ?? 'su fundación'}.`,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe} edges={['top']}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
            <View style={styles.header}>
              <Image source={pet.photo} style={styles.photo} />
              <Text style={styles.petName}>{pet.name}</Text>
              <Text style={styles.subtitle}>
                {completed ? 'Seguimiento completado' : `Semana ${tracking.checkIns.length + 1} de ${CHECKIN_TOTAL}`}
              </Text>
            </View>

            <OnboardingProgressBar step={tracking.checkIns.length} total={CHECKIN_TOTAL} />

            {completed ? (
              <View style={styles.celebration}>
                <Text style={styles.celebrationEmoji}>🎉</Text>
                <Text style={styles.celebrationTitle}>¡{pet.name} fue adoptada!</Text>
                <Text style={styles.celebrationBody}>
                  Completaste las {CHECKIN_TOTAL} semanas de seguimiento junto a {foundation?.name}.
                  La adopción quedó confirmada.
                </Text>
                <TouchableOpacity style={styles.btnShare} onPress={handleShare} activeOpacity={0.85}>
                  <Ionicons name="share-social-outline" size={18} color="#fff" />
                  <Text style={styles.btnShareText}>Compartir certificado</Text>
                </TouchableOpacity>
              </View>
            ) : canCheckIn ? (
              <View style={styles.checkinForm}>
                <Text style={styles.sectionTitle}>Foto de esta semana</Text>
                <Text style={styles.photoHint}>Obligatoria — debe tomarse en este momento, no se puede subir desde galería.</Text>

                {photoUri ? (
                  <TouchableOpacity style={styles.photoPreviewWrap} onPress={handleTakePhoto} activeOpacity={0.85}>
                    <Image source={{ uri: photoUri }} style={styles.photoPreview} />
                    <View style={styles.retakeBadge}>
                      <Ionicons name="camera-reverse-outline" size={14} color="#fff" />
                      <Text style={styles.retakeBadgeText}>Volver a tomar</Text>
                    </View>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity style={styles.cameraBtn} onPress={handleTakePhoto} activeOpacity={0.8}>
                    <Ionicons name="camera-outline" size={26} color="#3D8FC4" />
                    <Text style={styles.cameraBtnText}>Tomar foto</Text>
                  </TouchableOpacity>
                )}

                <Text style={[styles.sectionTitle, styles.noteTitle]}>Cuéntanos cómo va la adaptación</Text>
                <TextInput
                  style={styles.input}
                  placeholder={`¿Cómo se ha portado ${pet.name} esta semana?`}
                  placeholderTextColor="#bbb"
                  value={note}
                  onChangeText={setNote}
                  multiline
                  numberOfLines={4}
                />
                <TouchableOpacity
                  style={[styles.btnSubmit, canSubmit && styles.btnSubmitActive]}
                  onPress={handleSubmit}
                  disabled={!canSubmit}
                  activeOpacity={0.85}
                >
                  <Text style={[styles.btnSubmitText, canSubmit && styles.btnSubmitTextActive]}>
                    Enviar seguimiento semanal
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.lockedPanel}>
                <Ionicons name="lock-closed-outline" size={20} color="#888" />
                <Text style={styles.lockedTitle}>Próximo seguimiento disponible</Text>
                <Text style={styles.lockedDate}>{formatExplicitDate(dueAt)}</Text>
                <Text style={styles.lockedRelative}>({formatRelative(dueAt)})</Text>
              </View>
            )}

            {tracking.checkIns.length > 0 && (
              <View style={styles.history}>
                <Text style={styles.sectionTitle}>Historial</Text>
                {[...tracking.checkIns].reverse().map((c) => (
                  <View key={c.id} style={styles.historyItem}>
                    <Image source={c.photo} style={styles.historyPhoto} />
                    <View style={styles.historyBody}>
                      <Text style={styles.historyWeek}>Semana {c.index}</Text>
                      <Text style={styles.historyDate}>{formatExplicitDate(c.submittedAt)}</Text>
                      <Text style={styles.historyNote}>{c.note}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  safe: { flex: 1 },
  flex: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 14, color: '#888' },
  backBtn: { marginTop: 8, marginLeft: 20, width: 44, height: 44, justifyContent: 'center' },
  backArrow: { fontSize: 22, color: '#333' },
  scroll: { paddingBottom: 40 },
  header: { alignItems: 'center', paddingHorizontal: 28, marginBottom: 20 },
  photo: { width: 88, height: 88, borderRadius: 44, marginBottom: 10 },
  petName: { fontSize: 22, fontWeight: '800', color: '#1a1a1a' },
  subtitle: { fontSize: 13, color: '#888', marginTop: 4 },

  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#1a1a1a', marginBottom: 10 },

  checkinForm: { paddingHorizontal: 28, marginTop: 8 },
  photoHint: { fontSize: 12, color: '#888', marginBottom: 12, lineHeight: 17 },
  noteTitle: { marginTop: 20 },
  cameraBtn: {
    height: 160, borderRadius: 16, borderWidth: 1.5, borderColor: '#3D8FC4', borderStyle: 'dashed',
    backgroundColor: '#EDF4FA', alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  cameraBtnText: { fontSize: 14, fontWeight: '700', color: '#3D8FC4' },
  photoPreviewWrap: { borderRadius: 16, overflow: 'hidden', position: 'relative' },
  photoPreview: { width: '100%', height: 220 },
  retakeBadge: {
    position: 'absolute', bottom: 10, alignSelf: 'center',
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6,
  },
  retakeBadgeText: { fontSize: 12, fontWeight: '600', color: '#fff' },
  input: {
    backgroundColor: '#f5f5f5', borderWidth: 1.5, borderColor: '#e0e0e0',
    borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14,
    color: '#1a1a1a', minHeight: 90, textAlignVertical: 'top', marginBottom: 14,
  },
  btnSubmit: { backgroundColor: '#e0e0e0', borderRadius: 50, paddingVertical: 16, alignItems: 'center' },
  btnSubmitActive: { backgroundColor: '#1B3A6B' },
  btnSubmitText: { fontSize: 15, fontWeight: '700', color: '#aaa' },
  btnSubmitTextActive: { color: '#fff' },

  lockedPanel: {
    marginHorizontal: 28, alignItems: 'center', gap: 4,
    backgroundColor: '#f9f9f9', borderRadius: 16, paddingVertical: 24, paddingHorizontal: 16,
  },
  lockedTitle: { fontSize: 13, color: '#888', fontWeight: '600', marginTop: 4 },
  lockedDate: { fontSize: 17, fontWeight: '700', color: '#333' },
  lockedRelative: { fontSize: 12, color: '#aaa' },

  celebration: {
    marginHorizontal: 28, alignItems: 'center', gap: 6,
    backgroundColor: '#E1F5EE', borderRadius: 20, paddingVertical: 28, paddingHorizontal: 20,
  },
  celebrationEmoji: { fontSize: 40 },
  celebrationTitle: { fontSize: 19, fontWeight: '800', color: '#1B3A6B', textAlign: 'center' },
  celebrationBody: { fontSize: 13, color: '#555', textAlign: 'center', lineHeight: 19, marginBottom: 6 },
  btnShare: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#1B3A6B', borderRadius: 50, paddingVertical: 14, paddingHorizontal: 24, marginTop: 6,
  },
  btnShareText: { color: '#fff', fontSize: 14, fontWeight: '700' },

  history: { paddingHorizontal: 28, marginTop: 28 },
  historyItem: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  historyPhoto: { width: 52, height: 52, borderRadius: 12 },
  historyBody: { flex: 1 },
  historyWeek: { fontSize: 13, fontWeight: '700', color: '#1a1a1a' },
  historyDate: { fontSize: 11, color: '#aaa', marginTop: 1, marginBottom: 4 },
  historyNote: { fontSize: 13, color: '#555', lineHeight: 19 },
});
