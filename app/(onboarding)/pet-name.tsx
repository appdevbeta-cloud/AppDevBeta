import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Modal,
} from 'react-native';
import { useState, useRef } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useOnboardingStore } from '@/store/onboardingStore';

const TOTAL_STEPS = 5;
const STEP = 1;

function ProgressBar() {
  return (
    <View style={pb.wrap}>
      {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
        <View
          key={i}
          style={[pb.segment, i < STEP ? pb.active : pb.inactive]}
        />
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

export default function PetNameScreen() {
  const setPetName = useOnboardingStore((s) => s.setPetName);
  const [name, setName] = useState('');
  const [showModal, setShowModal] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const handleCheck = () => {
    if (name.trim().length < 2) return;
    setShowModal(true);
  };

  const handleConfirm = () => {
    setPetName(name.trim());
    setShowModal(false);
    router.push('/(onboarding)/pet-birthday' as any);
  };

  const handleEdit = () => {
    setShowModal(false);
    setTimeout(() => inputRef.current?.focus(), 100);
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
          <Text style={styles.title}>¿Cómo se llama{'\n'}tu mascota?</Text>

          <TextInput
            ref={inputRef}
            style={styles.input}
            placeholder="Ingresa su nombre"
            placeholderTextColor="#bbb"
            value={name}
            onChangeText={setName}
            autoFocus
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="done"
            onSubmitEditing={handleCheck}
          />
          <View style={styles.underline} />

          <Text style={styles.hint}>Así es como aparecerá en su perfil.</Text>
        </View>

        <TouchableOpacity
          style={[styles.fab, name.trim().length >= 2 && styles.fabActive]}
          onPress={handleCheck}
          disabled={name.trim().length < 2}
        >
          <Text style={styles.fabIcon}>✓</Text>
        </TouchableOpacity>

        <Modal visible={showModal} transparent animationType="fade">
          <View style={styles.overlay}>
            <View style={styles.modal}>
              <Text style={styles.modalTitle}>¡Hola, {name.trim()}!</Text>
              <Text style={styles.modalBody}>
                Hay mucho por descubrir, pero primero, vamos a crear el perfil de tu mascota.
              </Text>
              <TouchableOpacity style={styles.modalBtnPrimary} onPress={handleConfirm}>
                <Text style={styles.modalBtnPrimaryText}>Vamos</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalBtnSecondary} onPress={handleEdit}>
                <Text style={styles.modalBtnSecondaryText}>Editar nombre</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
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
  title: { fontSize: 28, fontWeight: '700', color: '#1a1a1a', lineHeight: 36, marginBottom: 32 },
  input: { fontSize: 20, color: '#1a1a1a', paddingVertical: 8 },
  underline: { height: 1.5, backgroundColor: '#ddd', marginBottom: 12 },
  hint: { fontSize: 14, color: '#888', lineHeight: 20 },
  fab: {
    position: 'absolute',
    right: 28,
    bottom: 40,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  fabActive: { backgroundColor: '#1a1a1a' },
  fabIcon: { fontSize: 22, color: '#fff', fontWeight: '700' },

  // Modal
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 32 },
  modal: { backgroundColor: '#fff', borderRadius: 20, padding: 24, width: '100%', gap: 12 },
  modalTitle: { fontSize: 20, fontWeight: '700', color: '#1a1a1a', textAlign: 'center' },
  modalBody: { fontSize: 14, color: '#666', textAlign: 'center', lineHeight: 20 },
  modalBtnPrimary: { backgroundColor: '#1a1a1a', borderRadius: 50, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  modalBtnPrimaryText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  modalBtnSecondary: { backgroundColor: '#f0f0f0', borderRadius: 50, paddingVertical: 14, alignItems: 'center' },
  modalBtnSecondaryText: { color: '#333', fontSize: 15, fontWeight: '600' },
});
