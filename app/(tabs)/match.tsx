import { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
  Dimensions,
  TouchableOpacity,
  StatusBar,
  Image,
  Modal,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { MOCK_PETS } from '@/data/pets';
import { PetProfile } from '@/types/pet';
import { useMatchStore } from '@/store/matchStore';
import { ResponsibilityAgreementModal } from '@/components/ResponsibilityAgreementModal';

const { width: W, height: H } = Dimensions.get('window');
const SWIPE_THRESHOLD = W * 0.3;

export default function MatchScreen() {
  const [index, setIndex] = useState(0);
  const [likeVisible, setLikeVisible] = useState(false);
  const [nopeVisible, setNopeVisible] = useState(false);
  const [matchedPet, setMatchedPet] = useState<PetProfile | null>(null);
  const [agreementPet, setAgreementPet] = useState<PetProfile | null>(null);

  const addMatch = useMatchStore((s) => s.addMatch);
  const acceptAgreement = useMatchStore((s) => s.acceptAgreement);
  const declineMatch = useMatchStore((s) => s.declineMatch);

  const position = useRef(new Animated.ValueXY()).current;
  const likeOpacity = useRef(new Animated.Value(0)).current;
  const nopeOpacity = useRef(new Animated.Value(0)).current;

  const rotate = position.x.interpolate({
    inputRange: [-W / 2, 0, W / 2],
    outputRange: ['-8deg', '0deg', '8deg'],
    extrapolate: 'clamp',
  });

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, g) => {
        position.setValue({ x: g.dx, y: g.dy });
        if (g.dx > 30) {
          likeOpacity.setValue(Math.min(g.dx / 100, 1));
          nopeOpacity.setValue(0);
        } else if (g.dx < -30) {
          nopeOpacity.setValue(Math.min(-g.dx / 100, 1));
          likeOpacity.setValue(0);
        } else {
          likeOpacity.setValue(0);
          nopeOpacity.setValue(0);
        }
      },
      onPanResponderRelease: (_, g) => {
        if (g.dx > SWIPE_THRESHOLD) {
          swipeOut('right');
        } else if (g.dx < -SWIPE_THRESHOLD) {
          swipeOut('left');
        } else {
          Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: true,
          }).start();
          likeOpacity.setValue(0);
          nopeOpacity.setValue(0);
        }
      },
    })
  ).current;

  const remaining = MOCK_PETS.length - index;
  const currentPet = MOCK_PETS[index];
  const nextPet = MOCK_PETS[index + 1];

  // El PanResponder de abajo se crea una sola vez (useRef), así que su
  // onPanResponderRelease queda con las closures del primer render. currentPetRef
  // se mantiene sincronizado para que swipeOut siempre lea el pet actual,
  // sin importar si lo invocó el gesto de arrastre o los botones.
  const currentPetRef = useRef<PetProfile | undefined>(currentPet);
  useEffect(() => {
    currentPetRef.current = currentPet;
  }, [currentPet]);

  const swipeOut = (direction: 'left' | 'right') => {
    const x = direction === 'right' ? W * 1.5 : -W * 1.5;
    Animated.timing(position, {
      toValue: { x, y: 0 },
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      position.setValue({ x: 0, y: 0 });
      likeOpacity.setValue(0);
      nopeOpacity.setValue(0);

      const swipedPet = currentPetRef.current;
      setIndex((i) => i + 1);

      if (direction === 'right' && swipedPet?.willMatch) {
        const alreadyMatched = useMatchStore.getState().matches.some((m) => m.id === swipedPet.id);
        if (!alreadyMatched) {
          addMatch(swipedPet);
          setMatchedPet(swipedPet);
        }
      }
    });
  };

  const handleLike = () => swipeOut('right');
  const handleNope = () => swipeOut('left');
  const handleRewind = () => setIndex((i) => Math.max(0, i - 1));

  if (!currentPet) {
    return (
      <View style={styles.emptyContainer}>
        <MaterialCommunityIcons name="paw" size={64} color="#eee" />
        <Text style={styles.emptyTitle}>¡Has visto todos!</Text>
        <Text style={styles.emptySubtitle}>Vuelve más tarde para ver nuevas mascotas</Text>
        <TouchableOpacity style={styles.reloadBtn} onPress={() => setIndex(0)}>
          <Text style={styles.reloadBtnText}>Ver de nuevo</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safe} edges={['top']}>

        {/* Banner superior */}
        <View style={styles.banner}>
          <TouchableOpacity
            style={styles.hubBtn}
            onPress={() => router.push('/hub' as any)}
            activeOpacity={0.7}
          >
            <Ionicons name="apps-outline" size={18} color="#1B3A6B" />
          </TouchableOpacity>
          <View style={styles.bannerIcon}>
            <Ionicons name="heart" size={16} color="#fff" />
          </View>
          <View>
            <Text style={styles.bannerTitle}>Conociendo tus gustos</Text>
            <Text style={styles.bannerSub}>Da {Math.max(0, 20 - index)} likes más para comenzar</Text>
          </View>
        </View>

        {/* Stack de tarjetas */}
        <View style={styles.cardStack}>
          {/* Tarjeta siguiente (fondo) */}
          {nextPet && (
            <View style={[styles.card, styles.cardBehind]}>
              <Image source={nextPet.photo} style={styles.cardImage} resizeMode="cover" />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.75)']}
                style={styles.cardGradient}
              />
            </View>
          )}

          {/* Tarjeta actual (frente) */}
          <Animated.View
            style={[
              styles.card,
              {
                transform: [
                  { translateX: position.x },
                  { translateY: position.y },
                  { rotate },
                ],
              },
            ]}
            {...panResponder.panHandlers}
          >
            <Image source={currentPet.photo} style={styles.cardImage} resizeMode="cover" />
            {/* Overlay LIKE */}
            <Animated.View style={[styles.badge, styles.badgeLike, { opacity: likeOpacity }]}>
              <Text style={styles.badgeLikeText}>LIKE</Text>
            </Animated.View>

            {/* Overlay NOPE */}
            <Animated.View style={[styles.badge, styles.badgeNope, { opacity: nopeOpacity }]}>
              <Text style={styles.badgeNopeText}>NOPE</Text>
            </Animated.View>

            {/* Botón rewind */}
            <TouchableOpacity style={styles.rewindBtn} onPress={handleRewind}>
              <Ionicons name="refresh" size={22} color="#fff" />
            </TouchableOpacity>

            {/* Gradiente inferior */}
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.8)']}
              style={styles.cardGradient}
            />

            {/* Info de la mascota */}
            <View style={styles.cardInfo}>
              {currentPet.active && (
                <View style={styles.activeBadge}>
                  <Text style={styles.activeBadgeText}>Activo recientemente</Text>
                </View>
              )}
              <View style={styles.nameRow}>
                <Text style={styles.petName}>{currentPet.name}</Text>
                <Text style={styles.petAge}> {currentPet.age}</Text>
                {currentPet.verified && (
                  <Ionicons name="checkmark-circle" size={22} color="#3D8FC4" style={{ marginLeft: 6 }} />
                )}
              </View>
              <Text style={styles.petBreed}>{currentPet.breed}</Text>

              <View style={styles.reproBadges}>
                {currentPet.sterilized && (
                  <View style={styles.reproBadge}>
                    <MaterialCommunityIcons name="shield-check-outline" size={13} color="#fff" />
                    <Text style={styles.reproBadgeText}>Esterilizado/a</Text>
                  </View>
                )}
                {currentPet.hasPedigree && (
                  <View style={styles.reproBadge}>
                    <MaterialCommunityIcons name="certificate-outline" size={13} color="#fff" />
                    <Text style={styles.reproBadgeText}>Con pedigrí</Text>
                  </View>
                )}
                {currentPet.hasPreviousLitters && (
                  <View style={styles.reproBadge}>
                    <MaterialCommunityIcons name="paw-outline" size={13} color="#fff" />
                    <Text style={styles.reproBadgeText}>
                      {currentPet.litterCount} camada{currentPet.litterCount === 1 ? '' : 's'} previa{currentPet.litterCount === 1 ? '' : 's'}
                    </Text>
                  </View>
                )}
              </View>

              <View style={styles.tagsSection}>
                <View style={styles.tagsHeader}>
                  <MaterialCommunityIcons name="tag-multiple-outline" size={14} color="#fff" />
                  <Text style={styles.tagsLabel}>  Intereses</Text>
                </View>
                <View style={styles.tagsRow}>
                  {currentPet.tags.map((t) => (
                    <View key={t} style={styles.tag}>
                      <Text style={styles.tagText}>{t}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </Animated.View>
        </View>

        {/* Botones de acción */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.btnNope} onPress={handleNope} activeOpacity={0.85}>
            <Ionicons name="close" size={32} color="#F7314A" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnLike} onPress={handleLike} activeOpacity={0.85}>
            <Ionicons name="heart" size={30} color="#4CD964" />
          </TouchableOpacity>
        </View>

      </SafeAreaView>

      {matchedPet && (
        <Modal visible transparent animationType="fade">
          <View style={styles.matchOverlay}>
            <View style={styles.matchCard}>
              <Text style={styles.matchTitle}>¡Es un Match! 🎉</Text>
              <Image source={matchedPet.photo} style={styles.matchPhoto} resizeMode="cover" />
              <Text style={styles.matchSubtitle}>A ti y a {matchedPet.name} les interesa conocerse</Text>
              <TouchableOpacity
                style={styles.matchBtn}
                activeOpacity={0.85}
                onPress={() => {
                  const pet = matchedPet;
                  setMatchedPet(null);
                  setAgreementPet(pet);
                }}
              >
                <Text style={styles.matchBtnText}>Continuar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}

      <ResponsibilityAgreementModal
        visible={!!agreementPet}
        petName={agreementPet?.name ?? ''}
        onAccept={() => {
          if (!agreementPet) return;
          const petId = agreementPet.id;
          acceptAgreement(petId);
          setAgreementPet(null);
          router.push(`/(tabs)/chat/${petId}` as any);
        }}
        onDecline={() => {
          if (!agreementPet) return;
          declineMatch(agreementPet.id);
          setAgreementPet(null);
        }}
      />
    </View>
  );
}

const CARD_H = H * 0.62;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  safe: { flex: 1 },

  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  hubBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f4ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4CD964',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerTitle: { fontSize: 13, fontWeight: '700', color: '#1a1a1a' },
  bannerSub: { fontSize: 11, color: '#888', marginTop: 1 },

  cardStack: {
    flex: 1,
    marginHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    position: 'absolute',
    width: W - 24,
    height: CARD_H,
    borderRadius: 18,
    overflow: 'hidden',
  },
  cardBehind: {
    transform: [{ scale: 0.96 }],
    top: 8,
  },
  cardImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  cardGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: CARD_H * 0.6,
  },

  badge: {
    position: 'absolute',
    top: 40,
    zIndex: 10,
    borderWidth: 3,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  badgeLike: {
    left: 20,
    borderColor: '#4CD964',
    transform: [{ rotate: '-15deg' }],
  },
  badgeLikeText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#4CD964',
    letterSpacing: 2,
  },
  badgeNope: {
    right: 20,
    borderColor: '#F7314A',
    transform: [{ rotate: '15deg' }],
  },
  badgeNopeText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#F7314A',
    letterSpacing: 2,
  },

  rewindBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
  },

  cardInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 18,
  },
  activeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#4CD964',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 8,
  },
  activeBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  petName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#fff',
  },
  petAge: {
    fontSize: 24,
    fontWeight: '400',
    color: '#fff',
  },
  petBreed: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 12,
    marginTop: 2,
  },
  tagsSection: { marginTop: 4 },
  tagsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  tagsLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  tagText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '500',
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 40,
    paddingVertical: 16,
    paddingBottom: 8,
  },
  btnNope: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#F7314A',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  btnLike: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4CD964',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a1a1a',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginTop: 8,
  },
  reloadBtn: {
    marginTop: 24,
    backgroundColor: '#1B3A6B',
    borderRadius: 50,
    paddingHorizontal: 32,
    paddingVertical: 14,
  },
  reloadBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },

  reproBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 10,
  },
  reproBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(61,143,196,0.55)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  reproBadgeText: {
    fontSize: 11,
    color: '#fff',
    fontWeight: '600',
  },

  matchOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  matchCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    alignItems: 'center',
    gap: 12,
  },
  matchTitle: { fontSize: 24, fontWeight: '800', color: '#1B3A6B', textAlign: 'center' },
  matchPhoto: { width: 140, height: 140, borderRadius: 70 },
  matchSubtitle: { fontSize: 14, color: '#666', textAlign: 'center' },
  matchBtn: {
    backgroundColor: '#1B3A6B',
    borderRadius: 50,
    paddingVertical: 14,
    paddingHorizontal: 40,
    marginTop: 4,
  },
  matchBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
