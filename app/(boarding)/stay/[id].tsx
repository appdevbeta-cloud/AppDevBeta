import { useMemo, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Image,
  TextInput, KeyboardAvoidingView, Platform,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { MOCK_CAREGIVERS } from '@/data/caregivers';
import { useBoardingStore } from '@/store/boardingStore';
import { getBookingStatus, formatDateRange, nightsLabel } from '@/lib/boardingStatus';
import { BookingStatus } from '@/types/boarding';

const STATUS_LABEL: Record<BookingStatus, string> = {
  confirmada: 'Confirmada',
  en_curso: 'En curso',
  completada: 'Completada',
};

const STATUS_COLOR: Record<BookingStatus, string> = {
  confirmada: '#F7931E',
  en_curso: '#1D9E75',
  completada: '#888',
};

const AUTO_REPLIES = [
  '¡Todo tranquilo por aquí! Te aviso ante cualquier novedad.',
  'Comió bien y ya está descansando 🐾',
  'Claro, sin problema. Cualquier cosa me escribes.',
];

function formatDate(ms: number): string {
  return new Date(ms).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

export default function BoardingStayScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const booking = useBoardingStore((s) => s.bookings.find((b) => b.id === id));
  const addMessage = useBoardingStore((s) => s.addMessage);
  const [text, setText] = useState('');

  const caregiver = useMemo(
    () => MOCK_CAREGIVERS.find((c) => c.id === booking?.caregiverId),
    [booking]
  );

  if (!booking || !caregiver) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.emptyText}>Esta estadía ya no existe.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const status = getBookingStatus(booking);
  const Icon = caregiver.iconSet === 'material' ? MaterialCommunityIcons : Ionicons;
  const updates = [...booking.updates].sort((a, b) => b.createdAt - a.createdAt);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    addMessage(booking.id, trimmed, 'me');
    setText('');
    const reply = AUTO_REPLIES[booking.messages.length % AUTO_REPLIES.length];
    setTimeout(() => addMessage(booking.id, reply, 'caregiver'), 1200);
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
              <View style={[styles.iconWrap, { backgroundColor: `${caregiver.color}22` }]}>
                <Icon name={caregiver.iconName as never} size={28} color={caregiver.color} />
              </View>
              <Text style={styles.caregiverName}>{caregiver.name}</Text>
              <Text style={styles.dates}>{formatDateRange(booking)} · {nightsLabel(booking.nights)}</Text>
              <View style={[styles.statusPill, { backgroundColor: STATUS_COLOR[status] }]}>
                <Text style={styles.statusPillText}>{STATUS_LABEL[status]}</Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Novedades de la estadía</Text>
            {updates.length === 0 ? (
              <Text style={styles.emptyUpdates}>
                {status === 'confirmada'
                  ? 'La estadía aún no comienza. Aquí verás fotos y novedades cuando empiece.'
                  : 'Todavía no hay novedades publicadas.'}
              </Text>
            ) : (
              <View style={styles.updatesList}>
                {updates.map((u) => (
                  <View key={u.id} style={styles.updateCard}>
                    <Image source={u.photo} style={styles.updatePhoto} />
                    <View style={styles.updateBody}>
                      <Text style={styles.updateCaption}>{u.caption}</Text>
                      <Text style={styles.updateDate}>{formatDate(u.createdAt)}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

            <Text style={styles.sectionTitle}>Chat con {caregiver.name.split(' ')[0]}</Text>
            <View style={styles.chatBox}>
              {booking.messages.length === 0 ? (
                <Text style={styles.emptyChat}>Escribe para iniciar la conversación.</Text>
              ) : (
                booking.messages.map((m) => (
                  <View key={m.id} style={[styles.bubble, m.sender === 'me' ? styles.bubbleMe : styles.bubbleCaregiver]}>
                    <Text style={[styles.bubbleText, m.sender === 'me' && styles.bubbleTextMe]}>{m.text}</Text>
                  </View>
                ))
              )}
            </View>

            <View style={styles.inputBar}>
              <TextInput
                style={styles.input}
                placeholder="Escribe un mensaje..."
                placeholderTextColor="#aaa"
                value={text}
                onChangeText={setText}
                onSubmitEditing={handleSend}
                returnKeyType="send"
              />
              <TouchableOpacity style={styles.sendBtn} onPress={handleSend} activeOpacity={0.8}>
                <Ionicons name="send" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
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
  header: { alignItems: 'center', paddingHorizontal: 28, gap: 4, marginBottom: 8 },
  iconWrap: { width: 60, height: 60, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  caregiverName: { fontSize: 20, fontWeight: '800', color: '#1a1a1a' },
  dates: { fontSize: 13, color: '#888' },
  statusPill: { borderRadius: 12, paddingHorizontal: 12, paddingVertical: 4, marginTop: 8 },
  statusPillText: { fontSize: 11, fontWeight: '700', color: '#fff' },

  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#1a1a1a', paddingHorizontal: 28, marginTop: 24, marginBottom: 10 },
  emptyUpdates: { fontSize: 13, color: '#aaa', paddingHorizontal: 28, lineHeight: 19 },
  updatesList: { paddingHorizontal: 28, gap: 12 },
  updateCard: { flexDirection: 'row', gap: 12, backgroundColor: '#f9f9f9', borderRadius: 14, padding: 10 },
  updatePhoto: { width: 64, height: 64, borderRadius: 10 },
  updateBody: { flex: 1, justifyContent: 'center' },
  updateCaption: { fontSize: 13, color: '#333', lineHeight: 18 },
  updateDate: { fontSize: 11, color: '#aaa', marginTop: 4 },

  chatBox: { paddingHorizontal: 28, gap: 8 },
  emptyChat: { fontSize: 13, color: '#aaa' },
  bubble: { maxWidth: '80%', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10 },
  bubbleMe: { backgroundColor: '#1B3A6B', alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  bubbleCaregiver: { backgroundColor: '#f0f0f0', alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
  bubbleText: { fontSize: 14, color: '#1a1a1a' },
  bubbleTextMe: { color: '#fff' },

  inputBar: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingHorizontal: 28, marginTop: 14,
  },
  input: {
    flex: 1, backgroundColor: '#f5f5f5', borderRadius: 20,
    paddingHorizontal: 16, paddingVertical: 10, fontSize: 14, color: '#1a1a1a',
  },
  sendBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#1B3A6B',
    alignItems: 'center', justifyContent: 'center',
  },
});
