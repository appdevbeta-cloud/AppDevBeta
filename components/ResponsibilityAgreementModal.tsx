import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  visible: boolean;
  petName: string;
  onAccept: () => void;
  onDecline: () => void;
}

export function ResponsibilityAgreementModal({ visible, petName, onAccept, onDecline }: Props) {
  const [checked, setChecked] = useState(false);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={() => {}}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Acuerdo de responsabilidad</Text>
          <Text style={styles.body}>
            Este match con {petName} tiene fines reproductivos. Waggle no verifica la información
            reproductiva declarada por los dueños ni se hace responsable de lo que ocurra durante
            el proceso de cría. Al confirmar, tú y el otro dueño asumen por completo el cuidado,
            la salud y las decisiones relacionadas con sus mascotas.
          </Text>

          <TouchableOpacity
            style={styles.checkRow}
            onPress={() => setChecked((v) => !v)}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, checked && styles.checkboxActive]}>
              {checked && <Ionicons name="checkmark" size={14} color="#fff" />}
            </View>
            <Text style={styles.checkLabel}>He leído y acepto los términos de responsabilidad</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btnAccept, checked && styles.btnAcceptActive]}
            onPress={onAccept}
            disabled={!checked}
            activeOpacity={0.85}
          >
            <Text style={[styles.btnAcceptText, checked && styles.btnAcceptTextActive]}>
              Aceptar y confirmar match
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnDecline} onPress={onDecline} activeOpacity={0.7}>
            <Text style={styles.btnDeclineText}>Rechazar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', alignItems: 'center', padding: 28 },
  modal: { backgroundColor: '#fff', borderRadius: 20, padding: 24, width: '100%', gap: 14 },
  title: { fontSize: 19, fontWeight: '700', color: '#1a1a1a', textAlign: 'center' },
  body: { fontSize: 13, color: '#555', lineHeight: 19 },
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  checkbox: {
    width: 22, height: 22, borderWidth: 2, marginTop: 1,
    borderColor: '#bbb', borderRadius: 4,
    alignItems: 'center', justifyContent: 'center',
  },
  checkboxActive: { borderColor: '#1B3A6B', backgroundColor: '#1B3A6B' },
  checkLabel: { flex: 1, fontSize: 13, color: '#333', lineHeight: 18 },
  btnAccept: { backgroundColor: '#e0e0e0', borderRadius: 50, paddingVertical: 14, alignItems: 'center' },
  btnAcceptActive: { backgroundColor: '#1B3A6B' },
  btnAcceptText: { fontSize: 15, fontWeight: '700', color: '#aaa' },
  btnAcceptTextActive: { color: '#fff' },
  btnDecline: { alignItems: 'center', paddingVertical: 4 },
  btnDeclineText: { fontSize: 13, color: '#888', fontWeight: '500' },
});
