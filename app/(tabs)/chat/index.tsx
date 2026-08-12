import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useMatchStore } from '@/store/matchStore';

export default function ChatListScreen() {
  const matches = useMatchStore((s) => s.matches).filter((m) => m.agreementAccepted);

  if (matches.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Ionicons name="chatbubble-outline" size={60} color="#ddd" />
          <Text style={styles.title}>Chat</Text>
          <Text style={styles.sub}>Tus matches aparecerán aquí</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.header}>Chat</Text>
      <FlatList
        data={matches}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const lastMessage = item.messages[item.messages.length - 1];
          return (
            <TouchableOpacity
              style={styles.row}
              activeOpacity={0.7}
              onPress={() => router.push(`/(tabs)/chat/${item.id}` as any)}
            >
              <Image source={item.pet.photo} style={styles.avatar} />
              <View style={styles.rowBody}>
                <Text style={styles.rowName}>{item.pet.name}</Text>
                <Text style={styles.rowPreview} numberOfLines={1}>
                  {lastMessage ? lastMessage.text : '¡Es un match! Escribe el primer mensaje.'}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  title: { fontSize: 20, fontWeight: '700', color: '#1a1a1a' },
  sub: { fontSize: 14, color: '#aaa' },
  header: { fontSize: 22, fontWeight: '700', color: '#1a1a1a', paddingHorizontal: 16, paddingTop: 4, paddingBottom: 8 },
  list: { paddingHorizontal: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  avatar: { width: 52, height: 52, borderRadius: 26 },
  rowBody: { flex: 1 },
  rowName: { fontSize: 15, fontWeight: '700', color: '#1a1a1a' },
  rowPreview: { fontSize: 13, color: '#888', marginTop: 2 },
});
