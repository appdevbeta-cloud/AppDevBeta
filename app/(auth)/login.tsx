import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Platform,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign, FontAwesome } from '@expo/vector-icons';

const isIOS = Platform.OS === 'ios';

export default function LoginScreen() {
  const handleSocialAuth = () => {
    Alert.alert(
      'Próximamente',
      isIOS
        ? 'Iniciar sesión con Apple estará disponible pronto.'
        : 'Iniciar sesión con Google estará disponible pronto.'
    );
  };

  const handlePhone = () => {
    router.push('/(auth)/phone' as any);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safe}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <View style={styles.logoArea}>
          <Image
            source={require('@/assets/logo-waggle.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.bottom}>
          <Text style={styles.terms}>
            Al tocar "Iniciar sesión", aceptas nuestros Términos. Conoce cómo procesamos tus datos en nuestra{' '}
            <Text style={styles.termsLink}>Política de privacidad</Text> y{' '}
            <Text style={styles.termsLink}>Política de cookies</Text>.
          </Text>

          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={handleSocialAuth}
            activeOpacity={0.85}
          >
            <View style={styles.iconAbsolute}>
              {isIOS
                ? <Image source={require('@/assets/apple-big-logo_80676.png')} style={styles.iconImg} resizeMode="contain" />
                : <AntDesign name="google" size={20} color="#fff" />
              }
            </View>
            <Text style={styles.btnPrimaryText}>
              {isIOS ? 'Iniciar sesión con Apple' : 'Iniciar sesión con Google'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btnOutline}
            onPress={handlePhone}
            activeOpacity={0.85}
          >
            <Image
              source={require('@/assets/pngegg.png')}
              style={styles.iconLeft}
              resizeMode="contain"
            />
            <Text style={styles.btnOutlineText}>{'Iniciar sesión con tu\n número telefónico'}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/(auth)/register' as any)}
            style={styles.linkWrap}
          >
            <Text style={styles.linkText}>¿No tienes cuenta? Registrate</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  safe: {
    flex: 1,
    justifyContent: 'space-between',
  },
  backBtn: {
    marginTop: 8,
    marginLeft: 20,
    width: 44,
    height: 44,
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 26,
    color: '#1B3A6B',
    fontWeight: '300',
  },
  logoArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 188,
    height: 120,
  },
  bottom: {
    paddingHorizontal: 32,
    paddingBottom: 28,
    gap: 12,
  },
  terms: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 4,
  },
  termsLink: {
    fontWeight: '700',
    color: '#F7931E',
    textDecorationLine: 'underline',
  },
  btnOutline: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1B3A6B',
    borderRadius: 50,
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  btnOutlineText: {
    textAlign: 'center',
    color: '#1B3A6B',
    fontSize: 15,
    fontWeight: '600',
  },
  btnPrimary: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1B3A6B',
    borderRadius: 50,
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  btnPrimaryText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 22,
  },
  iconLeft: {
    position: 'absolute',
    left: 20,
    width: 20,
    height: 20,
    tintColor: '#1B3A6B',
  },
  iconLeftDark: {
    position: 'absolute',
    left: 20,
    width: 20,
    height: 20,
    tintColor: '#fff',
  },
  iconAbsolute: {
    position: 'absolute',
    left: 20,
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconImg: {
    width: 22,
    height: 22,
    tintColor: '#fff',
  },
  linkWrap: {
    alignItems: 'center',
    paddingVertical: 6,
  },
  linkText: {
    color: '#F7931E',
    fontSize: 14,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
});
