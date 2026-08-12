import { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MOCK_ADOPTABLE_PETS } from '@/data/foundations';
import { useAdoptionStore } from '@/store/adoptionStore';
import { HomeType } from '@/types/adoption';

const HOME_TYPES: { id: HomeType; label: string }[] = [
  { id: 'casa_con_patio', label: 'Casa con patio' },
  { id: 'apartamento', label: 'Apartamento' },
  { id: 'casa_sin_patio', label: 'Casa sin patio' },
  { id: 'finca', label: 'Finca' },
];

export default function AdoptionApplyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const pet = MOCK_ADOPTABLE_PETS.find((p) => p.id === id);

  const petStatus = useAdoptionStore((s) => (pet ? s.petStatusOverrides[pet.id] ?? pet.status : undefined));
  const submitApplication = useAdoptionStore((s) => s.submitApplication);
  const approveApplication = useAdoptionStore((s) => s.approveApplication);
  const startTracking = useAdoptionStore((s) => s.startTracking);

  const [name, setName] = useState('');
  const [motivo, setMotivo] = useState('');
  const [homeType, setHomeType] = useState<HomeType | null>(null);
  const [verifying, setVerifying] = useState(false);

  // Si se llega por deep-link directo a una mascota que ya no está
  // disponible (solicitud duplicada), se regresa de inmediato.
  useEffect(() => {
    if (!pet || (petStatus && petStatus !== 'disponible')) {
      router.back();
    }
  }, [pet, petStatus]);

  if (!pet) return null;

  const isValid = name.trim().length >= 2 && motivo.trim().length >= 10 && !!homeType;

  const handleSubmit = () => {
    if (!isValid || !homeType) return;
    setVerifying(true);
    setTimeout(() => {
      const application = submitApplication({
        petId: pet.id,
        applicantName: name.trim(),
        motivo: motivo.trim(),
        homeType,
      });
      approveApplication(application.id);
      const tracking = startTracking(application.id);
      setVerifying(false);
      if (tracking) {
        router.replace(`/(adoption)/tracking/${tracking.id}` as any);
      } else {
        router.back();
      }
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>

            <Text style={styles.title}>Solicitud de adopción</Text>
            <Text style={styles.subtitle}>Cuéntale a la fundación por qué quieres adoptar a {pet.name}.</Text>

            <View style={styles.fieldWrap}>
              <Text style={styles.label}>Tu nombre</Text>
              <TextInput
                style={styles.input}
                placeholder="Nombre completo"
                placeholderTextColor="#bbb"
                value={name}
                onChangeText={setName}
              />
            </View>

            <View style={styles.fieldWrap}>
              <Text style={styles.label}>¿Por qué quieres adoptar a {pet.name}?</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Cuéntanos sobre tu experiencia y tu hogar..."
                placeholderTextColor="#bbb"
                value={motivo}
                onChangeText={setMotivo}
                multiline
                numberOfLines={4}
              />
            </View>

            <View style={styles.fieldWrap}>
              <Text style={styles.label}>Tipo de vivienda</Text>
              <View style={styles.chipsWrap}>
                {HOME_TYPES.map((h) => (
                  <TouchableOpacity
                    key={h.id}
                    style={[styles.chip, homeType === h.id && styles.chipActive]}
                    onPress={() => setHomeType(h.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.chipText, homeType === h.id && styles.chipTextActive]}>{h.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <TouchableOpacity
              style={[styles.btnSubmit, isValid && styles.btnSubmitActive]}
              onPress={handleSubmit}
              disabled={!isValid || verifying}
              activeOpacity={0.85}
            >
              {verifying
                ? <ActivityIndicator color="#fff" />
                : <Text style={[styles.btnSubmitText, isValid && styles.btnSubmitTextActive]}>Enviar solicitud</Text>
              }
            </TouchableOpacity>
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
  scroll: { paddingHorizontal: 28, paddingBottom: 40 },
  backBtn: { marginTop: 8, marginBottom: 8, width: 44, height: 44, justifyContent: 'center' },
  backArrow: { fontSize: 22, color: '#333' },
  title: { fontSize: 26, fontWeight: '800', color: '#1a1a1a', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 24, lineHeight: 20 },
  fieldWrap: { marginBottom: 20 },
  label: { fontSize: 13, fontWeight: '700', color: '#333', marginBottom: 8 },
  input: {
    backgroundColor: '#f5f5f5', borderWidth: 1.5, borderColor: '#e0e0e0',
    borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, color: '#1a1a1a',
  },
  textArea: { minHeight: 90, textAlignVertical: 'top' },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1.5, borderColor: '#e0e0e0', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 9 },
  chipActive: { backgroundColor: '#1B3A6B', borderColor: '#1B3A6B' },
  chipText: { fontSize: 13, color: '#555', fontWeight: '500' },
  chipTextActive: { color: '#fff' },
  btnSubmit: { backgroundColor: '#e0e0e0', borderRadius: 50, paddingVertical: 16, alignItems: 'center', marginTop: 12 },
  btnSubmitActive: { backgroundColor: '#1B3A6B' },
  btnSubmitText: { fontSize: 16, fontWeight: '700', color: '#aaa' },
  btnSubmitTextActive: { color: '#fff' },
});
