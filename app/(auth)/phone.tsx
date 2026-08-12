import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
} from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

const COUNTRIES = [
  { code: '+58', flag: '🇻🇪', name: 'Venezuela' },
  { code: '+1',  flag: '🇺🇸', name: 'Estados Unidos' },
  { code: '+52', flag: '🇲🇽', name: 'México' },
  { code: '+57', flag: '🇨🇴', name: 'Colombia' },
  { code: '+54', flag: '🇦🇷', name: 'Argentina' },
  { code: '+51', flag: '🇵🇪', name: 'Perú' },
  { code: '+56', flag: '🇨🇱', name: 'Chile' },
  { code: '+34', flag: '🇪🇸', name: 'España' },
];

export default function PhoneScreen() {
  const [selected, setSelected] = useState(COUNTRIES[0]);
  const [phone, setPhone] = useState('');
  const [showPicker, setShowPicker] = useState(false);

  const fullPhone = `${selected.code}${phone.replace(/\s/g, '')}`;
  const isValid = phone.replace(/\s/g, '').length >= 7;

  const handleNext = () => {
    if (!isValid) return;
    router.push({ pathname: '/(auth)/otp' as any, params: { phone: fullPhone } });
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.flex}>
              <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
                <Text style={styles.closeIcon}>✕</Text>
              </TouchableOpacity>

              <View style={styles.content}>
                <Text style={styles.title}>¿Puedes darnos tu{'\n'}número telefónico?</Text>

                <View style={styles.inputRow}>
                  <TouchableOpacity
                    style={styles.countryBtn}
                    onPress={() => setShowPicker(true)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.countryText}>{selected.flag} {selected.code}</Text>
                    <Text style={styles.chevron}>▾</Text>
                  </TouchableOpacity>

                  <View style={styles.dividerV} />

                  <TextInput
                    style={styles.phoneInput}
                    placeholder="Número de teléfono"
                    placeholderTextColor="#bbb"
                    keyboardType="phone-pad"
                    value={phone}
                    onChangeText={setPhone}
                    autoFocus
                  />
                </View>

                <View style={styles.underline} />

                <Text style={styles.legal}>
                  Al ingresar tu número telefónico para iniciar sesión, das consentimiento para recibir mensajes asociados a tu cuenta:{'\n\n'}
                  códigos de verificación, notificaciones, recordatorios (p. ej.: Likes, matches, mensajes sin leer).
                </Text>
              </View>

              <View style={styles.bottomArea}>
                <TouchableOpacity
                  style={[styles.btnNext, isValid && styles.btnNextActive]}
                  onPress={handleNext}
                  disabled={!isValid}
                  activeOpacity={0.85}
                >
                  <Text style={[styles.btnNextText, isValid && styles.btnNextTextActive]}>Siguiente</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>

      <Modal visible={showPicker} animationType="slide" transparent>
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowPicker(false)}
        />
        <View style={styles.modalSheet}>
          <View style={styles.modalHandle} />
          <Text style={styles.modalTitle}>Selecciona tu país</Text>
          <FlatList
            data={COUNTRIES}
            keyExtractor={(item) => item.code}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.countryItem, item.code === selected.code && styles.countryItemActive]}
                onPress={() => { setSelected(item); setShowPicker(false); }}
              >
                <Text style={styles.countryItemFlag}>{item.flag}</Text>
                <Text style={styles.countryItemName}>{item.name}</Text>
                <Text style={styles.countryItemCode}>{item.code}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  safe: { flex: 1 },
  flex: { flex: 1 },
  closeBtn: {
    marginTop: 8,
    marginLeft: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 20,
    color: '#333',
  },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
    lineHeight: 36,
    marginBottom: 32,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  countryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  countryText: {
    fontSize: 16,
    color: '#1a1a1a',
    fontWeight: '500',
  },
  chevron: {
    fontSize: 12,
    color: '#3D8FC4',
    marginTop: 2,
  },
  dividerV: {
    width: 1,
    height: 24,
    backgroundColor: '#ddd',
  },
  phoneInput: {
    flex: 1,
    fontSize: 16,
    color: '#1a1a1a',
    paddingVertical: 4,
  },
  underline: {
    height: 1.5,
    backgroundColor: '#ddd',
    marginTop: 8,
    marginBottom: 16,
  },
  legal: {
    fontSize: 12,
    color: '#888',
    lineHeight: 18,
  },
  bottomArea: {
    paddingHorizontal: 28,
    paddingBottom: 28,
  },
  btnNext: {
    backgroundColor: '#e0e0e0',
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnNextActive: {
    backgroundColor: '#1B3A6B',
  },
  btnNextText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#aaa',
  },
  btnNextTextActive: {
    color: '#fff',
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
    paddingBottom: 40,
    maxHeight: '60%',
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#ddd',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
  },
  countryItemActive: {
    backgroundColor: '#f5f8ff',
  },
  countryItemFlag: {
    fontSize: 22,
  },
  countryItemName: {
    flex: 1,
    fontSize: 15,
    color: '#1a1a1a',
  },
  countryItemCode: {
    fontSize: 14,
    color: '#888',
  },
});
