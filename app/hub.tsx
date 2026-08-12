import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { useAuthStore } from '@/store/authStore';

interface ModuleCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  accent: string;
  accentSoft: string;
  available: boolean;
  onPress: () => void;
}

export default function HubScreen() {
  const signOut = useAuthStore((s) => s.signOut);

  const handleSignOut = () => {
    Alert.alert(
      'Cerrar sesión',
      '¿Seguro que quieres cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Cerrar sesión',
          style: 'destructive',
          onPress: async () => {
            await signOut();
            router.replace('/(auth)/welcome' as any);
          },
        },
      ]
    );
  };

  const modules: ModuleCard[] = [
    {
      id: 'match',
      title: 'Match',
      description: 'Encuentra la pareja ideal para tu mascota',
      icon: <MaterialCommunityIcons name="paw" size={26} color={Colors.primary} />,
      accent: Colors.primary,
      accentSoft: Colors.primaryLight,
      available: true,
      onPress: () => router.push('/(tabs)/match' as any),
    },
    {
      id: 'stores',
      title: 'Tiendas afiliadas',
      description: 'Productos y servicios para tu mascota',
      icon: <Ionicons name="storefront-outline" size={26} color={Colors.secondary} />,
      accent: Colors.secondary,
      accentSoft: Colors.secondaryLight,
      available: true,
      onPress: () => router.push('/(store)' as any),
    },
    {
      id: 'foundations',
      title: 'Fundaciones y adopción',
      description: 'Ayuda a mascotas a encontrar un hogar',
      icon: <MaterialCommunityIcons name="hand-heart-outline" size={26} color={Colors.success} />,
      accent: Colors.success,
      accentSoft: Colors.successLight,
      available: true,
      onPress: () => router.push('/(adoption)' as any),
    },
    {
      id: 'boarding',
      title: 'Alojamiento y cuidado',
      description: 'Cuidado confiable cuando viajas',
      icon: <Ionicons name="home-outline" size={26} color={Colors.dark} />,
      accent: Colors.dark,
      accentSoft: '#EAEFF6',
      available: true,
      onPress: () => router.push('/(boarding)' as any),
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <View style={styles.headerText}>
              <Text style={styles.title}>¿Qué quieres hacer hoy?</Text>
              <Text style={styles.subtitle}>Elige una sección para comenzar</Text>
            </View>
            <TouchableOpacity style={styles.logoutBtn} onPress={handleSignOut} activeOpacity={0.7}>
              <Ionicons name="log-out-outline" size={22} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
          {modules.map((m) => (
            <TouchableOpacity
              key={m.id}
              style={styles.card}
              onPress={m.onPress}
              activeOpacity={0.8}
            >
              <View style={[styles.iconWrap, { backgroundColor: m.accentSoft }]}>
                {m.icon}
              </View>

              <View style={styles.cardBody}>
                <View style={styles.cardTitleRow}>
                  <Text style={styles.cardTitle}>{m.title}</Text>
                  {!m.available && (
                    <View style={styles.soonBadge}>
                      <Text style={styles.soonBadgeText}>Próximamente</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.cardDescription}>{m.description}</Text>
              </View>

              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  safe: { flex: 1 },
  header: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 20 },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 },
  headerText: { flex: 1 },
  title: { fontSize: 26, fontWeight: '800', color: Colors.textPrimary },
  subtitle: { fontSize: 14, color: Colors.textSecondary, marginTop: 4 },
  logoutBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  list: { paddingHorizontal: 20, paddingBottom: 24, gap: 14 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: { flex: 1, gap: 3 },
  cardTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  cardDescription: { fontSize: 13, color: Colors.textSecondary, lineHeight: 18 },
  soonBadge: {
    backgroundColor: '#F0F0F0',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  soonBadgeText: { fontSize: 10, fontWeight: '700', color: '#999' },
});
