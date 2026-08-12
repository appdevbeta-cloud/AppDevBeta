import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useMatchStore } from '@/store/matchStore';
import { ResponsibilityAgreementModal } from '@/components/ResponsibilityAgreementModal';

const AUTO_REPLIES = [
  '¡Hola! Gracias por escribir 🐾',
  'Cuéntame más sobre tu mascota.',
  'Podemos coordinar un encuentro cuando gustes.',
];

export default function ChatThreadScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const match = useMatchStore((s) => s.matches.find((m) => m.id === id));
  const acceptAgreement = useMatchStore((s) => s.acceptAgreement);
  const declineMatch = useMatchStore((s) => s.declineMatch);
  const addMessage = useMatchStore((s) => s.addMessage);
  const [text, setText] = useState('');

  if (!match) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.emptyText}>Este match ya no existe.</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Defensa adicional: si por algún motivo se llega aquí sin el acuerdo
  // aceptado, se bloquea el chat hasta confirmarlo.
  if (!match.agreementAccepted) {
    return (
      <SafeAreaView style={styles.safe}>
        <ResponsibilityAgreementModal
          visible
          petName={match.pet.name}
          onAccept={() => acceptAgreement(match.id)}
          onDecline={() => {
            declineMatch(match.id);
            router.back();
          }}
        />
      </SafeAreaView>
    );
  }

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    addMessage(match.id, trimmed, 'me');
    setText('');

    const reply = AUTO_REPLIES[match.messages.length % AUTO_REPLIES.length];
    setTimeout(() => addMessage(match.id, reply, 'pet'), 1200);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            <Image source={match.pet.photo} style={styles.avatar} />
            <Text style={styles.headerName}>{match.pet.name}</Text>
          </View>

          <FlatList
            data={match.messages}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.messages}
            renderItem={({ item }) => (
              <View style={[styles.bubble, item.sender === 'me' ? styles.bubbleMe : styles.bubblePet]}>
                <Text style={[styles.bubbleText, item.sender === 'me' && styles.bubbleTextMe]}>{item.text}</Text>
              </View>
            )}
            ListEmptyComponent={
              <Text style={styles.emptyThreadText}>¡Es un match! Escribe el primer mensaje.</Text>
            }
          />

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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backBtn: { width: 36, height: 36, justifyContent: 'center' },
  backArrow: { fontSize: 24, color: '#1B3A6B' },
  avatar: { width: 36, height: 36, borderRadius: 18 },
  headerName: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
  messages: { padding: 16, gap: 8, flexGrow: 1 },
  emptyThreadText: { textAlign: 'center', color: '#aaa', fontSize: 13, marginTop: 40 },
  bubble: { maxWidth: '75%', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10 },
  bubbleMe: { backgroundColor: '#1B3A6B', alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  bubblePet: { backgroundColor: '#f0f0f0', alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
  bubbleText: { fontSize: 14, color: '#1a1a1a' },
  bubbleTextMe: { color: '#fff' },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  input: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1a1a1a',
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1B3A6B',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
