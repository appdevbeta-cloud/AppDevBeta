import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function LikesScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <Ionicons name="heart-outline" size={60} color="#ddd" />
        <Text style={styles.title}>Likes</Text>
        <Text style={styles.sub}>Aquí verás quién le dio like a tu mascota</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 32 },
  title: { fontSize: 20, fontWeight: '700', color: '#1a1a1a' },
  sub: { fontSize: 14, color: '#aaa', textAlign: 'center' },
});
